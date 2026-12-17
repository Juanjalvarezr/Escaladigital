import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Sparkles, Zap, Shield, ArrowLeft, Gift, CheckCircle2, ArrowRight, HelpCircle } from 'lucide-react';
import { useAuth } from '../components/SupabaseAuthProvider';
import { useToast } from '../components/ToastNotification';
import { analytics } from '../services/analytics';
import { resolveCompanyId } from '../services/learningEvents';
import { startCheckout } from '../services/billing';
import type { PlanId } from '../config/plans';

const PROMO_STORAGE_KEY = 'escala:promoProActive:v1';

const PricingPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { success, info } = useToast();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [promoCode] = useState('ESCALA2026');
  const [promoActivated, setPromoActivated] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(PROMO_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [loadingTier, setLoadingTier] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    void analytics.trackEvent({
      companyId: resolveCompanyId(user),
      userId: user?.id,
      eventName: 'pricing_view',
      pagePath: typeof window !== 'undefined' ? window.location.pathname : undefined
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(promoCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // El código también se muestra aun sin acceso al portapapeles.
    }
  };

  const activatePromo = (tierName: string) => {
    setLoadingTier(tierName);
    void analytics.trackEvent({
      companyId: resolveCompanyId(user),
      userId: user?.id,
      eventName: 'plan_selected',
      eventProperties: { plan: tierName, billingCycle },
      pagePath: typeof window !== 'undefined' ? window.location.pathname : undefined
    });
    setTimeout(() => {
      setLoadingTier(null);
      try {
        window.localStorage.setItem(PROMO_STORAGE_KEY, 'true');
      } catch {}
      setPromoActivated(true);
      success(
        '¡Promo de Lanzamiento Activada!',
        `Tienes acceso completo sin costo al plan ${tierName} con el código ${promoCode}.`
      );
      if (!user) {
        navigate('/auth?next=/dashboard');
      } else {
        navigate('/dashboard');
      }
    }, 600);
  };

  const handleEnterprise = () => {
    const subject = encodeURIComponent('Plan Empresa & Equipos - Escala Digital');
    const body = encodeURIComponent('Hola, quiero evaluar el plan Empresa & Equipos para mi equipo.');
    window.location.href = `mailto:jujoalri@hotmail.com?subject=${subject}&body=${body}`;
  };

  const handleSubscribe = async (planId: PlanId) => {
    setLoadingTier(planId);
    void analytics.trackEvent({
      companyId: resolveCompanyId(user),
      userId: user?.id,
      eventName: 'checkout_started',
      eventProperties: { plan: planId, billingCycle },
      pagePath: typeof window !== 'undefined' ? window.location.pathname : undefined
    });

    if (!user) {
      setLoadingTier(null);
      navigate(`/auth?next=${encodeURIComponent('/pricing')}`);
      return;
    }

    const result = await startCheckout(planId, billingCycle);
    setLoadingTier(null);

    if (!result.ok && result.reason === 'not_configured') {
      info(
        'Pago en preparación',
        'El cobro con tarjeta estará disponible muy pronto. Mientras tanto puedes activar la promo de lanzamiento gratis.'
      );
    } else if (!result.ok) {
      info('No se pudo iniciar el pago', result.message || 'Inténtalo de nuevo en unos minutos.');
    }
    // Si ok, startCheckout ya redirigió al checkout del proveedor.
  };

  const plans = [
    {
      id: 'free',
      name: 'Explorador',
      tagline: 'Ideal para evaluar la salud de tu negocio sin costo.',
      priceMonthly: 0,
      priceAnnual: 0,
      badge: null,
      highlight: false,
      features: [
        'Diagnóstico empresarial inicial con IA',
        'Acceso al primer taller práctico interactivo',
        'Radar de madurez empresarial básico',
        'Retos diarios de 5 minutos',
        'Acceso en modo visitante o cuenta individual'
      ],
      buttonText: user ? 'Ir a mi ruta gratis' : 'Comenzar gratis',
      buttonVariant: 'secondary'
    },
    {
      id: 'pro',
      name: 'Pro Escalabilidad',
      tagline: 'Para fundadores y líderes que quieren sistematizar y multiplicar ventas.',
      priceMonthly: 39,
      priceAnnual: 29,
      badge: 'Promo Lanzamiento · $0 Hoy',
      highlight: true,
      features: [
        'Acceso total a las 8 Áreas de Crecimiento',
        'Simuladores avanzados (Margen, Objeciones, ROI)',
        'Diagnósticos y hojas de ruta ilimitadas con IA Gemini',
        'Descarga del Informe Ejecutivo en PDF oficial',
        'Plantillas editables Excel (.CSV) en todos los talleres',
        'Soporte prioritario durante el programa de fundadores'
      ],
      buttonText: promoActivated ? '✓ Promo Pro Activa' : 'Activar Promo Gratis ($0)',
      buttonVariant: 'primary'
    },
    {
      id: 'enterprise',
      name: 'Empresa & Equipos',
      tagline: 'Para compañías que buscan alinear y capacitar a sus líderes de área.',
      priceMonthly: 99,
      priceAnnual: 79,
      badge: 'B2B Multi-usuario',
      highlight: false,
      features: [
        'Todo lo incluido en el Plan Pro',
        'Hasta 10 asientos de colaboradores incluidos',
        'Panel administrativo de progreso de colaboradores',
        'Asignación personalizada de módulos por departamento',
        'Academia de Procesos con sincronización de equipo',
        'Acceso anticipado sin tarjeta durante la beta'
      ],
      buttonText: 'Hablar conmigo',
      buttonVariant: 'accent'
    }
  ];

  const faqs = [
    {
      q: '¿Tengo que ingresar tarjeta de crédito para usar la promo?',
      a: 'No. Durante nuestra etapa de lanzamiento para fundadores puedes activar el Plan Pro sin tarjeta y explorar todos los simuladores, talleres y reportes PDF.'
    },
    {
      q: '¿El contenido es genérico o adaptado a mi industria?',
      a: 'Está completamente contextualizado. Nuestra IA Gemini toma el tamaño, nicho y retos de tu negocio para adaptar los ejemplos, simuladores y recomendaciones a tu caso exacto.'
    },
    {
      q: '¿Qué pasa con mi progreso y plantillas si luego decido no continuar?',
      a: 'Todo lo que hayas descargado (informes PDF, plantillas Excel/CSV de flujos y presupuestos) es tuyo para siempre.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white selection:bg-violet selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B0F19]/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-xs sm:text-sm text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Volver
          </button>
          <div className="flex items-center gap-2">
            <span className="text-lg">🚀</span>
            <span className="font-extrabold tracking-tight text-base bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Escala Digital
            </span>
          </div>
          <button
            onClick={() => navigate(user ? '/dashboard' : '/auth')}
            className="text-xs sm:text-sm font-semibold text-violet-300 hover:text-white"
          >
            {user ? 'Ir a mi panel' : 'Iniciar sesión'}
          </button>
        </div>
      </header>

      {/* Hero / Promo */}
      <section className="relative px-4 pt-10 pb-8 sm:pt-14 sm:pb-10 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
            <Gift className="w-3.5 h-3.5" />
            <span>Acceso Anticipado Sin Tarjeta</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
            Activa tu acceso Pro{' '}
            <span className="bg-gradient-to-r from-violet-400 via-purple-300 to-cyan-400 bg-clip-text text-transparent">
              sin costo
            </span>
          </h1>

          <p className="text-gray-300 text-sm sm:text-lg max-w-2xl mx-auto">
            Desbloquea los 8 pilares, simuladores de rentabilidad y exportación en PDF. Promo de lanzamiento para fundadores.
          </p>

          {/* Código + CTA principal */}
          <div className="pt-2 flex flex-col items-center gap-3">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2 w-full max-w-md">
              <div className="flex-1 inline-flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-dark-secondary border border-gray-700">
                <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Código</span>
                <code className="text-sm font-mono font-bold text-cyan-300">{promoCode}</code>
                <button
                  type="button"
                  onClick={copyCode}
                  className="text-xs font-bold text-gray-400 hover:text-white transition-colors"
                >
                  {copied ? '✓ Copiado' : 'Copiar'}
                </button>
              </div>
              <button
                type="button"
                onClick={() => activatePromo('Pro Escalabilidad')}
                disabled={loadingTier === 'Pro Escalabilidad'}
                className="w-full sm:w-auto px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-black text-sm sm:text-base hover:opacity-95 transition-opacity disabled:opacity-60"
              >
                {loadingTier === 'Pro Escalabilidad'
                  ? 'Activando…'
                  : promoActivated
                  ? '✓ Promo Activada'
                  : 'Canjear Promo Gratis'}
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] text-gray-400">
              <span className="inline-flex items-center gap-1"><Shield className="w-3.5 h-3.5 text-emerald-400" /> Sin tarjeta</span>
              <span className="text-gray-700">·</span>
              <span className="inline-flex items-center gap-1"><Zap className="w-3.5 h-3.5 text-amber-400" /> Acceso inmediato</span>
              <span className="text-gray-700">·</span>
              <span className="inline-flex items-center gap-1"><Sparkles className="w-3.5 h-3.5 text-violet-400" /> Sin compromiso</span>
            </div>
          </div>

          {/* Referencia de precio */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <span className={`text-xs font-medium ${billingCycle === 'monthly' ? 'text-white' : 'text-gray-400'}`}>
              Referencia mensual
            </span>
            <button
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
              className="relative w-14 h-8 bg-[#13182B] border border-white/10 rounded-full p-1 transition-colors focus:outline-none"
              aria-label="Cambiar ciclo de facturación"
            >
              <motion.div
                layout
                className="w-6 h-6 bg-gradient-to-r from-violet-500 to-cyan-400 rounded-full shadow-md"
                animate={{ x: billingCycle === 'annual' ? 24 : 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            </button>
            <div className="flex items-center gap-1.5">
              <span className={`text-xs font-medium ${billingCycle === 'annual' ? 'text-white' : 'text-gray-400'}`}>
                Anual
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                100% OFF Promo
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Pricing Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-2 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, index) => {
            const listPrice = billingCycle === 'annual' ? plan.priceAnnual : plan.priceMonthly;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className={`relative rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 ${
                  plan.highlight
                    ? 'bg-gradient-to-b from-[#1B223C] via-[#13182B] to-[#0B0F19] border-2 border-violet-500 shadow-2xl shadow-violet-900/30 md:-translate-y-2'
                    : 'bg-[#13182B]/70 border border-white/10 hover:border-white/20 shadow-xl'
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-cyan-400 text-slate-950 text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow-md flex items-center gap-1 whitespace-nowrap">
                    <Sparkles className="w-3 h-3" />
                    <span>{plan.badge}</span>
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-bold">{plan.name}</h3>
                  <p className="text-gray-400 text-xs mt-1.5 min-h-[34px]">{plan.tagline}</p>

                  {/* Price with promo strikethrough */}
                  <div className="my-5 pb-5 border-b border-white/10">
                    {listPrice > 0 ? (
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-4xl sm:text-5xl font-black text-emerald-400">
                          $0
                        </span>
                        <span className="text-lg text-gray-500 line-through font-bold">
                          ${listPrice}
                        </span>
                        <span className="text-gray-400 text-xs font-medium">
                          USD / mes (Promo)
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl sm:text-5xl font-black text-white">$0</span>
                        <span className="text-gray-400 text-xs font-medium">Gratis para siempre</span>
                      </div>
                    )}
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-8">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      Incluye:
                    </p>
                    {plan.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-200">
                        <div className={`mt-0.5 rounded-full p-0.5 flex-shrink-0 ${plan.highlight ? 'bg-violet-500/20 text-violet-400' : 'bg-white/5 text-emerald-400'}`}>
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={() => {
                      if (plan.id === 'free') navigate('/dashboard');
                      else if (plan.id === 'enterprise') handleEnterprise();
                      else activatePromo(plan.name);
                    }}
                    disabled={loadingTier === plan.name}
                    className={`w-full py-3.5 px-6 rounded-2xl font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-lg ${
                      plan.buttonVariant === 'primary'
                        ? 'bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-violet-600/30 hover:shadow-violet-600/50'
                        : plan.buttonVariant === 'accent'
                        ? 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-cyan-600/30'
                        : 'bg-[#1B223C] hover:bg-[#252542] text-gray-200 border border-white/10'
                    }`}
                  >
                    {loadingTier === plan.name ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        {promoActivated && plan.id === 'pro' ? <CheckCircle2 className="w-4 h-4" /> : null}
                        <span>{plan.buttonText}</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  {plan.id !== 'free' && (
                    <button
                      onClick={() => handleSubscribe(plan.id as PlanId)}
                      disabled={loadingTier === plan.id}
                      className="w-full mt-1 py-2 px-4 text-[11px] font-semibold text-gray-400 hover:text-white border border-dashed border-white/10 hover:border-white/25 rounded-2xl transition-colors"
                    >
                      {loadingTier === plan.id ? 'Conectando…' : 'O pagar con tarjeta'}
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Security / Trust Guarantees */}
        <div className="mt-14 max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div className="p-4 rounded-2xl bg-[#13182B]/60 border border-white/10">
            <Shield className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
            <h4 className="font-bold text-sm text-white">Sin Tarjeta Requerida</h4>
            <p className="text-gray-400 text-xs mt-1">Activa la promo de lanzamiento en 1 clic sin cobros ocultos.</p>
          </div>
          <div className="p-4 rounded-2xl bg-[#13182B]/60 border border-white/10">
            <Zap className="w-6 h-6 text-amber-400 mx-auto mb-2" />
            <h4 className="font-bold text-sm text-white">Acceso Instantáneo</h4>
            <p className="text-gray-400 text-xs mt-1">Desbloqueo inmediato de todos los módulos y simuladores.</p>
          </div>
          <div className="p-4 rounded-2xl bg-[#13182B]/60 border border-white/10">
            <Sparkles className="w-6 h-6 text-violet-400 mx-auto mb-2" />
            <h4 className="font-bold text-sm text-white">Actualizaciones Continuas</h4>
            <p className="text-gray-400 text-xs mt-1">Nuevos talleres y herramientas con IA cada semana.</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-16">
        <div className="text-center mb-6">
          <HelpCircle className="w-8 h-8 text-violet-400 mx-auto mb-2" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Preguntas Frecuentes</h2>
          <p className="text-gray-400 text-xs sm:text-sm mt-1">Todo lo que necesitas saber sobre el acceso promocional.</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div key={index} className="rounded-2xl bg-[#13182B]/70 border border-white/10 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left"
                >
                  <h3 className="font-bold text-sm sm:text-base text-white">{faq.q}</h3>
                  <span className={`flex-shrink-0 w-6 h-6 rounded-full border border-white/15 flex items-center justify-center text-gray-400 transition-transform ${isOpen ? 'rotate-45' : ''}`}>
                    +
                  </span>
                </button>
                {isOpen && (
                  <p className="px-4 sm:p-5 pt-0 -mt-1 text-gray-300 text-xs sm:text-sm leading-relaxed border-t border-white/5 pt-4">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 pb-16">
        <div className="max-w-3xl mx-auto rounded-3xl border border-violet-500/30 bg-gradient-to-r from-violet-600/20 via-indigo-600/20 to-cyan-500/20 p-6 sm:p-8 text-center">
          <h2 className="text-xl sm:text-2xl font-black">¿Listo para empezar?</h2>
          <p className="text-gray-300 text-sm mt-1">Activa la promo y entra a tu ruta personalizada en minutos.</p>
          <button
            onClick={() => activatePromo('Pro Escalabilidad')}
            disabled={loadingTier === 'Pro Escalabilidad'}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-black text-sm px-6 py-3 hover:opacity-95 transition-opacity disabled:opacity-60"
          >
            {loadingTier === 'Pro Escalabilidad' ? 'Activando…' : 'Activar promo gratis'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default PricingPage;