import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ResourceBag } from './ResourceBag';
import { Transaction } from '@/types/finance';

const mocks = vi.hoisted(() => ({ add: vi.fn(), update: vi.fn(), remove: vi.fn(), transactions: [] as Transaction[] }));
vi.mock('@/hooks/useFinances', () => ({ useFinances: () => ({ transactions: mocks.transactions, addTransaction: mocks.add, updateTransaction: mocks.update, removeTransaction: mocks.remove }) }));

const selectTab = (name: string) => fireEvent.mouseDown(screen.getByRole('tab', { name }), { button: 0, ctrlKey: false });
function renderFinances() {
  return render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ResourceBag />
    </MemoryRouter>,
  );
}

describe('finance overview and unified transactions', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 9, 13, 12));
    const matchMedia = window.matchMedia;
    vi.spyOn(window, 'matchMedia').mockImplementation(query => ({ ...matchMedia(query), matches: true }));
    mocks.transactions = [
      { id: '1', description: 'Salário recebido', type: 'income', amount: 1000, category: 'salario', subcategory: 'salario', date: new Date(2026, 9, 1) },
      { id: '2', description: 'Mercado da semana', type: 'expense', amount: 200, category: 'alimentacao', subcategory: 'alimentacao', date: new Date(2026, 9, 12) },
      { id: '3', description: 'Reserva mensal', type: 'investment', amount: 300, category: 'reserva', subcategory: 'reserva', date: new Date(2026, 9, 10) },
      { id: '4', description: 'Conta anterior', type: 'expense', amount: 100, category: 'contas', subcategory: 'contas', date: new Date(2026, 8, 20) },
    ];
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.clearAllMocks();
  });

  it('shows all records by default and filters one list without changing the period summary', () => {
    renderFinances();
    const summary = screen.getByRole('region', { name: 'Resumo financeiro' });
    expect(within(summary).getByText('R$ 700,00')).toBeInTheDocument();
    expect(screen.getByText('Conta anterior')).toBeInTheDocument();
    selectTab('Entradas');
    expect(screen.getByText('Salário recebido')).toBeInTheDocument();
    expect(screen.queryByText('Mercado da semana')).not.toBeInTheDocument();
    expect(within(summary).getByText('R$ 700,00')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Mês atual' }));
    expect(within(summary).getByText('R$ 800,00')).toBeInTheDocument();
    selectTab('Todos');
    expect(screen.getByText('Mercado da semana')).toBeInTheDocument();
    expect(screen.queryByText('Conta anterior')).not.toBeInTheDocument();
  });

  it('preselects the active tab type and allows choosing another type without clearing the description', () => {
    renderFinances();
    selectTab('Investimentos');
    fireEvent.click(screen.getByRole('button', { name: 'Registrar lançamento' }));
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByRole('radio', { name: 'Investimento' })).toBeChecked();
    fireEvent.change(within(dialog).getByLabelText('Descrição'), { target: { value: 'Novo registro' } });
    fireEvent.click(within(dialog).getByRole('radio', { name: 'Entrada' }));
    expect(within(dialog).getByRole('radio', { name: 'Entrada' })).toBeChecked();
    expect(within(dialog).getByLabelText('Descrição')).toHaveValue('Novo registro');
  });

  it('opens the touched record for editing with its original data', () => {
    renderFinances();
    fireEvent.click(screen.getByRole('button', { name: 'Editar saída: Mercado da semana' }));
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByLabelText('Descrição')).toHaveValue('Mercado da semana');
    expect(within(dialog).getByLabelText('Valor (R$)')).toHaveValue('200,00');
    expect(within(dialog).getByText('12/10/2026')).toBeInTheDocument();
    expect(within(dialog).queryByText('Tipo de lançamento')).not.toBeInTheDocument();
  });

  it('groups only expenses by category and makes the breakdown collapsible on mobile', () => {
    renderFinances();
    fireEvent.click(screen.getByRole('button', { name: 'Expandir saídas por categoria' }));
    const legend = screen.getByRole('list', { name: 'Distribuição das saídas do período' });
    expect(within(legend).getByText('Alimentação')).toBeInTheDocument();
    expect(within(legend).getByText('66,7%')).toBeInTheDocument();
    expect(within(legend).queryByText('Salário')).not.toBeInTheDocument();
    expect(within(legend).queryByText('Reserva')).not.toBeInTheDocument();
    selectTab('Entradas');
    expect(within(legend).getByText('66,7%')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Mês atual' }));
    expect(within(legend).getByText('100%')).toBeInTheDocument();
    expect(within(legend).queryByText('Contas')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Recolher saídas por categoria' }));
    expect(screen.getByRole('button', { name: 'Expandir saídas por categoria' })).toHaveAttribute('aria-expanded', 'false');
  });

  it('preserves the edit draft when cancelling deletion and removes only on confirmation', async () => {
    renderFinances();
    fireEvent.click(screen.getByRole('button', { name: 'Editar saída: Mercado da semana' }));
    fireEvent.change(screen.getByLabelText('Descrição'), { target: { value: 'Rascunho do mercado' } });
    fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Excluir' }));
    const confirmation = screen.getByRole('alertdialog');
    expect(within(confirmation).getByText(/Mercado da semana/)).toBeInTheDocument();
    expect(mocks.remove).not.toHaveBeenCalled();
    fireEvent.click(within(confirmation).getByRole('button', { name: 'Cancelar' }));
    expect(screen.getByLabelText('Descrição')).toHaveValue('Rascunho do mercado');
    fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Excluir' }));
    fireEvent.click(within(screen.getByRole('alertdialog')).getByRole('button', { name: 'Excluir lançamento' }));
    expect(mocks.remove).toHaveBeenCalledExactlyOnceWith('2');
    await waitFor(() => expect(screen.getByRole('button', { name: 'Registrar lançamento' })).toHaveFocus());
  });

  it('keeps the form open and associates validation errors with the fields', () => {
    renderFinances();
    fireEvent.click(screen.getByRole('button', { name: 'Registrar lançamento' }));
    const dialog = within(screen.getByRole('dialog'));
    fireEvent.click(dialog.getByRole('button', { name: 'Registrar lançamento' }));
    expect(dialog.getByLabelText('Descrição')).toHaveAccessibleDescription('Informe a descrição.');
    expect(dialog.getByLabelText('Valor (R$)')).toHaveAccessibleDescription('Informe um valor a partir de R$ 0,01.');
    expect(mocks.add).not.toHaveBeenCalled();
  });

  it('formats amounts in creation and sends edited currency as a number without rounding invalid input', () => {
    renderFinances();
    fireEvent.click(screen.getByRole('button', { name: 'Registrar lançamento' }));
    const create = within(screen.getByRole('dialog'));
    const createAmount = create.getByLabelText('Valor (R$)');
    fireEvent.change(createAmount, { target: { value: '12' } });
    fireEvent.blur(createAmount);
    expect(createAmount).toHaveValue('12,00');
    fireEvent.click(create.getByRole('button', { name: 'Cancelar' }));

    fireEvent.click(screen.getByRole('button', { name: 'Editar saída: Mercado da semana' }));
    const edit = within(screen.getByRole('dialog'));
    const editAmount = edit.getByLabelText('Valor (R$)');
    fireEvent.change(editAmount, { target: { value: '12,345' } });
    fireEvent.blur(editAmount);
    fireEvent.click(edit.getByRole('button', { name: 'Salvar alterações' }));
    expect(editAmount).toHaveValue('12,345');
    expect(editAmount).toHaveAccessibleDescription('Informe um valor com até duas casas decimais.');
    expect(mocks.update).not.toHaveBeenCalled();

    fireEvent.change(editAmount, { target: { value: '12.3' } });
    fireEvent.blur(editAmount);
    expect(editAmount).toHaveValue('12,30');
    fireEvent.click(edit.getByRole('button', { name: 'Salvar alterações' }));
    expect(mocks.update).toHaveBeenCalledExactlyOnceWith('2', expect.objectContaining({ amount: 12.3 }));
  });
});
