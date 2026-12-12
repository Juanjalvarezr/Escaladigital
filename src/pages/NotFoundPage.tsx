import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass, Home, ArrowRight } from 'lucide-react';

const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full text-center bg-dark-secondary border border-gray-800 rounded-2xl p-10"
      >
        <div className="text-6xl mb-4">🧭</div>
        <p className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-violet mb-2">
          404
        </p>
        <h1 className="text-xl font-bold text-white mb-3">Esta ruta no existe</h1>
        <p className="text-sm text-gray-400 mb-8">
          La página que buscas no está disponible o el enlace está desactualizado.
          Te llevamos de vuelta al camino correcto.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => navigate('/dashboard')}
            className="px-5 py-2.5 bg-gradient-to-r from-violet to-electric-blue text-white text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" /> Ir a Hoy
          </button>
          <button
            onClick={() => navigate('/mi-ruta')}
            className="px-5 py-2.5 border border-gray-600 text-gray-300 text-sm font-semibold rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center gap-2"
          >
            <Compass className="w-4 h-4" /> Mi Ruta
          </button>
        </div>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 text-xs text-gray-500 hover:text-gray-300 transition-colors inline-flex items-center gap-1"
        >
          ← Volver atrás <ArrowRight className="w-3 h-3 rotate-180" />
        </button>
      </motion.div>
    </div>
  );
};

export default NotFoundPage;
