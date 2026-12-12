import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import type { ReactNode } from 'react';
import { MemoryRouter } from 'react-router-dom';
import type { JournalEntry } from '@/hooks/useJournal';
import Journal from './Journal';

const { createEntry, updateEntry, deleteEntry } = vi.hoisted(() => ({
  createEntry: vi.fn(),
  updateEntry: vi.fn(),
  deleteEntry: vi.fn(),
}));

const entries: JournalEntry[] = [{
  id: '1',
  title: 'Meu registro de hoje',
  category: 'reflexao',
  content: 'Uma reflexão.',
  date: new Date().toLocaleDateString('sv-SE'),
  createdAt: '',
  updatedAt: '',
  readingMinutes: 1,
  wordCount: 2,
}];

vi.mock('@/hooks/useJournal', async (importOriginal) => {
  const original = await importOriginal<typeof import('@/hooks/useJournal')>();
  return { ...original, useJournal: () => ({ entries, createEntry, updateEntry, deleteEntry }) };
});
vi.mock('@/components/layout/MainLayout', () => ({
  MainLayout: ({ children }: { children: ReactNode }) => <main>{children}</main>,
}));

function openJournal() {
  render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><Journal /></MemoryRouter>);
}

beforeEach(() => {
  const matchMedia = window.matchMedia;
  vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({
    ...matchMedia(query),
    matches: query === '(min-width: 768px)',
  }));
  vi.clearAllMocks();
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it('aplica somente um intervalo confirmado e preserva o filtro ao cancelar', async () => {
  openJournal();
  const custom = screen.getByRole('button', { name: 'Personalizar período' });
  fireEvent.click(custom);
  let dialog = screen.getByRole('dialog', { name: 'Período personalizado' });
  fireEvent.change(within(dialog).getByLabelText('Data inicial'), { target: { value: '2020-01-01' } });
  fireEvent.change(within(dialog).getByLabelText('Data final'), { target: { value: '2019-01-02' } });
  fireEvent.click(within(dialog).getByRole('button', { name: 'Aplicar período' }));
  expect(within(dialog).getByText('A data de fim deve ser igual ou posterior à de início.')).toBeVisible();

  fireEvent.click(within(dialog).getByRole('button', { name: 'Cancelar' }));
  expect(custom).toHaveAttribute('aria-pressed', 'false');
  expect(screen.getByText('Meu registro de hoje')).toBeVisible();

  fireEvent.click(custom);
  dialog = screen.getByRole('dialog', { name: 'Período personalizado' });
  fireEvent.change(within(dialog).getByLabelText('Data inicial'), { target: { value: '2020-01-01' } });
  fireEvent.change(within(dialog).getByLabelText('Data final'), { target: { value: '2020-01-02' } });
  fireEvent.click(within(dialog).getByRole('button', { name: 'Aplicar período' }));
  expect(screen.getByText('Nenhum registro no período')).toBeVisible();
  expect(screen.getAllByRole('button', { name: 'Criar registro' })).toHaveLength(1);

  fireEvent.click(custom);
  dialog = screen.getByRole('dialog', { name: 'Período personalizado' });
  expect(within(dialog).getByLabelText('Data inicial')).toHaveValue('2020-01-01');
  fireEvent.keyDown(dialog, { key: 'Escape' });
  await waitFor(() => expect(custom).toHaveFocus());
  expect(screen.getByText('Nenhum registro no período')).toBeVisible();
});

it('conserva a ação de criação única e mostra erros junto aos campos', async () => {
  openJournal();
  const create = screen.getByRole('button', { name: 'Criar registro' });
  fireEvent.click(create);
  const dialog = screen.getByRole('dialog', { name: 'Novo registro' });
  fireEvent.click(within(dialog).getByRole('button', { name: 'Salvar registro' }));
  expect(within(dialog).getByLabelText('Título')).toHaveAccessibleDescription('Dê um título ao registro.');
  expect(createEntry).not.toHaveBeenCalled();
  fireEvent.keyDown(dialog, { key: 'Escape' });
  await waitFor(() => expect(create).toHaveFocus());
});

it('prioriza a lista e mostra os indicadores e o texto completo sob demanda', async () => {
  openJournal();
  const list = screen.getByRole('list', { name: 'Registros recentes' });
  const entry = within(list).getByRole('button', { name: /Meu registro de hoje/ });
  expect(within(entry).getByText('Reflexão')).toBeVisible();
  expect(screen.queryByText('Dias seguidos')).not.toBeInTheDocument();
  expect(screen.queryByText('Uma reflexão.')).not.toBeInTheDocument();

  const summary = screen.getByRole('button', { name: 'Ver resumo' });
  const filters = screen.getByRole('group', { name: 'Período dos registros' });
  expect(summary.compareDocumentPosition(filters) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  fireEvent.click(summary);
  const dialog = screen.getByRole('dialog', { name: 'Resumo do período' });
  expect(within(dialog).getByText('Palavras escritas')).toBeVisible();
  expect(within(dialog).getByText('2')).toBeVisible();
  fireEvent.keyDown(dialog, { key: 'Escape' });
  await waitFor(() => expect(summary).toHaveFocus());

  fireEvent.click(entry);
  const details = screen.getByRole('dialog', { name: 'Meu registro de hoje' });
  expect(within(details).getByText('Uma reflexão.')).toBeVisible();
  expect(within(details).getByText(/1 min de leitura/)).toBeVisible();
});

it('cancela a exclusão e retorna do editor ao cartão que abriu o registro', async () => {
  openJournal();
  const entry = screen.getByRole('button', { name: /Meu registro de hoje/ });
  fireEvent.click(entry);
  const details = screen.getByRole('dialog', { name: 'Meu registro de hoje' });
  fireEvent.click(within(details).getByRole('button', { name: 'Excluir registro' }));
  const confirmation = screen.getByRole('alertdialog', { name: 'Excluir registro?' });
  fireEvent.click(within(confirmation).getByRole('button', { name: 'Cancelar' }));
  expect(deleteEntry).not.toHaveBeenCalled();
  fireEvent.click(within(details).getByRole('button', { name: 'Editar registro' }));
  const editor = screen.getByRole('dialog', { name: 'Editar registro' });
  expect(within(editor).getByLabelText('Título')).toHaveValue('Meu registro de hoje');
  fireEvent.keyDown(editor, { key: 'Escape' });
  await waitFor(() => expect(entry).toHaveFocus());
  expect(updateEntry).not.toHaveBeenCalled();
});
