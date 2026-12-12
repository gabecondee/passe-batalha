import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import type { Boss } from '@/types/boss';
import { BossListItem } from './BossListItem';

const boss: Boss = {
  id: 'boss-custom-example',
  name: 'Sentinela',
  class: 'Guardião',
  vice: 'Procrastinação',
  difficulty: 'rare',
  attributeArea: 'Mental',
  defeated: false,
  xpReward: 600,
  requiredLevel: 4,
};

it.each([
  { button: 'Concluir ação', success: true },
  { button: 'Registrar falha', success: false },
])('registra o resultado do dia ao escolher $button', ({ button, success }) => {
  const onRecord = vi.fn().mockResolvedValue(true);
  const onDelete = vi.fn();
  render(
    <MemoryRouter>
      <ul>
        <BossListItem
          boss={boss}
          locked={false}
          inBattle
          todayAction={{ day: '3', status: 'pending', action: 'Planejar o dia' }}
          onRecord={onRecord}
          onDelete={onDelete}
        />
      </ul>
    </MemoryRouter>,
  );

  expect(screen.getByRole('link', { name: 'Ver chefão: Sentinela' })).toHaveAttribute('href', '/bosses/boss-custom-example');
  expect(screen.getByText('Raro')).toBeVisible();
  const trigger = screen.getByRole('button', { name: 'Registrar ação de hoje' });
  fireEvent.click(trigger);
  const dialog = screen.getByRole('dialog', { name: 'Ação de hoje' });
  expect(within(dialog).getByText('Planejar o dia')).toBeVisible();
  expect(onRecord).not.toHaveBeenCalled();

  fireEvent.click(within(dialog).getByRole('button', { name: button }));
  expect(onRecord).toHaveBeenCalledExactlyOnceWith(boss.id, 3, success);
  expect(onDelete).not.toHaveBeenCalled();
  expect(trigger).toHaveAttribute('aria-expanded', 'false');
});

it('preserva o sigilo e desabilita as ações de um chefão bloqueado', () => {
  render(
    <MemoryRouter>
      <ul>
        <BossListItem boss={boss} locked inBattle todayAction={null} onRecord={vi.fn()} onDelete={vi.fn()} />
      </ul>
    </MemoryRouter>,
  );

  expect(screen.getByRole('heading', { name: 'Chefão bloqueado' })).toBeVisible();
  expect(screen.getByText('Requer nível 4')).toBeVisible();
  expect(screen.queryByText('Sentinela')).not.toBeInTheDocument();
  expect(screen.queryByRole('link')).not.toBeInTheDocument();
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});
