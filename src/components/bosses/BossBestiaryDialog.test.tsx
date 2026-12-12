import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { BossBestiaryDialog } from '@/components/bosses/BossBestiaryDialog';
import { mockBosses } from '@/data/bossData';
import type { Boss } from '@/types/boss';

beforeEach(() => {
  const matchMedia = window.matchMedia;
  vi.spyOn(window, 'matchMedia').mockImplementation(query => ({ ...matchMedia(query), matches: true }));
});

afterEach(() => vi.restoreAllMocks());

it.each([
  { id: 'boss-morthzul', name: "Morth'Zul", penalty: '−150 XP em Mental', reward: '+1.050 XP em Espiritual' },
  { id: 'boss-oculus-somnus', name: 'Oculus Somnus', penalty: '−105 XP em Mental', reward: '+770 XP em Espiritual' },
  { id: 'boss-nargul', name: 'Nargul', penalty: '−60 XP em Mental', reward: '+420 XP em Profissional' },
])('preserva regras e conteúdo de $name', async ({ id, name, penalty, reward }) => {
  const record = mockBosses.find(boss => boss.id === id);
  if (!record) throw new Error('Chefão fixo ausente: ' + id);
  const boss: Boss = { ...record, attributeArea: 'Mental' };
  const subtitle = boss.name.split(' - ')[1];
  render(<BossBestiaryDialog boss={boss} displayName={name} subtitle={subtitle} />);

  const trigger = screen.getByRole('button', { name: 'Consultar bestiário' });
  fireEvent.click(trigger);
  const dialog = screen.getByRole('dialog', { name });
  const content = within(dialog);

  expect(content.getAllByRole('heading', { level: 3 }).map(heading => heading.textContent)).toEqual([
    'Regras da batalha', 'Habilidades', 'Fraquezas', 'História',
  ]);
  expect(content.getByText(penalty)).toBeVisible();
  expect(content.getByText(reward)).toBeVisible();
  for (const line of [subtitle, boss.description, ...[...(boss.abilities ?? []), ...(boss.weaknesses ?? [])].map(trait => trait.name)]) {
    if (line) expect(content.getByText(line)).toBeVisible();
  }
  expect(dialog).not.toHaveTextContent('Arena de Chefões');

  fireEvent.keyDown(dialog, { key: 'Escape' });
  await waitFor(() => expect(trigger).toHaveFocus());
});

it('preserva valores legados e evita repetir o subtítulo derivado', () => {
  const boss: Boss = {
    id: 'boss-custom-example',
    name: 'Sentinela',
    description: 'Protege a entrada. Atravessá-la exige foco.',
    attributeArea: 'Mental',
    class: 'Guardião',
    vice: 'Procrastinação',
    difficulty: 'rare',
    defeated: false,
    xpReward: 600,
    penaltyXp: 200,
  };
  render(<BossBestiaryDialog boss={boss} displayName={boss.name} subtitle="Protege a entrada." />);
  fireEvent.click(screen.getByRole('button', { name: 'Consultar bestiário' }));

  const content = within(screen.getByRole('dialog', { name: boss.name }));
  expect(content.queryByText('Protege a entrada.')).not.toBeInTheDocument();
  expect(content.getByText(boss.description ?? '')).toBeVisible();
  expect(content.getByText('−200 XP em Mental')).toBeVisible();
  expect(content.getByText('+600 XP em Mental')).toBeVisible();
  expect(content.queryByRole('heading', { name: 'Habilidades' })).not.toBeInTheDocument();
  expect(content.queryByRole('heading', { name: 'Fraquezas' })).not.toBeInTheDocument();
});
