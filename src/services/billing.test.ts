/** startCheckout: cada respuesta del endpoint se traduce a un reason estable para la UI. */

jest.mock('../supabase', () => ({
  isSupabaseConfigured: true,
  supabase: {
    auth: {
      getSession: jest.fn()
    }
  }
}));

import { startCheckout } from './billing';

const mocked = require('../supabase') as any;
const getSession = mocked.supabase.auth.getSession as jest.Mock;
const mockFetch = jest.fn();
(global as any).fetch = mockFetch;

const jsonResponse = (status: number, body: unknown) =>
  Promise.resolve({
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(body)
  });

beforeEach(() => {
  getSession.mockReset();
  getSession.mockResolvedValue({ data: { session: { access_token: 'tok-123' } } });
  mockFetch.mockReset();
});

describe('startCheckout', () => {
  it('rechaza el plan free sin llamar a la red', async () => {
    const result = await startCheckout('free', 'monthly');

    expect(result).toEqual({ ok: false, reason: 'invalid_plan', message: 'El plan gratuito no requiere pago.' });
    expect(mockFetch).not.toHaveBeenCalled();
    expect(getSession).not.toHaveBeenCalled();
  });

  it('devuelve unauthorized si no hay sesión', async () => {
    getSession.mockResolvedValue({ data: { session: null } });

    const result = await startCheckout('pro', 'annual');

    expect(result.ok).toBe(false);
    expect(result.reason).toBe('unauthorized');
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it('envía planId, ciclo y URLs de retorno con el token Bearer', async () => {
    mockFetch.mockReturnValue(jsonResponse(200, { checkoutUrl: 'https://pay.example/checkout' }));

    const result = await startCheckout('pro', 'monthly');

    expect(result.ok).toBe(true);
    expect(result.checkoutUrl).toBe('https://pay.example/checkout');

    const [url, init] = mockFetch.mock.calls[0];
    expect(url).toBe('/api/checkout');
    expect(init.method).toBe('POST');
    expect(init.headers.Authorization).toBe('Bearer tok-123');
    const body = JSON.parse(init.body);
    expect(body.planId).toBe('pro');
    expect(body.billingCycle).toBe('monthly');
    expect(body.successUrl).toContain('/checkout/exito?session_id={CHECKOUT_SESSION_ID}');
    expect(body.cancelUrl).toContain('/checkout/cancelado');
  });

  it('traduce 503 a not_configured', async () => {
    mockFetch.mockReturnValue(jsonResponse(503, { error: 'Pagos deshabilitados' }));

    const result = await startCheckout('enterprise', 'annual');

    expect(result.ok).toBe(false);
    expect(result.reason).toBe('not_configured');
    expect(result.message).toBe('Pagos deshabilitados');
  });

  it('traduce 401 a unauthorized (sesión expirada en el servidor)', async () => {
    mockFetch.mockReturnValue(jsonResponse(401, {}));

    const result = await startCheckout('pro', 'monthly');

    expect(result.reason).toBe('unauthorized');
  });

  it('traduce otros errores HTTP a provider_error', async () => {
    mockFetch.mockReturnValue(jsonResponse(500, { error: 'Stripe caído' }));

    const result = await startCheckout('pro', 'monthly');

    expect(result.reason).toBe('provider_error');
    expect(result.message).toBe('Stripe caído');
  });

  it('devuelve provider_error si la respuesta 200 no trae checkoutUrl', async () => {
    mockFetch.mockReturnValue(jsonResponse(200, {}));

    const result = await startCheckout('pro', 'monthly');

    expect(result.ok).toBe(false);
    expect(result.reason).toBe('provider_error');
    expect(result.message).toBe('El proveedor no devolvió URL de pago.');
  });

  it('devuelve network si fetch rechaza', async () => {
    mockFetch.mockImplementation(() => Promise.reject(new Error('offline')));

    const result = await startCheckout('pro', 'monthly');

    expect(result.ok).toBe(false);
    expect(result.reason).toBe('network');
  });
});
