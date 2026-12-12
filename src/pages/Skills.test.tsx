import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import Skills from '@/pages/Skills';
import type { Skill } from '@/types/game';

const { addSkill, deleteSkill } = vi.hoisted(() => ({ addSkill: vi.fn(), deleteSkill: vi.fn() }));

const defaultSkill: Skill = {
  id: 'default', name: 'Leitura', description: '', icon: '📖', attribute: 'mental',
  xp: 0, level: 0, maxLevel: 10, unlocked: true, isDefault: true,
};
const personalSkill: Skill = {
  ...defaultSkill, id: 'personal', name: 'Corrida', icon: '🏃', attribute: 'physical', isDefault: false,
};

vi.mock('@/contexts/GameContext', () => ({
  useGame: () => ({ skills: [defaultSkill, personalSkill], attributes: [], addSkill, deleteSkill }),
}));
vi.mock('@/components/layout/MainLayout', () => ({
  MainLayout: ({ children }: { children: React.ReactNode }) => <main>{children}</main>,
}));

beforeEach(() => {
  vi.clearAllMocks();
  const matchMedia = window.matchMedia;
  vi.spyOn(window, 'matchMedia').mockImplementation(query => ({ ...matchMedia(query), matches: true }));
});

afterEach(() => vi.restoreAllMocks());

it('filtra a lista e abre o formulário com a área selecionada', async () => {
  render(<Skills />);
  expect(screen.getByRole('heading', { name: 'Leitura' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Corrida' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Financeira' }));
  expect(screen.getByText('Nenhuma habilidade na área Financeira')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Física' }));
  expect(screen.queryByRole('heading', { name: 'Leitura' })).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Criar habilidade' }));
  const dialog = within(screen.getByRole('dialog', { name: 'Nova habilidade' }));
  expect(dialog.getByRole('combobox', { name: 'Área' })).toHaveTextContent('Física');
  const submit = dialog.getByRole('button', { name: 'Criar habilidade' });
  expect(submit).toBeDisabled();
  fireEvent.change(dialog.getByRole('textbox', { name: 'Nome da habilidade' }), { target: { value: '  Natação  ' } });
  fireEvent.click(submit);
  expect(addSkill).toHaveBeenCalledWith({
    name: 'Natação', description: 'Habilidade de Físico', icon: '⚔️', attribute: 'physical',
  });
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  await waitFor(() => expect(screen.getByRole('button', { name: 'Criar habilidade' })).toHaveFocus());
});

it('pede uma área ao criar pela lista completa', () => {
  render(<Skills />);
  fireEvent.click(screen.getByRole('button', { name: 'Criar habilidade' }));
  const dialog = within(screen.getByRole('dialog', { name: 'Nova habilidade' }));
  fireEvent.change(dialog.getByRole('textbox', { name: 'Nome da habilidade' }), { target: { value: 'Natação' } });
  const area = dialog.getByRole('combobox', { name: 'Área' });
  expect(area).toHaveTextContent('Selecione uma área');
  const submit = dialog.getByRole('button', { name: 'Criar habilidade' });
  expect(submit).toBeDisabled();
  fireEvent.keyDown(area, { key: 'Enter' });
  fireEvent.click(screen.getByRole('option', { name: 'Física' }));
  expect(submit).toBeEnabled();
  fireEvent.click(submit);
  expect(addSkill).toHaveBeenCalledWith(expect.objectContaining({ attribute: 'physical' }));
});

it('mostra o radar sob demanda e volta ao filtro ativo', async () => {
  render(<Skills />);
  fireEvent.click(screen.getByRole('button', { name: 'Física' }));
  expect(screen.queryByText('Profissional', { selector: 'text' })).not.toBeInTheDocument();

  const trigger = screen.getByRole('button', { name: 'Ver progresso por área' });
  fireEvent.click(trigger);
  const dialog = within(screen.getByRole('dialog', { name: 'Progresso por área' }));
  expect(dialog.getByText('Profissional', { selector: 'text' })).toBeInTheDocument();
  fireEvent.click(dialog.getByRole('button', { name: 'Voltar à lista' }));

  await waitFor(() => expect(trigger).toHaveFocus());
  expect(screen.getByRole('button', { name: 'Física', pressed: true })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Corrida' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Leitura' })).not.toBeInTheDocument();
});

it('protege habilidades padrão e só exclui a personalizada após confirmação', async () => {
  render(<Skills />);
  expect(screen.queryByRole('button', { name: 'Excluir habilidade Leitura' })).not.toBeInTheDocument();
  const trigger = screen.getByRole('button', { name: 'Excluir habilidade Corrida' });

  fireEvent.click(trigger);
  const dialog = within(screen.getByRole('alertdialog', { name: 'Excluir habilidade?' }));
  expect(dialog.getByText('“Corrida” será excluída.')).toBeInTheDocument();
  fireEvent.click(dialog.getByRole('button', { name: 'Cancelar' }));
  expect(deleteSkill).not.toHaveBeenCalled();
  await waitFor(() => expect(trigger).toHaveFocus());

  fireEvent.click(trigger);
  fireEvent.click(within(screen.getByRole('alertdialog')).getByRole('button', { name: 'Excluir' }));
  expect(deleteSkill).toHaveBeenCalledExactlyOnceWith('personal');
  await waitFor(() => expect(screen.getByRole('region', { name: 'Lista de habilidades' })).toHaveFocus());
});
