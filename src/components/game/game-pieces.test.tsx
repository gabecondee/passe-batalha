import { render, screen, within } from '@testing-library/react';
import { AreaBadge } from '@/components/game/AreaBadge';
import { AreaIcon } from '@/components/game/AreaIcon';
import { DifficultyPips } from '@/components/game/DifficultyPips';
import { LevelBadge } from '@/components/game/LevelBadge';
import { StatTile } from '@/components/game/StatTile';
import { XpBar } from '@/components/game/XpBar';
import { getAreaConfig } from '@/lib/areaConfig';

it('renderiza a área com ícone decorativo e fallback para outras áreas', () => {
  render(<><AreaBadge area="spiritual" /><AreaBadge area="unknown" /></>);
  expect(screen.getByText('Espiritual')).toBeInTheDocument();
  expect(screen.getByText('Outra')).toBeInTheDocument();
  expect(screen.queryByRole('img')).not.toBeInTheDocument();
});

it('nomeia o ícone avulso e liga a compatibilidade ao mesmo token de área', () => {
  render(<AreaIcon area="physical" />);
  expect(screen.getByRole('img', { name: 'Física' })).toHaveClass('text-area-fisica');
  expect(getAreaConfig('physical').token).toBe('--area-fisica');
});

it('representa dificuldade com cinco pontos e nível em texto', () => {
  render(<DifficultyPips level={3} />);
  const indicator = screen.getByText('Média').querySelector('[aria-hidden="true"]');
  expect(indicator?.children).toHaveLength(5);
  expect(indicator?.querySelectorAll('.bg-foreground')).toHaveLength(3);
});

it('mostra nível, total de XP e números tabulares', () => {
  render(<XpBar level={7} currentXp={1340} targetXp={1500} />);
  expect(screen.getByText('Nível 7 → 8')).toBeInTheDocument();
  expect(screen.getByText('1.340 / 1.500 XP')).toHaveClass('tabular-nums');
  expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuetext', '1.340 / 1.500 XP');
});

it('renderiza o número de nível em destaque', () => {
  render(<LevelBadge level={7} />);
  expect(screen.getByText('7')).toHaveClass('tabular-nums');
  expect(screen.getByText('Nível')).toBeInTheDocument();
});

it('associa a estatística ao seu rótulo', () => {
  render(<StatTile label="Missões ativas" value={21} />);
  const label = screen.getByText('Missões ativas');
  expect(label.tagName).toBe('DT');
  const list = label.closest('dl');
  expect(list).toBeInTheDocument();
  expect(within(screen.getByRole('definition')).getByText('21')).toBeInTheDocument();
});
