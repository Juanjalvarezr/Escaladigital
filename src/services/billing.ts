import { supabase } from '../supabase';
import type { BillingCycle, PlanId } from '../config/plans';

export interface CheckoutResult {
  ok: boolean;
  checkoutUrl?: string;
  reason?: 'not_configured' | 'unauthorized' | 'invalid_plan' | 'provider_error' | 'network';
  message?: string;
}

/**
 * Inicia una sesión de checkout contra /api/checkout (Vercel serverless).
 * Si el proveedor de pagos no está configurado en el servidor, devuelve
 * reason='not_configured' y la UI puede ofrecer la promo u ocultar el CTA.
 */
export async function startCheckout(planId: PlanId, cycle: BillingCycle): Promise<CheckoutResult> {
  if (planId === 'free') {
    return { ok: false, reason: 'invalid_plan', message: 'El plan gratuito no requiere pago.' };
  }

  const { data: { session } } = await supabase.auth.getSession();
  const token = session?.access_token;
  if (!token) {
    return { ok: false, reason: 'unauthorized', message: 'Debes iniciar sesión para suscribirte.' };
  }

  const appUrl = process.env.REACT_APP_APP_URL || window.location.origin;

  try {
    const res = await fetch('/api/checkout', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        planId,
        billingCycle: cycle,
        successUrl: `${appUrl}/checkout/exito?session_id={CHECKOUT_SESSION_ID}`,
        cancelUrl: `${appUrl}/checkout/cancelado`
      })
    });

    const data = await res.json().catch(() => ({}));

    if (res.status === 503) {
      return { ok: false, reason: 'not_configured', message: data.error || 'Pagos aún no habilitados.' };
    }
    if (res.status === 401) {
      return { ok: false, reason: 'unauthorized', message: 'Sesión expirada. Vuelve a iniciar sesión.' };
    }
    if (!res.ok) {
      return { ok: false, reason: 'provider_error', message: data.error || 'No se pudo iniciar el pago.' };
    }
    if (data.checkoutUrl) {
      window.location.href = data.checkoutUrl;
      return { ok: true, checkoutUrl: data.checkoutUrl };
    }
    return { ok: false, reason: 'provider_error', message: 'El proveedor no devolvió URL de pago.' };
  } catch {
    return { ok: false, reason: 'network', message: 'Error de red al contactar el servicio de pagos.' };
  }
}
