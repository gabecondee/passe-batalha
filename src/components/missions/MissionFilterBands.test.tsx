import { useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { MissionFilterBands } from './MissionFilterBands';

afterEach(cleanup);
it('keeps counters stable and shows difficulty detail only for exactly one selection', () => {
  const counts = { byDifficulty: { 1: 0, 2: 3, 3: 1, 4: 2, 5: 0 }, byArea: { mental: 3 } };
  function Fixture() {
    const [difficulty, setDifficulty] = useState<number[]>([]);
    const [areas, setAreas] = useState<string[]>([]);
    return <MissionFilterBands difficulty={difficulty} areas={areas} setDifficulty={setDifficulty} setAreas={setAreas} counts={counts} />;
  }
  render(<Fixture />);
  const hard = screen.getByRole('button', { name: /Difícil: 2 de 2 missões, limite atingido/ });
  const mental = screen.getByRole('button', { name: /MENTAL: 3 missões em andamento/ });
  expect(screen.queryByText(/Oferecem bastante resistência mental/)).not.toBeInTheDocument();
  fireEvent.click(hard);
  expect(screen.getByText(/Oferecem bastante resistência mental/)).toHaveTextContent('limite atingido');
  fireEvent.click(mental);
  expect(hard).toHaveTextContent('2/2');
  expect(mental).toHaveTextContent('3');
  fireEvent.click(screen.getByRole('button', { name: /Fácil: 3 de 6 missões/ }));
  expect(screen.queryByText(/Oferecem bastante resistência mental/)).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Limpar' }));
  expect(hard).toHaveAttribute('aria-pressed', 'false');
  expect(mental).toHaveAttribute('aria-pressed', 'false');
});
