import type { ReactNode } from 'react';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { AgendaEvent } from '@/types/agenda';
import Agenda from './Agenda';

const mocks = vi.hoisted(() => ({ events: [] as AgendaEvent[], toggle: vi.fn() }));
vi.mock('react-router-dom', () => ({ useNavigate: () => vi.fn() }));
vi.mock('@/components/layout/MainLayout', () => ({ MainLayout: ({ children }: { children: ReactNode }) => <div>{children}</div> }));
vi.mock('@/components/layout/PageTransition', () => ({ PageTransition: ({ children }: { children: ReactNode }) => <div>{children}</div> }));
vi.mock('@/components/agenda/AddEventDialog', () => ({ AddEventDialog: () => null }));
vi.mock('@/hooks/useAgenda', () => ({ useAgenda: () => ({ events: mocks.events, toggleComplete: mocks.toggle, eventsByDate: (date: Date) => mocks.events.filter((event) => event.date === [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-')) }) }));
afterEach(() => { cleanup(); vi.useRealTimers(); });

describe('Agenda time-dependent summaries', () => {
  it('recalculates overdue counts on a later render even when the events array is unchanged', () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 11, 3, 9, 0));
    mocks.events = [{ id: 'event', name: 'Consulta', date: '2026-12-03', time: '10:00', category: 'health', recurrence: 'none', source: 'manual', completed: false, createdAt: '2026-12-01' }];
    const { rerender } = render(<Agenda />);
    const overdueCard = screen.getByRole('button', { name: 'Nenhum compromisso atrasado' });
    if (!overdueCard) throw new Error('Summary card not rendered');
    expect(within(overdueCard).getByText('Em dia')).toBeInTheDocument();
    vi.setSystemTime(new Date(2026, 11, 3, 11, 0));
    rerender(<Agenda />);
    expect(within(overdueCard).getByText('1')).toBeInTheDocument();
  });
});

describe('Filtros de compromissos', () => {
  it('mostra o dia selecionado, a semana e o mês, inclusive na mudança de mês', () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 11, 3, 9));
    const event = (id: string, date: string): AgendaEvent => ({ id, name: id, date, category: 'health', recurrence: 'none', source: 'manual', createdAt: date });
    mocks.events = [event('Hoje', '2026-12-03'), event('Semana', '2026-12-05'), event('Outro mês', '2026-11-29'), event('Depois', '2026-12-20')];
    render(<Agenda />);
    expect(screen.getByText('Hoje', { selector: 'div' })).toBeInTheDocument();
    expect(screen.queryByText('Depois')).not.toBeInTheDocument();
    fireEvent.mouseDown(screen.getByRole('tab', { name: 'Semana' }), { button: 0, ctrlKey: false });
    expect(screen.getByText('Outro mês')).toBeInTheDocument();
    expect(screen.queryByText('Depois')).not.toBeInTheDocument();
    fireEvent.mouseDown(screen.getByRole('tab', { name: 'Mês' }), { button: 0, ctrlKey: false });
    expect(screen.getByText('Depois')).toBeInTheDocument();
    expect(screen.queryByText('Outro mês')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Mês anterior' }));
    expect(screen.getByText('Outro mês')).toBeInTheDocument();
    expect(screen.queryByText('Depois')).not.toBeInTheDocument();
    expect(screen.getByRole('tab', { name: '01/11' })).toBeInTheDocument();
  });
});


describe('Apresentação dos compromissos', () => {
  const makeEvent = (id: string, date: string, extra: Partial<AgendaEvent> = {}): AgendaEvent => ({ id, name: id, date, category: 'personal', recurrence: 'none', source: 'manual', createdAt: date, ...extra });
  const selectTab = (name: string) => fireEvent.mouseDown(screen.getByRole('tab', { name }), { button: 0, ctrlKey: false });

  it('limita semana e mês, expande e recolhe sem rolagem interna', () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 11, 3, 9));
    mocks.events = Array.from({ length: 12 }, (_, index) => makeEvent('Evento ' + index, '2026-12-03'));
    render(<Agenda />);
    selectTab('Semana');
    expect(screen.getByText('03 de dezembro')).toBeInTheDocument();
    expect(screen.queryByText('Evento 10')).not.toBeInTheDocument();
    const section = screen.getByText('Compromissos').closest('section');
    expect(section?.querySelector('.overflow-y-auto, .overflow-y-scroll')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Ver mais' }));
    expect(screen.getByText('Evento 11')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver menos' }));
    expect(screen.queryByText('Evento 10')).not.toBeInTheDocument();
    selectTab('Mês');
    expect(screen.queryByText('Evento 10')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver mais' }));
    expect(screen.getByText('Evento 11')).toBeInTheDocument();
  });

  it('preserva ações e ícones, exibe dia todo e restringe edição aos manuais', () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 11, 3, 12));
    mocks.toggle.mockClear();
    mocks.events = [makeEvent('Pendente', '2026-12-03'), makeEvent('Atrasado', '2026-12-03', { time: '09:00', source: 'google' }), makeEvent('Concluído', '2026-12-03', { completed: true, source: 'training' })];
    render(<Agenda />);
    expect(screen.getAllByText('Dia todo')).toHaveLength(2);
    const pending = screen.getByRole('button', { name: 'Marcar Pendente como concluído' });
    expect(pending.querySelector('.lucide-hourglass')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Marcar Atrasado como concluído' }).querySelector('.lucide-clock')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Marcar Concluído como pendente' }).querySelector('.lucide-circle-check')).toBeInTheDocument();
    fireEvent.click(pending);
    expect(mocks.toggle).toHaveBeenCalledWith('Pendente');
    fireEvent.click(screen.getByRole('button', { name: 'Marcar Atrasado como concluído' }));
    fireEvent.click(screen.getByRole('button', { name: 'Marcar Concluído como pendente' }));
    expect(mocks.toggle).toHaveBeenCalledWith('Atrasado');
    expect(mocks.toggle).toHaveBeenCalledWith('Concluído');
    expect(screen.getByRole('button', { name: 'Editar Pendente' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Editar Atrasado' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Editar Concluído' })).not.toBeInTheDocument();
  });

  it('mostra mensagens vazias e navega pela virada do ano', () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 11, 3, 9));
    mocks.events = [];
    render(<Agenda />);
    expect(screen.getByText('Nenhum compromisso hoje')).toBeInTheDocument();
    selectTab('Semana');
    expect(screen.getByText('Nenhum compromisso nesta semana')).toBeInTheDocument();
    selectTab('Mês');
    expect(screen.getByText('Nenhum compromisso neste mês')).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /de dezembro/i })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Próximo mês' }));
    expect(screen.getAllByText('janeiro de 2027').length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole('button', { name: 'Mês anterior' }));
    expect(screen.getAllByText('dezembro de 2026').length).toBeGreaterThan(0);
  });
});


