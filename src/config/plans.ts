/**
 * Configuración de planes de suscripción — fuente única para el frontend.
 * Los price IDs del proveedor se configuran por variable de entorno
 * (ver docs/CHECKOUT_SETUP.md). Sin proveedor configurado, el checkout
 * muestra "pagos próximamente" y el flujo de promo sigue funcionando.
 */

export type BillingCycle = 'monthly' | 'annual';
export type PlanId = 'free' | 'pro' | 'enterprise';

export interface PlanConfig {
  id: PlanId;
  name: string;
  priceMonthly: number; // USD
  priceAnnual: number;  // USD/mes facturado anual
  seatLimit: number;
  priceIdEnv: {
    monthly?: string;
    annual?: string;
  };
}

export const PLANS: Record<PlanId, PlanConfig> = {
  free: {
    id: 'free',
    name: 'Explorador',
    priceMonthly: 0,
    priceAnnual: 0,
    seatLimit: 1,
    priceIdEnv: {}
  },
  pro: {
    id: 'pro',
    name: 'Pro Escalabilidad',
    priceMonthly: 39,
    priceAnnual: 29,
    seatLimit: 1,
    priceIdEnv: {
      monthly: 'STRIPE_PRICE_PRO_MONTHLY',
      annual: 'STRIPE_PRICE_PRO_ANNUAL'
    }
  },
  enterprise: {
    id: 'enterprise',
    name: 'Empresa & Equipos',
    priceMonthly: 99,
    priceAnnual: 79,
    seatLimit: 10,
    priceIdEnv: {
      monthly: 'STRIPE_PRICE_ENT_MONTHLY',
      annual: 'STRIPE_PRICE_ENT_ANNUAL'
    }
  }
};

export const getPlanPrice = (planId: PlanId, cycle: BillingCycle): number =>
  cycle === 'annual' ? PLANS[planId].priceAnnual : PLANS[planId].priceMonthly;
