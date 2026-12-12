import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AddEventDialog } from './AddEventDialog';
import type { AgendaEvent } from '@/types/agenda';

vi.mock('sonner', () => ({ toast: { success: vi.fn(), error: vi.fn() } }));
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('Formulário de evento', () => {
  it('mantém os dados de cadastro ao salvar', async () => {
    const create = vi.fn();
    render(<AddEventDialog onCreate={create} open defaultDate={new Date(2026, 11, 9)} />);
    fireEvent.change(screen.getByLabelText('Nome do evento'), { target: { value: '  Consulta  ' } });
    fireEvent.change(screen.getByLabelText('Horário (opcional)'), { target: { value: '14:30' } });
    fireEvent.change(screen.getByLabelText('Descrição (opcional)'), { target: { value: 'Detalhes' } });
    fireEvent.click(screen.getByRole('button', { name: 'Criar evento' }));
    await waitFor(() => expect(create).toHaveBeenCalledWith(expect.objectContaining({ name: 'Consulta', date: '2026-12-09', time: '14:30', description: 'Detalhes', category: 'personal', recurrence: 'none' })));
  });

  it('permite salvar e excluir um evento em edição', async () => {
    const update = vi.fn();
    const remove = vi.fn();
    const editing: AgendaEvent = { id: 'event-1', name: 'Reunião', category: 'personal', date: '2026-12-09', recurrence: 'none', source: 'manual', createdAt: '2026-12-01' };
    render(<AddEventDialog onCreate={vi.fn()} onUpdate={update} onDelete={remove} editing={editing} open />);
    expect(screen.getByDisplayValue('Reunião')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Salvar alterações' }));
    await waitFor(() => expect(update).toHaveBeenCalledWith('event-1', expect.objectContaining({ name: 'Reunião' })));
    fireEvent.click(screen.getByRole('button', { name: 'Excluir evento' }));
    let confirmation = screen.getByRole('alertdialog', { name: 'Excluir evento?' });
    expect(remove).not.toHaveBeenCalled();
    fireEvent.click(within(confirmation).getByRole('button', { name: 'Cancelar' }));
    expect(remove).not.toHaveBeenCalled();
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Excluir evento' }));
    confirmation = screen.getByRole('alertdialog', { name: 'Excluir evento?' });
    fireEvent.click(within(confirmation).getByRole('button', { name: 'Excluir' }));
    await waitFor(() => expect(remove).toHaveBeenCalledWith('event-1'));
  });

  it('exibe o erro junto ao nome antes de enviar', () => {
    const create = vi.fn();
    render(<AddEventDialog onCreate={create} open />);
    const name = screen.getByLabelText('Nome do evento');
    fireEvent.click(screen.getByRole('button', { name: 'Criar evento' }));
    expect(name).toHaveAccessibleDescription('Informe o nome do evento.');
    expect(create).not.toHaveBeenCalled();
  });

  it('permite desativar o envio ao Google Agenda antes de criar', async () => {
    vi.stubGlobal('ResizeObserver', class {
      observe() {}
      unobserve() {}
      disconnect() {}
    });
    const create = vi.fn();
    render(<AddEventDialog onCreate={create} open googleConnected />);
    const google = screen.getByRole('switch', { name: 'Adicionar também ao Google Agenda' });
    expect(google).toBeChecked();
    fireEvent.click(google);
    expect(google).not.toBeChecked();
    fireEvent.change(screen.getByLabelText('Nome do evento'), { target: { value: 'Consulta' } });
    fireEvent.click(screen.getByRole('button', { name: 'Criar evento' }));
    await waitFor(() => expect(create).toHaveBeenCalledWith(expect.objectContaining({ syncWithGoogle: false })));
  });
});
