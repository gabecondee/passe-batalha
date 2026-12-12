import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { format, subDays } from 'date-fns';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Tables } from '@/integrations/supabase/types';
import { WorkoutHistoryDialog } from './WorkoutHistoryDialog';

type Row = Pick<Tables<'workout_logs'>, 'id' | 'date' | 'status' | 'details'>;

const read = vi.hoisted(() => vi.fn());
vi.mock('@/contexts/AuthContext', () => ({ useAuth: () => ({ user: { id: 'signed-in-user' } }) }));
vi.mock('@/hooks/useDesktop', () => ({ useDesktop: () => true }));
vi.mock('@/integrations/supabase/client', () => ({
  supabase: {
    from(table: string) {
      const filters: Record<string, unknown> = { table, order: [] };
      const query = {
        select() { return query; },
        eq(column: string, value: string) { filters[column] = value; return query; },
        in(column: string, values: string[]) { filters[column] = values; return query; },
        gte(_column: string, value: string) { filters.start = value; return query; },
        lte(_column: string, value: string) { filters.end = value; return query; },
        contains(_column: string, value: { day: string }) { filters.day = value.day; return query; },
        order(column: string, options: { ascending: boolean }) {
          filters.order = [filters.order, [column, options.ascending]].flat();
          return query;
        },
        range(from: number, to: number) { filters.range = [from, to]; return query; },
        abortSignal() { return read(filters); },
      };
      return query;
    },
  },
}));

const today = format(new Date(), 'yyyy-MM-dd');

function workout(id: string, status = 'success'): Row {
  return {
    id, date: today, status,
    details: {
      duration_min: 22,
      exercises: [{ name: 'Supino reto', sets: [{ index: 1, reps: 10, weight: 20 }] }],
    },
  };
}

function openHistory() {
  const client = new QueryClient();
  render(<QueryClientProvider client={client}><WorkoutHistoryDialog /></QueryClientProvider>);
  const trigger = screen.getByRole('button', { name: 'Ver histórico' });
  expect(read).not.toHaveBeenCalled();
  fireEvent.click(trigger);
  return trigger;
}

async function selectFilter(label: string, option: string) {
  fireEvent.keyDown(screen.getByRole('combobox', { name: label }), { key: 'Enter' });
  fireEvent.keyDown(await screen.findByRole('option', { name: option }), { key: 'Enter' });
}

beforeAll(() => { Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', { value: vi.fn(), configurable: true }); });
afterAll(() => { Reflect.deleteProperty(HTMLElement.prototype, 'scrollIntoView'); });

beforeEach(() => {
  read.mockReset();
  read.mockResolvedValue({ data: [workout('entry')], error: null });
});

afterEach(cleanup);

describe('Histórico geral de treinos', () => {
  it('consulta o mês recente do usuário, pagina e retorna ao registro aberto', async () => {
    read.mockResolvedValueOnce({ data: Array.from({ length: 16 }, (_, index) => workout('entry-' + index)), error: null });
    read.mockResolvedValueOnce({ data: [workout('entry-15', 'early-end')], error: null });
    const trigger = openHistory();
    const loadMore = await screen.findByRole('button', { name: 'Carregar mais treinos' });
    expect(read).toHaveBeenNthCalledWith(1, expect.objectContaining({
      table: 'workout_logs',
      user_id: 'signed-in-user',
      start: format(subDays(new Date(), 29), 'yyyy-MM-dd'),
      end: today,
      status: ['success', 'early-end'],
      range: [0, 15],
    }));
    expect(within(screen.getByRole('list', { name: 'Treinos registrados' })).getAllByRole('button')).toHaveLength(15);
    fireEvent.click(loadMore);
    const entry = await screen.findByRole('button', { name: /Encerrado/ });
    expect(read).toHaveBeenNthCalledWith(2, expect.objectContaining({ range: [15, 30] }));
    fireEvent.click(entry);
    expect(screen.getByText('Supino reto')).toBeInTheDocument();
    expect(screen.getByText('Série 1: 10 rep. · 20 kg')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Voltar à lista' }));
    expect(screen.getByRole('button', { name: /Encerrado/ })).toHaveFocus();
    fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Fechar histórico' }));
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it('filtra pelo dia do plano e só consulta o intervalo personalizado após aplicar datas válidas', async () => {
    openHistory();
    await screen.findByRole('list', { name: 'Treinos registrados' });
    await selectFilter('Dia do plano', 'Segunda-feira');
    await waitFor(() => expect(read).toHaveBeenLastCalledWith(expect.objectContaining({ day: 'S1' })));
    await selectFilter('Período', 'Personalizado');
    const calls = read.mock.calls.length;
    fireEvent.change(screen.getByLabelText('Data inicial'), { target: { value: '2026-12-09' } });
    fireEvent.change(screen.getByLabelText('Data final'), { target: { value: '2026-12-01' } });
    fireEvent.click(screen.getByRole('button', { name: 'Aplicar período' }));
    expect(screen.getByText('A data final deve ser igual ou posterior à data inicial.')).toBeInTheDocument();
    expect(read).toHaveBeenCalledTimes(calls);
    fireEvent.change(screen.getByLabelText('Data final'), { target: { value: '2026-12-12' } });
    fireEvent.click(screen.getByRole('button', { name: 'Aplicar período' }));
    await waitFor(() => expect(read).toHaveBeenLastCalledWith(expect.objectContaining({
      day: 'S1', start: '2026-12-09', end: '2026-12-12', range: [0, 15],
    })));
  });

  it('distingue falha de leitura de período vazio', async () => {
    read.mockResolvedValueOnce({ data: null, error: new Error('Falha ao consultar') });
    read.mockResolvedValueOnce({ data: [], error: null });
    openHistory();
    expect(await screen.findByRole('alert')).toHaveTextContent('Não foi possível carregar o histórico');
    fireEvent.click(screen.getByRole('button', { name: 'Tentar novamente' }));
    expect(await screen.findByText('Nenhum treino neste período')).toBeInTheDocument();
  });
});
