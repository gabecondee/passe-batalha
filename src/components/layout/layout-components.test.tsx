import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { EmptyState } from '@/components/layout/EmptyState';
import { ErrorState } from '@/components/layout/ErrorState';
import { FilterChips } from '@/components/layout/FilterChips';
import { NumberStepper } from '@/components/layout/NumberStepper';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageSection } from '@/components/layout/PageSection';
import { PageState } from '@/components/layout/PageState';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import { SegmentedControl } from '@/components/layout/SegmentedControl';

it('renderiza título, voltar, descrição e ações', () => {
  render(<MemoryRouter><PageHeader title="Editar missão" description="Revise os dados." backTo="/missions" actions={<span>Salvar</span>} /></MemoryRouter>);
  expect(screen.getByRole('heading', { level: 1, name: 'Editar missão' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Voltar' })).toHaveAttribute('href', '/missions');
  expect(screen.getByText('Revise os dados.')).toBeInTheDocument();
  expect(screen.getByText('Salvar')).toBeInTheDocument();
});

it('rotula a seção pelo título', () => {
  render(<PageSection title="Missões de hoje">Lista de missões</PageSection>);
  expect(screen.getByRole('region', { name: 'Missões de hoje' })).toHaveTextContent('Lista de missões');
});

it('mostra a ação do estado vazio', () => {
  render(<EmptyState title="Sem missões" action={<a href="/missions">Ver missões</a>} />);
  expect(screen.getByText('Sem missões')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Ver missões' })).toBeInTheDocument();
});

it('anuncia o erro e permite tentar novamente', () => {
  const retry = vi.fn();
  render(<ErrorState title="Falha ao carregar" onRetry={retry} />);
  expect(screen.getByRole('alert')).toHaveTextContent('Falha ao carregar');
  fireEvent.click(screen.getByRole('button', { name: 'Tentar novamente' }));
  expect(retry).toHaveBeenCalledOnce();
});

it('renderiza todos os estados e preserva conteúdo em caso de erro de atualização', () => {
  const view = render(<PageState state="loading" label="Carregando missões" />);
  expect(screen.getByRole('status')).toHaveTextContent('Carregando missões');
  view.rerender(<PageState state="empty" title="Sem missões" />);
  expect(screen.getByText('Sem missões')).toBeInTheDocument();
  view.rerender(<PageState state="content">Missão existente</PageState>);
  expect(screen.getByText('Missão existente')).toBeInTheDocument();
  view.rerender(<PageState state="error" title="Falha ao atualizar">Missão existente</PageState>);
  expect(screen.getByRole('alert')).toHaveTextContent('Falha ao atualizar');
  expect(screen.getByText('Missão existente')).toBeInTheDocument();
});

it.each([false, true])('abre e fecha diálogo com desktop = %s', async (desktop) => {
  const original = window.matchMedia;
  const spy = vi.spyOn(window, 'matchMedia').mockImplementation(query => ({
    ...original(query), matches: query.includes('min-width') && desktop,
  }));
  try {
    render(<ResponsiveDialog title="Editar missão" trigger={<button type="button">Editar</button>}>Detalhes</ResponsiveDialog>);
    fireEvent.click(screen.getByRole('button', { name: 'Editar' }));
    const dialog = screen.getByRole('dialog', { name: 'Editar missão' });
    expect(dialog).toHaveTextContent('Detalhes');
    expect(dialog.hasAttribute('data-vaul-drawer')).toBe(!desktop);
    fireEvent.keyDown(dialog, { key: 'Escape' });
    if (dialog.isConnected) {
      expect(dialog).toHaveAttribute('data-state', 'closed');
      const animationEnd = new Event('animationend', { bubbles: true });
      Object.defineProperty(animationEnd, 'animationName', { value: 'slideToBottom' });
      fireEvent(dialog, animationEnd);
    }
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await waitFor(() => expect(screen.getByRole('button', { name: 'Editar' })).toHaveFocus());
  } finally {
    spy.mockRestore();
  }
});

it('incrementa com precisão e respeita o limite', () => {
  const change = vi.fn();
  const view = render(<NumberStepper label="Peso" value={1.1} onChange={change} min={1} max={1.35} step={0.2} unit="kg" />);
  expect(screen.getByRole('status')).toHaveTextContent('1,1 kg');
  fireEvent.click(screen.getByRole('button', { name: 'Aumentar Peso' }));
  expect(change).toHaveBeenCalledWith(1.3);
  view.rerender(<NumberStepper label="Peso" value={1.35} onChange={change} min={1} max={1.35} />);
  expect(screen.getByRole('button', { name: 'Aumentar Peso' })).toBeDisabled();
});

const options = [{ value: 'daily', label: 'Diárias' }, { value: 'weekly', label: 'Semanais' }] as const;

it('mantém os filtros selecionados ao acrescentar outro', () => {
  const change = vi.fn();
  render(<FilterChips label="Frequência" options={options} value={['daily']} onChange={change} />);
  expect(screen.getByRole('button', { name: 'Diárias', pressed: true })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Semanais' }));
  expect(change).toHaveBeenCalledWith(['daily', 'weekly']);
});

it('troca a opção única e preserva a seleção ao acionar a mesma opção', () => {
  const change = vi.fn();
  render(<SegmentedControl label="Frequência" options={options} value="daily" onChange={change} />);
  fireEvent.click(screen.getByRole('radio', { name: 'Diárias', checked: true }));
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('radio', { name: 'Semanais' }));
  expect(change).toHaveBeenCalledWith('weekly');
});
