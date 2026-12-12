# Setup de Checkout Real — Escala Digital

La infraestructura de pagos ya está construida. Falta solo elegir proveedor,
crear la cuenta y configurar variables de entorno.

## Arquitectura

```
PricingPage ──► billing.ts ──► POST /api/checkout ──► proveedor (Stripe/MP/Wompi)
                                              │
                                              ▼ redirect
                                    /checkout/exito | /checkout/cancelado

Proveedor ──webhook──► POST /api/checkout-webhook ──► actualiza companies.plan_key
```

- `api/checkout.js` — crea la sesión de pago (requiere JWT de Supabase del usuario)
- `api/checkout-webhook.js` — recibe la confirmación y activa el plan en `companies`
- `src/services/billing.ts` — cliente frontend (`startCheckout`)
- `src/config/plans.ts` — catálogo de planes y precios
- `src/pages/CheckoutResultPage.tsx` — páginas de éxito/cancelación

## Paso a paso para activar

### 1. Elegir proveedor

| Proveedor | Ideal para | Notas |
|---|---|---|
| **Stripe** | Internacional, suscripciones nativas | Requiere cuenta Stripe (Colombia: vía Stripe Atlas o entidad soportada) |
| **MercadoPago** | Latam, cobros únicos y suscripciones | La opción más simple de activar en Colombia |
| **Wompi** | Colombia puro (PSE, Nequi, tarjetas) | Requiere cuenta de comercio Wompi |

### 2. Configurar variables en Vercel

```bash
vercel env add CHECKOUT_PROVIDER production   # stripe | mercadopago | wompi
vercel env add APP_URL production             # https://escaladigital-omega.vercel.app
vercel env add SUPABASE_SERVICE_ROLE_KEY production  # Dashboard → Settings → API → service_role
```

**Stripe:**
```
STRIPE_SECRET_KEY=sk_live_...
STRIPE_PRICE_PRO_MONTHLY=price_...
STRIPE_PRICE_PRO_ANNUAL=price_...
STRIPE_PRICE_ENT_MONTHLY=price_...
STRIPE_PRICE_ENT_ANNUAL=price_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

**MercadoPago:**
```
MERCADOPAGO_ACCESS_TOKEN=APP_USR-...
```

**Wompi:**
```
WOMPI_PRIVATE_KEY=prv_prod_...
WOMPI_INTEGRITY_SECRET=...
WOMPI_EVENTS_SECRET=...
WOMPI_PUBLIC_KEY=pub_prod_...
```

### 3. Registrar el webhook en el proveedor

URL a registrar: `https://escaladigital-omega.vercel.app/api/checkout-webhook`

- **Stripe**: Dashboard → Developers → Webhooks → Add endpoint → eventos `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`
- **MercadoPago**: Tus integraciones → Webhooks → URL + evento "Pagos"
- **Wompi**: Dashboard → Desarrolladores → Webhooks → URL + eventos de transacción

### 4. Probar en sandbox

1. Configura las credenciales de **test/sandbox** primero
2. `vercel --prod`
3. En `/pricing` → "Suscribirse con pago directo" → completa el pago de prueba
4. Verifica en Supabase: `companies.plan_key` cambió a `pro`/`enterprise` y `subscription_status = 'active'`

### 5. Precios por defecto (ajustar en PricingPage y api/checkout.js)

| Plan | Mensual | Anual (por mes) |
|---|---|---|
| Pro Escalabilidad | $39 USD | $29 USD |
| Empresa & Equipos | $99 USD | $79 USD |

> ⚠️ Los precios en `api/checkout.js` (Wompi/MercadoPago) y `src/pages/PricingPage.tsx` deben coincidir con los Price IDs de Stripe. Centralizar mejor cuando haya proveedor elegido.

## Notas de seguridad

- `/api/checkout` exige JWT de Supabase válido + rate limit 10 req/min por IP
- `/api/checkout-webhook` verifica la firma del proveedor antes de activar nada
- El service role key **nunca** va al frontend — solo en las funciones serverless
- La promo `ESCALA2026` (localStorage) sigue funcionando en paralelo; cuando el checkout real esté activo conviene revisar si se mantiene
