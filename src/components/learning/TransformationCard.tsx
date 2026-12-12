import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, CheckCircle2, TrendingUp, Sparkles } from 'lucide-react';
import { soundEffects } from '../../utils/soundEffects';

interface TransformationCardProps {
  areaId: string;
  lessonTitle: string;
  businessName?: string;
}

const TRANSFORMATION_DATA: Record<string, {
  before: {
    status: string;
    points: string[];
    metric: string;
    metricLabel: string;
  };
  after: {
    status: string;
    points: string[];
    metric: string;
    metricLabel: string;
  };
}> = {
  finance: {
    before: {
      status: 'Operación a Ciegas',
      points: [
        'Vendes pero no sabes con certeza cuánto dinero queda libre a fin de mes.',
        'Fijación de precios basada en la competencia o intuición.',
        'Sorpresas desagradables al pagar nómina, impuestos o proveedores.'
      ],
      metric: 'Margen Neto ~4%',
      metricLabel: 'Riesgo constante de iliquidez'
    },
    after: {
      status: 'Control y Rentabilidad Predictible',
      points: [
        'Cada producto o servicio tiene costeo exacto con margen protegido.',
        'Flujo de caja proyectado a 30 y 90 días vista.',
        'Fondo de reserva que permite reinvertir sin deudas innecesarias.'
      ],
      metric: 'Margen Neto 18-25%',
      metricLabel: 'Crecimiento autosostenible'
    }
  },
  sales: {
    before: {
      status: 'Ventas por Improvisación',
      points: [
        'Cierras ventas solo cuando el fundador está presente o negocia.',
        'Descuentos frecuentes para convencer al cliente indeciso.',
        'Meses con ingresos altos seguidos de meses con caídas drásticas.'
      ],
      metric: 'Conversión < 10%',
      metricLabel: 'Dependencia del talento individual'
    },
    after: {
      status: 'Embudo de Cierre Sistemático',
      points: [
        'Guión y manejo de objeciones que cualquier vendedor puede ejecutar.',
        'Seguimiento automático estructurado en 5 puntos de contacto.',
        'Pipeline predecible con metas claras semana tras semana.'
      ],
      metric: 'Conversión 28-35%',
      metricLabel: 'Proceso escalable y delegable'
    }
  },
  marketing: {
    before: {
      status: 'Gasto en Publicidad sin Retorno Claro',
      points: [
        'Publicas contenido en redes sin saber si genera clientes reales.',
        'Mensajes genéricos que atraen prospectos que solo buscan lo más barato.',
        'Gasto en pauta publicitaria que se percibe como una fuga de dinero.'
      ],
      metric: 'ROI Incierto',
      metricLabel: 'Leads de baja calidad'
    },
    after: {
      status: 'Máquina de Adquisición de Clientes Ideales',
      points: [
        'Oferta irresistible centrada en el dolor urgente de tu cliente ideal.',
        'Costo por adquisición (CAC) medido y retorno 3x a 5x.',
        'Contenido estratégico que educa y califica antes de la llamada de venta.'
      ],
      metric: 'ROI 4.2x Medible',
      metricLabel: 'Flujo constante de prospectos listos'
    }
  },
  operations: {
    before: {
      status: 'Caos Diario y Apagar Incendios',
      points: [
        'Todo el equipo pregunta al fundador cómo resolver dudas operativas.',
        'Errores recurrentes en la entrega que frustran al cliente.',
        'Jornadas de 12 horas sintiendo que el negocio te atrapa.'
      ],
      metric: '80% Tiempo en Operación',
      metricLabel: 'El fundador es el cuello de botella'
    },
    after: {
      status: 'Procesos Documentados y Autónomos',
      points: [
        'Checklists y manuales paso a paso que el equipo sigue sin supervisión.',
        'Control de calidad estandarizado que reduce devoluciones al mínimo.',
        'El negocio entrega excelencia incluso cuando el dueño toma vacaciones.'
      ],
      metric: '70% Tiempo en Estrategia',
      metricLabel: 'Operación fluida y delegada'
    }
  },
  management: {
    before: {
      status: 'Empresa Dependiente del Dueño',
      points: [
        'Falta de métricas claras y reuniones sin acuerdos ejecutables.',
        'Toma de decisiones basada en urgencias en lugar de prioridades.',
        'El equipo espera órdenes en vez de proponer soluciones.'
      ],
      metric: 'Sin Visión a 1 Año',
      metricLabel: 'Reactividad constante'
    },
    after: {
      status: 'Liderazgo por Indicadores (KPIs)',
      points: [
        'Tablero de control con 5 métricas vitales revisadas semanalmente.',
        'Objetivos trimestrales alineados con todo el equipo.',
        'Cultura de responsabilidad donde cada líder responde por sus números.'
      ],
      metric: '100% Claridad de Metas',
      metricLabel: 'Crecimiento deliberado'
    }
  },
  technology: {
    before: {
      status: 'Archivos Dispersos y Tareas Manuales',
      points: [
        'Información en cuadernos, chats de WhatsApp y múltiples hojas de Excel.',
        'Horas perdidas copiando y pegando datos entre aplicaciones.',
        'Vulnerabilidad a pérdida de información de clientes.'
      ],
      metric: '15h/semana en Tareas Repetitivas',
      metricLabel: 'Fricción operativa'
    },
    after: {
      status: 'Ecosistema Digital Automatizado',
      points: [
        'CRM integrado que registra cada interacción con clientes.',
        'Automatizaciones que envían correos, facturas y alertas al instante.',
        'Datos sincronizados en la nube accesibles desde cualquier lugar.'
      ],
      metric: '< 2h/semana en Tareas Repetitivas',
      metricLabel: 'Velocidad y precisión digital'
    }
  },
  talent: {
    before: {
      status: 'Rotación y Frustración con el Personal',
      points: [
        'Contrataciones apresuradas que terminan en despidos a los pocos meses.',
        'Colaboradores que no entienden con exactitud qué se espera de ellos.',
        'Sensación constante de "nadie hace las cosas tan bien como yo".'
      ],
      metric: 'Alta Rotación (> 40%)',
      metricLabel: 'Costo continuo de entrenamiento'
    },
    after: {
      status: 'Equipo Comprometido y de Alto Rendimiento',
      points: [
        'Perfiles de cargo nítidos con metas de desempeño transparentes.',
        'Proceso de inducción (onboarding) que acelera la productividad en días.',
        'Incentivos alineados al crecimiento y rentabilidad de la empresa.'
      ],
      metric: 'Retención > 85%',
      metricLabel: 'Líderes internos formados'
    }
  },
  customer: {
    before: {
      status: 'Clientes de Una Sola Compra',
      points: [
        'No existe seguimiento post-venta estructurado.',
        'Desconocimiento de por qué algunos clientes no vuelven.',
        'Cero estrategia activa para conseguir referidos o ventas repetidas.'
      ],
      metric: 'Recompra < 12%',
      metricLabel: 'Siempre cazando clientes nuevos'
    },
    after: {
      status: 'Comunidad Fiel y Promotores de Marca',
      points: [
        'Encuestas de satisfacción automáticas con resolución inmediata de quejas.',
        'Programa estructurado de recompensas y ventas cruzadas (upsell).',
        'Clientes encantados que traen nuevos compradores por recomendación.'
      ],
      metric: 'Recompra > 45%',
      metricLabel: 'Valor de vida del cliente (LTV) 3x'
    }
  }
};

