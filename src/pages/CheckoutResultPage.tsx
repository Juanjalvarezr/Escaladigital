import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, ArrowRight, Home } from 'lucide-react';
import { analytics } from '../services/analytics';
import { resolveCompanyId } from '../services/learningEvents';
import { useAuth } from '../components/SupabaseAuthProvider';

export const CheckoutSuccessPage: React.FC = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { user } = useAuth();
  const sessionId = params.get('session_id') || '';

  useEffect(() => {
    void analytics.trackEvent({
      companyId: resolveCompanyId(user),
      userId: user?.id,
      eventName: 'checkout_success',
      eventProperties: { sessionId: sessionId.slice(0, 40) },
      pagePath: window.location.pathname
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-dark-bg flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-dark-secondary border border-emerald-500/30 rounded-2xl p-8 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="mx-auto w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mb-6"
        >
          <CheckCircle2 className="w-10 h-10 text-emerald-400" />
        </motion.div>
        <h1 className="text-2xl font-bold text-white mb-3">¡Pago confirmado!</h1>
        <p className="text-gray-400 text-sm mb-2">
          Tu suscripción está siendo activada. El acceso completo puede tardar unos segundos en reflejarse.
        </p>
        <p className="text-gray-500 text-xs mb-8">
          Recibirás un correo de confirmación en los próximos minutos.
        </p>
        <div className="flex flex-col gap-3">
          <button
            onClick={() => navigate('/dashboard')}
            className="w-full px-5 py-3 bg-gradient-to-r from-violet to-electric-blue text-white font-semibold rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
          >
            Ir a mi dashboard <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => navigate('/')}
            className="w-full px-5 py-2.5 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors text-sm flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" /> Inicio
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export const CheckoutCancelPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    void analytics.trackEvent({
      companyId: resolveCompanyId(user),
      userId: user?.id,
      eventName: 'checkout_cancelled',
      pagePath: window.location.pathname
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-dark-bg flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-dark-secondary border border-gray-700 rounded-2xl p-8 text-center"
      >
        <div className="mx-auto w-20 h-20 rounded-full bg-gray-700/50 flex items-center justify-center mb-6">
          <XCircle className="w-10 h-10 text-gray-400" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-3">Pago cancelado</h1>
        <p className="text-gray-400 text-sm mb-8">
          No se realizó ningún cargo. Puedes intentar de nuevo cuando quieras — tu progreso está seguro.
        </p>
        <div className="flex flex-col gap-3">
          <button
            onClick={() => navigate('/pricing')}
            className="w-full px-5 py-3 bg-violet text-white font-semibold rounded-lg hover:bg-violet/90 transition-colors"
          >
            Volver a planes
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="w-full px-5 py-2.5 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors text-sm"
          >
            Ir al dashboard
          </button>
        </div>
      </motion.div>
    </div>
  );
};
