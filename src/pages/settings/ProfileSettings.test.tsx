import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ProfileSettings from '@/pages/settings/ProfileSettings';

const { maybeSingle, update, updateAvatar, refreshProfile, compressProfileImage } = vi.hoisted(() => ({
  maybeSingle: vi.fn(),
  update: vi.fn(),
  updateAvatar: vi.fn(),
  refreshProfile: vi.fn(),
  compressProfileImage: vi.fn(),
}));

vi.mock('@/contexts/GameContext', () => ({
  useGame: () => ({ user: { name: 'Ana', avatar: '' }, updateAvatar, refreshProfile }),
}));
vi.mock('@/lib/profileImage', () => ({ compressProfileImage }));

vi.mock('@/integrations/supabase/client', () => ({
  supabase: {
    auth: { getUser: async () => ({ data: { user: { id: 'ana' } } }) },
    from: () => ({
      select: () => ({ eq: () => ({ maybeSingle }) }),
      update: (values: unknown) => ({ eq: (column: string, id: string) => update(values, column, id) }),
    }),
  },
}));

vi.mock('@/components/layout/MainLayout', () => ({
  MainLayout: ({ children }: { children: React.ReactNode }) => <main>{children}</main>,
}));

const profile = {
  name: 'Ana',
  class: 'mage',
  birth_date: '2003-05-13',
  weight: 68.5,
  height: 170,
  gender: 'female',
};

function renderSettings() {
  return render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><ProfileSettings /></MemoryRouter>,
  );
}

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  maybeSingle.mockResolvedValue({ data: profile });
  update.mockResolvedValue({ error: null });
  refreshProfile.mockResolvedValue(undefined);
  updateAvatar.mockResolvedValue(undefined);
  compressProfileImage.mockResolvedValue('data:image/png;base64,imagem');
});

it('mostra o carregamento e preenche os campos com rótulos acessíveis', async () => {
  renderSettings();

  expect(screen.getByRole('status')).toHaveTextContent('Carregando dados do perfil');
  expect(screen.queryByRole('button', { name: 'Salvar alterações' })).not.toBeInTheDocument();
  expect(await screen.findByRole('textbox', { name: 'Nome' })).toHaveValue('Ana');
  expect(screen.getByRole('combobox', { name: 'Classe' })).toHaveTextContent('Mago');
  expect(screen.getByRole('combobox', { name: /Sexo/ })).toHaveTextContent('Feminino');
  expect(screen.getByRole('button', { name: /Data de nascimento/ })).toHaveTextContent('13/05/2003');
  expect(screen.getByRole('link', { name: 'Voltar' })).toHaveAttribute('href', '/profile');
});

it('salva ajustes numéricos e aceita limpar um campo opcional', async () => {
  renderSettings();

  const name = await screen.findByRole('textbox', { name: 'Nome' });
  const weight = screen.getByRole('spinbutton', { name: /Peso/ });
  const height = screen.getByRole('spinbutton', { name: /Altura/ });
  fireEvent.change(name, { target: { value: '  Ana Maria  ' } });
  fireEvent.change(weight, { target: { value: '69.2' } });
  fireEvent.click(screen.getByRole('button', { name: /Aumentar Peso/ }));
  expect(weight).toHaveValue(69.7);
  fireEvent.click(screen.getByRole('button', { name: /Diminuir Altura/ }));
  expect(height).toHaveValue(169);
  fireEvent.change(height, { target: { value: '' } });
  expect(height).toHaveValue(null);

  fireEvent.click(screen.getByRole('button', { name: 'Salvar alterações' }));
  await waitFor(() => expect(refreshProfile).toHaveBeenCalledOnce());
  expect(update).toHaveBeenCalledWith({ ...profile, name: 'Ana Maria', weight: 69.7, height: null }, 'id', 'ana');
});

it('remove a foto sem salvar os dados do formulário', async () => {
  renderSettings();
  await screen.findByRole('textbox', { name: 'Nome' });

  fireEvent.click(screen.getByRole('button', { name: 'Remover foto' }));

  await waitFor(() => expect(updateAvatar).toHaveBeenCalledWith(null));
  expect(update).not.toHaveBeenCalled();
});

it('abre o seletor e envia a imagem comprimida sem salvar o formulário', async () => {
  const { container } = renderSettings();
  await screen.findByRole('textbox', { name: 'Nome' });
  const input = container.querySelector('input[type="file"]');
  if (!(input instanceof HTMLInputElement)) throw new Error('Seletor de foto ausente');
  const openPicker = vi.spyOn(input, 'click');
  const file = new File(['imagem'], 'avatar.png', { type: 'image/png' });

  fireEvent.click(screen.getByRole('button', { name: 'Alterar foto' }));
  expect(openPicker).toHaveBeenCalledOnce();
  fireEvent.change(input, { target: { files: [file] } });

  await waitFor(() => expect(updateAvatar).toHaveBeenCalledWith('data:image/png;base64,imagem'));
  expect(compressProfileImage).toHaveBeenCalledWith(file);
  expect(update).not.toHaveBeenCalled();
  expect(screen.getByRole('button', { name: 'Alterar foto' })).toBeEnabled();
});
