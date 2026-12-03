import type { ReactNode } from 'react';
import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { AgendaEvent } from '@/types/agenda';
import Agenda from './Agenda';

const mocks = vi.hoisted((): { events: AgendaEvent[] } => ({ events: [] }));
vi.mock('react-router-dom', () => ({ useNavigate: () => vi.fn() }));
vi.mock('@/components/layout/MainLayout', () => ({ MainLayout: ({ children }: { children: ReactNode }) => <div>{children}</div> }));
vi.mock('@/components/layout/PageTransition', () => ({ PageTransition: ({ children }: { children: ReactNode }) => <div>{children}</div> }));
vi.mock('@/components/agenda/AddEventDialog', () => ({ AddEventDialog: () => null }));
vi.mock('@/hooks/useAgenda', () => ({ useAgenda: () => ({ events: mocks.events, eventsByDate: () => mocks.events }) }));
afterEach(() => { cleanup(); vi.useRealTimers(); });

describe('Agenda time-dependent summaries', () => {
  it('recalculates overdue counts on a later render even when the events array is unchanged', () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 11, 3, 9, 0));
    mocks.events = [{ id: 'event', name: 'Consulta', date: '2026-12-03', time: '10:00', category: 'health', recurrence: 'none', source: 'manual', completed: false, createdAt: '2026-12-01' }];
    const { rerender } = render(<Agenda />);
    const overdueCard = screen.getByText('Atrasados').parentElement;
    if (!overdueCard) throw new Error('Summary card not rendered');
    expect(within(overdueCard).getByText('0')).toBeInTheDocument();
    vi.setSystemTime(new Date(2026, 11, 3, 11, 0));
    rerender(<Agenda />);
    expect(within(overdueCard).getByText('1')).toBeInTheDocument();
  });
});
