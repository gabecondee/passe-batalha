import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { Button } from '@/components/ui/button';
import { TrainingPlanDialog } from './TrainingPlanDialog';

const { updateProfile, refreshProfile } = vi.hoisted(() => ({
  updateProfile: vi.fn(),
  refreshProfile: vi.fn(),
}));

vi.mock('@/contexts/GameContext', () => ({
  useGame: () => ({ user: { id: 'profile-id', birthDate: '2000-01-01' }, refreshProfile }),
}));

vi.mock('@/integrations/supabase/client', () => ({
  supabase: {
    auth: { getUser: async () => ({ data: { user: { id: 'auth-id' } } }) },
    from: () => ({ update: updateProfile }),
  },
}));

it('edita medidas por digitação e pelos botões e salva os dias selecionados', async () => {
  const matchMedia = window.matchMedia;
  const desktop = vi.spyOn(window, 'matchMedia').mockImplementation(query => ({
    ...matchMedia(query), matches: query.includes('min-width'),
  }));
  const matchProfile = vi.fn().mockResolvedValue({ error: null });
  updateProfile.mockReturnValue({ eq: matchProfile });
  const onSave = vi.fn();

  try {
    render(<TrainingPlanDialog trigger={<Button>Criar plano de treino</Button>} onSave={onSave} />);
    const trigger = screen.getByRole('button', { name: 'Criar plano de treino' });
    fireEvent.click(trigger);
    const dialog = within(screen.getByRole('dialog', { name: 'Criar plano de treino' }));
    const save = dialog.getByRole('button', { name: 'Salvar plano' });
    expect(save).toBeDisabled();

    const height = dialog.getByRole('spinbutton', { name: /Altura em cm/ });
    fireEvent.change(height, { target: { value: '' } });
    expect(height).toHaveValue(null);
    fireEvent.change(height, { target: { value: '1' } });
    expect(height).toHaveValue(1);
    fireEvent.change(height, { target: { value: '178' } });
    fireEvent.click(dialog.getByRole('button', { name: 'Aumentar Altura em cm' }));
    expect(height).toHaveValue(179);
    fireEvent.change(dialog.getByRole('spinbutton', { name: /Peso em kg/ }), { target: { value: '250' } });

    fireEvent.click(dialog.getByRole('button', { name: 'Quarta-feira', pressed: false }));
    fireEvent.click(dialog.getByRole('button', { name: 'Quinta-feira', pressed: false }));
    fireEvent.click(dialog.getByRole('button', { name: 'Quarta-feira', pressed: true }));
    fireEvent.click(dialog.getByRole('button', { name: 'Sexta-feira', pressed: false }));
    fireEvent.change(dialog.getByLabelText('Horário'), { target: { value: '07:30' } });
    fireEvent.click(save);

    await waitFor(() => expect(onSave).toHaveBeenCalledWith({
      age: expect.any(Number), height: 179, weight: 200, days: ['Q2', 'S2'], time: '07:30',
    }));
    expect(updateProfile).toHaveBeenCalledWith({ height: 179, weight: 200 });
    expect(matchProfile).toHaveBeenCalledWith('id', 'auth-id');
    await waitFor(() => expect(trigger).toHaveFocus());
  } finally {
    desktop.mockRestore();
  }
});
