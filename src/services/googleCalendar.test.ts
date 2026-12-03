import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createPrimaryEvent, getGoogleConnection, GoogleCalendarError, listPrimaryEvents, startGoogleConnection } from './googleCalendar';

const invoke = vi.hoisted(() => vi.fn());
vi.mock('@/integrations/supabase/client', () => ({ supabase: { functions: { invoke } } }));
beforeEach(() => vi.clearAllMocks());
afterEach(() => vi.restoreAllMocks());

describe('Google Calendar response contracts', () => {
  it('returns a validated connection status', async () => {
    invoke.mockResolvedValue({ data: { connected: true, needsReconnect: false }, error: null });
    await expect(getGoogleConnection()).resolves.toEqual({ connected: true, needsReconnect: false });
  });

  it('rejects invalid success responses instead of treating strings as booleans', async () => {
    invoke.mockResolvedValue({ data: { connected: 'false', needsReconnect: false }, error: null });
    await expect(getGoogleConnection()).rejects.toBeInstanceOf(GoogleCalendarError);
  });

  it('preserves the reconnect code from a failed Edge request', async () => {
    invoke.mockResolvedValue({ data: null, error: { context: new Response(JSON.stringify({ error: 'Revogado', code: 'GOOGLE_RECONNECT_REQUIRED' })) } });
    await expect(getGoogleConnection()).rejects.toMatchObject({ message: 'Revogado', code: 'GOOGLE_RECONNECT_REQUIRED' });
  });

  it('handles gateway responses that are not JSON and clears the request timer', async () => {
    const clear = vi.spyOn(window, 'clearTimeout');
    invoke.mockResolvedValue({ data: null, error: { context: new Response('Bad gateway') } });
    await expect(getGoogleConnection()).rejects.toBeInstanceOf(GoogleCalendarError);
    expect(clear).toHaveBeenCalledTimes(1);
  });

  it('rejects malformed event lists but retains the existing missing-items convention', async () => {
    invoke.mockResolvedValueOnce({ data: { items: [{ id: 2 }] }, error: null });
    await expect(listPrimaryEvents()).rejects.toThrow('Resposta inválida');
    invoke.mockResolvedValueOnce({ data: {}, error: null });
    await expect(listPrimaryEvents()).resolves.toEqual([]);
  });

  it('maps valid all-day events without changing their local calendar date', async () => {
    invoke.mockResolvedValue({ data: { items: [{ id: 'event', summary: 'Treino', start: { date: '2026-12-03' } }] }, error: null });
    await expect(listPrimaryEvents()).resolves.toEqual([expect.objectContaining({ id: 'google-event', date: '2026-12-03', source: 'google' })]);
  });

  it('validates authorization and created-event identifiers', async () => {
    invoke.mockResolvedValueOnce({ data: { authorizationUrl: 42 }, error: null });
    await expect(startGoogleConnection()).rejects.toBeInstanceOf(GoogleCalendarError);
    invoke.mockResolvedValueOnce({ data: { id: 'created', htmlLink: 'https://calendar.google.com/' }, error: null });
    await expect(createPrimaryEvent({ name: 'Evento', date: '2026-12-03' })).resolves.toEqual({ id: 'created', htmlLink: 'https://calendar.google.com/' });
  });
});
