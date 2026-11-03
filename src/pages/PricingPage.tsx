import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Sparkles, Zap, Shield, ArrowRight, HelpCircle, ArrowLeft } from 'lucide-react';
import { useAuth } from '../components/SupabaseAuthProvider';
import { useToast } from '../components/ToastNotification';

export const PricingPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { success } = useToast();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [loadingTier, setLoadingTier] = useState<string | null>(null);

  const handleSelectPlan = (tierName: string) => {
    setLoadingTier(tierName);
    setTimeout(() => {
      setLoadingTier(null);
      success('Suscripción iniciada', `Has seleccionado el plan ${tierName}. Conectando pasarela segura...`);
      // Simular redirección a checkout o dashboard
      if (!user) {
        navigate('/auth?next=/pricing');
      }
    }, 900);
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
      buttonText: user ? 'Tu plan actual' : 'Comenzar gratis',
      buttonVariant: 'secondary'
    },
    {
      id: 'pro',
      name: 'Pro Escalabilidad',
      tagline: 'Para fundadores y líderes que quieren sistematizar y multiplicar ventas.',
      priceMonthly: 39,
      priceAnnual: 29, // 29/mes facturado anualmente
      badge: 'Más Elegido',
      highlight: true,
      features: [
        'Acceso total a las 8 Áreas de Crecimiento',
        'Simuladores avanzados (Margen, Objeciones, ROI)',
        'Diagnósticos y hojas de ruta ilimitadas con IA Gemini',
        'Descarga del Informe Ejecutivo en PDF oficial',
        'Certificados de acreditación por pilar superado',
        'Soporte prioritario por WhatsApp & Correo'
      ],
      buttonText: 'Comenzar prueba Pro',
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
        'Facturación corporativa y acuerdos de confidencialidad'
      ],
      buttonText: 'Activar Plan Empresa',
      buttonVariant: 'accent'
    }
  ];

  const faqs = [
    {
      q: '¿Puedo cancelar o cambiar de plan en cualquier momento?',
      a: 'Sí, puedes cancelar tu suscripción en cualquier momento con un solo clic desde tu panel de perfil sin penalizaciones ni preguntas.'
    },
    {
      q: '¿Cómo funciona la garantía de satisfacción?',
      a: 'Ofrecemos 14 días de garantía de reembolso total. Si aplicas las estrategias del plan y no ves claridad en tu negocio, te devolvemos el 100%.'
    },
    {
      q: '¿El contenido es genérico o adaptado a mi industria?',
      a: 'Está completamente contextualizado. Nuestra IA Gemini toma el tamaño, nicho y retos de tu negocio para adaptar los ejemplos, simuladores y recomendaciones a tu caso exacto.'
    },
    {
      q: '¿Qué métodos de pago aceptan?',
      a: 'Aceptamos tarjetas de crédito y débito internacionales (Visa, Mastercard, American Express) y transferencias bancarias para planes corporativos.'
    }
  ];

  return (
    <div className="min-h-screen bg-dark-bg text-white selection:bg-violet selection:text-white pb-20">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-gray-800/80 bg-dark-secondary/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Volver
          </button>
          <div className="flex items-center gap-2">
            <span className="text-xl">🚀</span>
            <span className="font-extrabold tracking-tight text-lg bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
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

      {/* Hero Header */}
      <section className="relative px-4 pt-12 pb-8 sm:pt-16 sm:pb-12 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-600/10 border border-violet-500/30 text-violet-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Inversión con retorno comprobado</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
            Planes diseñados para{' '}
            <span className="bg-gradient-to-r from-violet-400 via-purple-300 to-cyan-400 bg-clip-text text-transparent">
              multiplicar la rentabilidad
            </span>{' '}
            de tu empresa
          </h1>

          <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
            Elige el plan que mejor se adapte a la etapa de tu negocio. Desbloquea diagnósticos con IA, simuladores interactivos y un sistema paso a paso.
          </p>

          {/* Billing Switcher */}
          <div className="pt-6 flex items-center justify-center gap-3">
            <span className={`text-sm font-medium ${billingCycle === 'monthly' ? 'text-white' : 'text-gray-400'}`}>
              Facturación mensual
            </span>
            <button
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
              className="relative w-14 h-8 bg-dark-secondary border border-gray-700 rounded-full p-1 transition-colors focus:outline-none"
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
              <span className={`text-sm font-medium ${billingCycle === 'annual' ? 'text-white' : 'text-gray-400'}`}>
                Facturación anual
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                Ahorra 25%
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Pricing Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, index) => {
            const price = billingCycle === 'annual' ? plan.priceAnnual : plan.priceMonthly;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className={`relative rounded-3xl p-7 flex flex-col justify-between transition-all duration-300 ${
                  plan.highlight
                    ? 'bg-gradient-to-b from-dark-secondary via-dark-secondary to-purple-950/40 border-2 border-violet-500 shadow-2xl shadow-violet-900/30 scale-100 md:-translate-y-2'
                    : 'bg-dark-secondary/70 border border-gray-800 hover:border-gray-700 shadow-xl'
                }`}
              >
                {/* Badge */}
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-violet-500 to-cyan-400 text-white text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-md flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    <span>{plan.badge}</span>
                  </div>
                )}

                <div>
                  <h3 className="text-2xl font-bold">{plan.name}</h3>
                  <p className="text-gray-400 text-xs mt-1.5 min-h-[34px]">{plan.tagline}</p>

                  {/* Price */}
                  <div className="my-6 pb-6 border-b border-gray-800">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl sm:text-5xl font-black text-white">
                        ${price}
                      </span>
                      {price > 0 && (
                        <span className="text-gray-400 text-xs font-medium">
                          USD / mes {billingCycle === 'annual' ? '(cobro anual)' : ''}
                        </span>
                      )}
                    </div>
                    {price === 0 && (
                      <span className="text-gray-400 text-xs font-medium">Gratis para siempre</span>
                    )}
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-8">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                      Incluye:
                    </p>
                    {plan.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-200">
                        <div className={`mt-0.5 rounded-full p-0.5 flex-shrink-0 ${plan.highlight ? 'bg-violet-500/20 text-violet-400' : 'bg-gray-800 text-emerald-400'}`}>
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Call To Action Button */}
                <button
                  onClick={() => handleSelectPlan(plan.name)}
                  disabled={loadingTier === plan.name}
                  className={`w-full py-3.5 px-6 rounded-2xl font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-lg ${
                    plan.buttonVariant === 'primary'
                      ? 'bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-violet-600/30 hover:shadow-violet-600/50'
                      : plan.buttonVariant === 'accent'
                      ? 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-cyan-600/30'
                      : 'bg-dark-tertiary hover:bg-gray-800 text-gray-200 border border-gray-700'
                  }`}
                >
                  {loadingTier === plan.name ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>{plan.buttonText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Security / Trust Guarantees */}
        <div className="mt-14 max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div className="p-4 rounded-2xl bg-dark-secondary/40 border border-gray-800/80">
            <Shield className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
            <h4 className="font-bold text-sm text-white">Garantía de 14 Días</h4>
            <p className="text-gray-400 text-xs mt-1">Reembolso sin complicaciones si no estás satisfecho.</p>
          </div>
          <div className="p-4 rounded-2xl bg-dark-secondary/40 border border-gray-800/80">
            <Zap className="w-6 h-6 text-amber-400 mx-auto mb-2" />
            <h4 className="font-bold text-sm text-white">Acceso Instantáneo</h4>
            <p className="text-gray-400 text-xs mt-1">Desbloqueo inmediato de todos los módulos y simuladores.</p>
          </div>
          <div className="p-4 rounded-2xl bg-dark-secondary/40 border border-gray-800/80">
            <Sparkles className="w-6 h-6 text-violet-400 mx-auto mb-2" />
            <h4 className="font-bold text-sm text-white">Actualizaciones Continuas</h4>
            <p className="text-gray-400 text-xs mt-1">Nuevos talleres y herramientas con IA cada semana.</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-6">
        <div className="text-center mb-8">
          <HelpCircle className="w-8 h-8 text-violet-400 mx-auto mb-2" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Preguntas Frecuentes</h2>
          <p className="text-gray-400 text-xs sm:text-sm mt-1">Todo lo que necesitas saber antes de dar el paso.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-dark-secondary/60 border border-gray-800/90 rounded-2xl p-5">
              <h3 className="font-bold text-sm sm:text-base text-white">{faq.q}</h3>
              <p className="text-gray-300 text-xs sm:text-sm mt-2 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default PricingPage;

