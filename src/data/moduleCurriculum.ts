export interface ModuleCurriculumEntry {
  name: string;
  purpose: string;
  documents: Array<{ title: string; description: string; benefit: string }>;
}

export const moduleCurriculum: Record<string, ModuleCurriculumEntry> = {
  management: {
    name: 'Gerencia',
    purpose:
      'Fortalecer liderazgo y dirección estratégica para alinear decisiones con objetivos de largo plazo y guiar al resto de áreas.',
    documents: [
      {
        title: 'Desarrollo de liderazgo',
        description: 'Técnicas para guiar, motivar e inspirar equipos.',
        benefit: 'Eleva el compromiso y desempeño del personal.'
      },
      {
        title: 'Toma de decisiones estratégicas',
        description: 'Métodos y herramientas para tomar decisiones efectivas.',
        benefit: 'Alinea la operación con la visión de negocio.'
      },
      {
        title: 'Gestión del cambio',
        description: 'Cómo liderar procesos de transformación.',
        benefit: 'Reduce resistencia y mejora adaptabilidad.'
      },
      {
        title: 'Comunicación efectiva',
        description: 'Estrategias para comunicarse con claridad y empatía.',
        benefit: 'Mejora el clima laboral y reduce errores.'
      }
    ]
  },
  sales: {
    name: 'Ventas',
    purpose:
      'Mejorar atención y conversión para incrementar ingresos y fidelización, coordinando con Marketing, Logística y Atención al Cliente.',
    documents: [
      {
        title: 'Técnicas de negociación',
        description: 'Herramientas para lograr acuerdos ganadores.',
        benefit: 'Aumenta cierres de ventas sin sacrificar rentabilidad.'
      },
      {
        title: 'Manejo de objeciones',
        description: 'Cómo responder dudas y resistencias del cliente.',
        benefit: 'Mejora la experiencia y tasa de conversión.'
      },
      {
        title: 'Estrategias de cierre de ventas',
        description: 'Activación de urgencia, confianza y decisión.',
        benefit: 'Impulsa ventas rápidas y sostenibles.'
      },
      {
        title: 'Análisis de mercado',
        description: 'Identificación de tendencias y públicos clave.',
        benefit: 'Optimiza el portafolio de productos.'
      }
    ]
  },
  operations: {
    name: 'Operaciones',
    purpose:
      'Aumentar eficiencia interna y calidad de ejecución para una base sólida que habilite Logística, Ventas y Atención al Cliente.',
    documents: [
      {
        title: 'Gestión de procesos',
        description: 'Diseño y documentación de procesos estándar.',
        benefit: 'Facilita la supervisión y reducción de errores.'
      },
      {
        title: 'Mejora continua',
        description: 'Evaluación constante y corrección proactiva.',
        benefit: 'Incrementa la competitividad de la empresa.'
      },
      {
        title: 'Lean Manufacturing / Six Sigma',
        description: 'Reducción de desperdicios y fallas.',
        benefit: 'Mejora la rentabilidad y calidad.'
      }
    ]
  },
  marketing: {
    name: 'Marketing',
    purpose:
      'Potenciar visibilidad y posicionamiento digital generando conexión con el cliente y alimentando a Ventas con datos e insights.',
    documents: [
      {
        title: 'Marketing digital',
        description: 'Fundamentos de redes sociales, pauta y embudos.',
        benefit: 'Genera atracción y conversiones digitales.'
      },
      {
        title: 'Análisis de datos',
        description: 'Lectura de métricas y toma de decisiones.',
        benefit: 'Optimiza campañas y retorno de inversión.'
      },
      {
        title: 'Estrategias de contenido',
        description: 'Ideas creativas con propósito.',
        benefit: 'Aumenta el alcance y conexión emocional.'
      },
      {
        title: 'Branding',
        description: 'Coherencia visual y verbal de la marca.',
        benefit: 'Refuerza la identidad y confianza.'
      }
    ]
  },
  logistics: {
    name: 'Logística',
    purpose:
      'Asegurar disponibilidad, calidad y entrega a tiempo al menor costo posible, sosteniendo promesas de Ventas y Marketing.',
    documents: [
      {
        title: 'Gestión de inventarios',
        description: 'Control de stock, rotación y abastecimiento.',
        benefit: 'Evita pérdidas y mejora la disponibilidad.'
      },
      {
        title: 'Optimización de cadena de suministro',
        description: 'Coordinación eficiente de compras a entrega.',
        benefit: 'Mejora tiempos, costos y servicio.'
      },
      {
        title: 'Transporte eficiente',
        description: 'Planificación de rutas y entregas.',
        benefit: 'Garantiza el cumplimiento y satisfacción del cliente.'
      }
    ]
  },
  customer: {
    name: 'Atención al Cliente',
    purpose:
      'Elevar la experiencia y fortalecer la relación cliente-marca, retroalimentando Marketing y coordinando con Ventas y Logística.',
    documents: [
      {
        title: 'Comunicación asertiva',
        description: 'Uso adecuado del lenguaje verbal y no verbal.',
        benefit: 'Transmite confianza y profesionalismo.'
      },
      {
        title: 'Manejo de conflictos',
        description: 'Solución empática de reclamos.',
        benefit: 'Fideliza clientes insatisfechos.'
      },
      {
        title: 'Fidelización de clientes',
        description: 'Estrategias para retener y premiar clientes.',
        benefit: 'Aumenta recompra y lealtad.'
      },
      {
        title: 'Servicio al cliente excepcional',
        description: 'Excelencia y diferenciación en la atención.',
        benefit: 'Genera promotores de marca.'
      }
    ]
  },
  finance: {
    name: 'Contabilidad / Finanzas',
    purpose:
      'Brindar control financiero, cumplimiento legal y base para decisiones económicas (márgenes, presupuestos, costos y precios).',
    documents: [
      {
        title: 'Normas contables',
        description: 'Registro correcto bajo la ley colombiana.',
        benefit: 'Evita sanciones y errores contables.'
      },
      {
        title: 'Gestión financiera',
        description: 'Análisis de ingresos, egresos y utilidades.',
        benefit: 'Mejora rentabilidad y proyección.'
      },
      {
        title: 'Auditoría',
        description: 'Revisión sistemática de procesos contables.',
        benefit: 'Aumenta el control y transparencia.'
      },
      {
        title: 'Control de costos',
        description: 'Identificación y reducción de gastos.',
        benefit: 'Maximiza la utilidad y eficiencia.'
      }
    ]
  },
  talent: {
    name: 'Recursos Humanos (RRHH)',
    purpose:
      'Gestionar talento humano para productividad, estabilidad y cumplimiento normativo, impulsando bienestar y formación.',
    documents: [
      {
        title: 'Reclutamiento y selección',
        description: 'Captación y evaluación de candidatos.',
        benefit: 'Mejora la calidad del equipo humano.'
      },
      {
        title: 'Gestión del talento',
        description: 'Desarrollo y motivación del personal.',
        benefit: 'Retiene a los mejores colaboradores.'
      },
      {
        title: 'Bienestar laboral',
        description: 'Clima organizacional saludable y positivo.',
        benefit: 'Aumenta la productividad y compromiso.'
      },
      {
        title: 'Legislación laboral',
        description: 'Cumplimiento de normas y derechos laborales.',
        benefit: 'Minimiza riesgos legales y mejora la reputación.'
      }
    ]
  },
  technology: {
    name: 'Tecnología',
    purpose:
      'Seleccionar e implementar herramientas digitales para automatizar, medir y escalar (CRM, analítica, procesos, comunicación).',
    documents: [
      {
        title: 'Herramientas digitales para la gestión',
        description: 'Selecciona herramientas simples (CRM, tableros, automatizaciones) para controlar el negocio.',
        benefit: 'Reduce tareas manuales y mejora seguimiento.'
      },
      {
        title: 'Automatización y datos',
        description: 'Estandariza medición y automatiza reportes/alertas.',
        benefit: 'Acelera decisiones y mejora productividad.'
      },
      {
        title: 'Ciberseguridad básica',
        description: 'Buenas prácticas para cuentas, backups y accesos.',
        benefit: 'Reduce riesgos operativos y pérdidas de información.'
      }
    ]
  }
};
