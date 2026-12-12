import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { EnergyPeriod } from '@/lib/energyHistory';
import { EnergyHistoryCard } from './EnergyHistoryCard';

vi.mock('@/hooks/useEnergyHistory', () => ({
  useEnergyHistory: ({ start, end }: EnergyPeriod) => ({
    data: [
      { checkin_date: '2026-12-05', energy_level: 0 },
      { checkin_date: '2026-11-23', energy_level: 8 },
      { checkin_date: '2026-10-15', energy_level: 5 },
    ].filter(entry => (
      entry.checkin_date >= start && entry.checkin_date <= end
    )),
  }),
}));

afterEach(cleanup);

function openHistory() {
  render(<EnergyHistoryCard today="2026-12-05" level={6} maxLevel={10} recommendations="Faça uma caminhada." />);
  fireEvent.click(screen.getByRole('button', { name: /ver histórico de energia/i }));
  return within(screen.getByRole('dialog'));
}

describe('EnergyHistoryCard', () => {
  it('shows seven consecutive days by default and distinguishes a zero from a missing check-in', () => {
    const history = openHistory();
    expect(screen.queryByText('Últimos 7 dias')).not.toBeInTheDocument();
    expect(history.getAllByRole('listitem')).toHaveLength(7);
    expect(history.getByRole('button', { name: '7 dias' })).toHaveAttribute('aria-pressed', 'true');
    expect(history.queryByLabelText('Data inicial')).not.toBeInTheDocument();
    expect(history.getByText('0/10')).toBeInTheDocument();
    expect(history.getByRole('button', { name: '29 de novembro de 2026, sem registro' })).toBeInTheDocument();
    fireEvent.click(history.getByRole('button', { name: '5 de dezembro de 2026, 0 de 10' }));
    expect(history.getByText('05/12 · 0/10')).toBeInTheDocument();
    fireEvent.click(history.getByRole('button', { name: '4 de dezembro de 2026, sem registro' }));
    expect(history.getByText('04/12 · Sem registro')).toBeInTheDocument();
  });

  it('shows 30 days and applies a custom interval in pages before resetting on reopen', () => {
    const history = openHistory();
    fireEvent.click(history.getByRole('button', { name: '30 dias' }));
    expect(history.getAllByRole('listitem')).toHaveLength(30);
    expect(history.getByText('4/10')).toBeInTheDocument();
    expect(history.getByRole('button', { name: '6 de novembro de 2026, sem registro' })).toBeInTheDocument();

    fireEvent.click(history.getByRole('button', { name: 'Personalizado' }));
    fireEvent.change(history.getByLabelText('Data inicial'), { target: { value: '2026-10-10' } });
    fireEvent.change(history.getByLabelText('Data final'), { target: { value: '2026-11-26' } });
    expect(history.getAllByRole('listitem')).toHaveLength(7);
    fireEvent.click(history.getByRole('button', { name: 'Aplicar período' }));

    expect(history.queryByLabelText('Data inicial')).not.toBeInTheDocument();
    expect(history.getByText('10/10/2026 a 26/11/2026')).toBeInTheDocument();
    expect(history.getByRole('button', { name: 'Personalizado' })).toHaveFocus();
    fireEvent.click(history.getByRole('button', { name: 'Editar período' }));
    expect(history.getByLabelText('Data inicial')).toHaveValue('2026-10-10');
    expect(history.getByLabelText('Data final')).toHaveValue('2026-11-26');
    fireEvent.click(history.getByRole('button', { name: 'Aplicar período' }));

    expect(history.getAllByRole('listitem')).toHaveLength(30);
    expect(history.getByText('6,5/10')).toBeInTheDocument();
    expect(history.getByRole('button', { name: '28 de outubro de 2026, sem registro' })).toBeInTheDocument();
    fireEvent.click(history.getByRole('button', { name: '23 de novembro de 2026, 8 de 10' }));
    expect(history.getByText('23/11 · 8/10')).toBeInTheDocument();
    fireEvent.click(history.getByRole('button', { name: 'Dias anteriores' }));
    expect(history.getAllByRole('listitem')).toHaveLength(18);
    expect(history.getByText('6,5/10')).toBeInTheDocument();
    expect(history.getByRole('button', { name: '10 de outubro de 2026, sem registro' })).toBeInTheDocument();
    expect(history.getByRole('button', { name: '27 de outubro de 2026, sem registro' })).toBeInTheDocument();
    expect(history.getByRole('button', { name: 'Dias anteriores' })).toBeDisabled();

    fireEvent.click(history.getByRole('button', { name: 'Fechar' }));
    fireEvent.click(screen.getByRole('button', { name: /ver histórico de energia/i }));
    expect(screen.getByRole('button', { name: '7 dias' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.queryByLabelText('Data inicial')).not.toBeInTheDocument();
  });

  it('shows an unavailable average for a period without entries', () => {
    const history = openHistory();
    fireEvent.click(history.getByRole('button', { name: 'Personalizado' }));
    fireEvent.change(history.getByLabelText('Data inicial'), { target: { value: '2026-11-01' } });
    fireEvent.change(history.getByLabelText('Data final'), { target: { value: '2026-11-05' } });
    fireEvent.click(history.getByRole('button', { name: 'Aplicar período' }));
    expect(history.getByText('—')).toBeInTheDocument();
    expect(history.getByText('Nenhum registro neste período.')).toBeInTheDocument();
  });
});