describe('Indicadores e calendário compacto', () => {
  const event = (id: string, date: string, extra: Partial<AgendaEvent> = {}): AgendaEvent => ({ id, name: id, date, category: 'personal', recurrence: 'none', source: 'manual', createdAt: date, ...extra });
  it('conta períodos locais sobrepostos e filtra todos os atrasados', () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 11, 3, 12));
    mocks.events = [event('Hoje atrasado', '2026-12-03', { time: '09:00' }), event('Hoje inteiro', '2026-12-03'), event('Concluído', '2026-12-03', { completed: true }), event('Antigo', '2026-11-01'), event('Domingo', '2026-11-29'), event('Sábado', '2026-12-05'), event('Próximo domingo', '2026-12-06')];
    render(<Agenda />);
    expect(screen.getByRole('button', { name: 'Hoje: 2 compromissos não concluídos' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Esta semana: 4 compromissos não concluídos' })).toBeInTheDocument();
    const overdue = screen.getByRole('button', { name: 'Atrasados: 3 compromissos pendentes de qualquer data' });
    expect(overdue).toHaveAttribute('aria-pressed', 'false');
    expect(within(overdue).getByText('3')).toHaveClass('text-destructive');
    fireEvent.click(overdue);
    expect(screen.getByText('Antigo')).toBeInTheDocument();
    expect(screen.getByText('01 de novembro')).toBeInTheDocument();
    expect(screen.queryByText('Hoje inteiro')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Remover filtro de atrasados' }));
    expect(screen.queryByText('Antigo')).not.toBeInTheDocument();
    fireEvent.click(overdue);
    fireEvent.mouseDown(screen.getByRole('tab', { name: 'Semana' }), { button: 0, ctrlKey: false });
    expect(overdue).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(screen.getByRole('button', { name: /20 de dezembro de 2026/ }));
    expect(screen.getByRole('button', { name: 'Esta semana: 4 compromissos não concluídos' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Esta semana: 4 compromissos não concluídos' }));
    expect(screen.getByRole('tab', { name: 'Hoje' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Semana' })).toHaveAttribute('aria-selected', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Hoje: 2 compromissos não concluídos' }));
    expect(screen.getByRole('tab', { name: 'Hoje' })).toHaveAttribute('aria-selected', 'true');
  });
  it('exibe contagem de pontos, células compactas e filtro vazio', () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 11, 3, 9));
    mocks.events = [event('Um', '2026-12-03'), event('Dois', '2026-12-04'), event('Três', '2026-12-04'), event('Quatro', '2026-12-05'), event('Cinco', '2026-12-05'), event('Seis', '2026-12-05'), event('Sete', '2026-12-05')];
    render(<Agenda />);
    const day = (date: number) => screen.getByRole('button', { name: new RegExp('^' + date + ' de dezembro de 2026,') });
    expect(day(2).querySelectorAll('.rounded-full')).toHaveLength(0);
    expect(day(3).querySelectorAll('.rounded-full')).toHaveLength(1);
    expect(day(4).querySelectorAll('.rounded-full')).toHaveLength(2);
    expect(day(5).querySelectorAll('.rounded-full')).toHaveLength(3);
    expect(day(3)).toHaveClass('h-10');
    expect(day(3)).toHaveAttribute('aria-pressed', 'true');
    const overdue = screen.getByRole('button', { name: 'Nenhum compromisso atrasado' });
    expect(within(overdue).getByText('Em dia')).toBeInTheDocument();
    expect(overdue.querySelector('.lucide-circle-check')).toHaveClass('text-emerald-400');
    fireEvent.click(overdue);
    expect(screen.getByText('Nenhum compromisso atrasado')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Voltar' }).parentElement).toContainElement(screen.getByRole('heading', { name: 'Agenda' }));
  });
});


describe('Estados visuais dos indicadores', () => {
  it('acompanha a data, semana e filtro selecionados', () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 11, 3, 12));
    mocks.events = [];
    render(<Agenda />);
    const today = screen.getByRole('button', { name: 'Hoje: 0 compromissos não concluídos' });
    const week = screen.getByRole('button', { name: 'Esta semana: 0 compromissos não concluídos' });
    const overdue = screen.getByRole('button', { name: 'Nenhum compromisso atrasado' });
    expect(today).toHaveAttribute('aria-pressed', 'true');
    expect(today.querySelector('.lucide-sun')).toHaveAttribute('aria-hidden', 'true');
    expect(week.querySelector('.lucide-calendar-days')).toHaveAttribute('aria-hidden', 'true');
    fireEvent.click(screen.getByRole('button', { name: /20 de dezembro de 2026/ }));
    expect(today).toHaveAttribute('aria-pressed', 'false');
    fireEvent.mouseDown(screen.getByRole('tab', { name: 'Semana' }), { button: 0, ctrlKey: false });
    expect(week).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(week);
    expect(week).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(overdue);
    expect(week).toHaveAttribute('aria-pressed', 'false');
    expect(overdue).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(today);
    expect(today).toHaveAttribute('aria-pressed', 'true');
  });
});