export const TransformationCard: React.FC<TransformationCardProps> = ({
  areaId,
  lessonTitle,
  businessName = 'tu empresa'
}) => {
  const [view, setView] = useState<'before' | 'after'>('after');
  const clean = (areaId || 'management').toLowerCase().trim();
  const data = TRANSFORMATION_DATA[clean] || TRANSFORMATION_DATA['management'];

  const handleToggle = (next: 'before' | 'after') => {
    soundEffects.playTap();
    setView(next);
  };

  return (
    <div className="bg-dark-secondary border border-gray-800 rounded-3xl p-6 sm:p-7 relative overflow-hidden shadow-xl mb-6">
      {/* Decorative background glow */}
      <div className={`absolute -top-16 -right-16 w-52 h-52 rounded-full blur-3xl pointer-events-none transition-colors duration-500 ${
        view === 'after' ? 'bg-emerald-500/10' : 'bg-red-500/10'
      }`} />

      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 relative z-10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet mb-1">
            <Sparkles className="w-3.5 h-3.5 text-violet" />
            <span>Transformación Visual del Pilar</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-white">
            El Impacto en {businessName}
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">
            Observa cómo cambia el negocio al dominar este principio de escalamiento.
          </p>
        </div>

        {/* Switch Selector */}
        <div className="inline-flex p-1 bg-dark-bg border border-gray-800 rounded-2xl self-start sm:self-auto">
          <button
            type="button"
            onClick={() => handleToggle('before')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              view === 'before'
                ? 'bg-red-500/20 text-red-300 border border-red-500/40 shadow-sm'
                : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            <span>❌</span>
            <span>Sin el Sistema</span>
          </button>
          <button
            type="button"
            onClick={() => handleToggle('after')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              view === 'after'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            <span>🚀</span>
            <span>Con el Sistema</span>
          </button>
        </div>
      </div>

      {/* Animated Content Stage */}
      <AnimatePresence mode="wait">
        {view === 'before' ? (
          <motion.div
            key="view-before"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.25 }}
            className="space-y-4"
          >
            <div className="p-4 rounded-2xl bg-red-500/5 border border-red-500/20">
              <div className="flex items-center gap-2 text-red-400 font-bold text-sm mb-3">
                <AlertTriangle className="w-4 h-4" />
                <span>Estado Actual Típico: {data.before.status}</span>
              </div>
              <ul className="space-y-2.5">
                {data.before.points.map((p, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300">
                    <span className="text-red-400 font-bold mt-0.5">•</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-dark-bg/80 border border-gray-800">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400">Indicador Clave de Alerta</span>
                <div className="text-lg font-black text-red-400">{data.before.metric}</div>
              </div>
              <span className="text-xs text-gray-400 font-medium">{data.before.metricLabel}</span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="view-after"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.25 }}
            className="space-y-4"
          >
            <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm mb-3">
                <CheckCircle2 className="w-4 h-4" />
                <span>Estado Objetivo: {data.after.status}</span>
              </div>
              <ul className="space-y-2.5">
                {data.after.points.map((p, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-200">
                    <span className="text-emerald-400 font-bold mt-0.5">✓</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-dark-bg/80 border border-gray-800">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400">Resultado Medible Esperado</span>
                <div className="text-lg font-black text-emerald-400">{data.after.metric}</div>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-emerald-300 font-medium">
                <TrendingUp className="w-4 h-4" />
                <span>{data.after.metricLabel}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
