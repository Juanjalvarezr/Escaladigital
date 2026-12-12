export interface User {
  id: string;
  email?: string;
  displayName?: string;
  company?: string;
  industry?: string;
  interests?: string[];
  defaultCompanyId?: string;
  business_description?: string;
  main_challenge?: string;
  createdAt: Date;
  lastLogin: Date;
}

export interface ModuleProgress {
  userId: string;
  moduleId: string;
  status: 'not_started' | 'in_progress' | 'completed';
  completionPercentage: number;
  quizScore?: number;
  lessonsCompleted: string[];
  lastAccessed: Date;
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  content: string;
  summary: string;
  keyPoints: string[];
  order: number;
  duration: number; // in minutes
  created_at?: string;
}

export interface Module {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  order: number;
  lessons: Lesson[];
}

export interface Quiz {
  id: string;
  moduleId: string;
  title: string;
  description?: string;
  questions: QuizQuestion[];
  passingScore: number;
  timeLimit?: number; // in minutes
  attemptsAllowed?: number;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface DiagnosticResult {
  businessType: string;
  mainChallenge: string;
  scalabilityRoadmap: {
    phase: string;
    description: string;
    priority: 'high' | 'medium' | 'low';
  }[];
  recommendedModules: string[];
}

export interface ConversionTrigger {
  type: 'module_completion' | 'quiz_passed' | 'time_spent' | 'score_achievement';
  condition: any;
  action: 'show_vip_button' | 'send_notification' | 'highlight_cta';
  triggered: boolean;
}

export type AreaId =
  | 'management'
  | 'sales'
  | 'marketing'
  | 'operations'
  | 'finance'
  | 'technology'
  | 'talent'
  | 'customer';

export interface BusinessArea {
  id: AreaId;
  name: string;
  icon: string;
  color: string;
  description: string;
}

export interface ModuleDefinition {
  id: string;
  areaId: AreaId;
  name: string;
  description: string;
  objective: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export const BUSINESS_AREAS: BusinessArea[] = [
  { id: 'management', name: 'Gerencia', icon: '👔', color: '#8B5CF6', description: 'Liderazgo y estrategia' },
  { id: 'sales', name: 'Ventas', icon: '💰', color: '#0080FF', description: 'Procesos de venta' },
  { id: 'marketing', name: 'Marketing', icon: '📢', color: '#10B981', description: 'Promoción y publicidad' },
  { id: 'operations', name: 'Operaciones', icon: '⚙️', color: '#F59E0B', description: 'Eficiencia operativa' },
  { id: 'finance', name: 'Finanzas', icon: '📊', color: '#EF4444', description: 'Gestión financiera' },
  { id: 'technology', name: 'Tecnología', icon: '💻', color: '#3B82F6', description: 'Herramientas digitales' },
  { id: 'talent', name: 'Talento', icon: '👥', color: '#8B5CF6', description: 'Gestión humana' },
  { id: 'customer', name: 'Cliente', icon: '🎯', color: '#10B981', description: 'Experiencia cliente' }
];

// Catálogo honesto: solo existen cursos con contenido curricular real
// (ver data/moduleLoader.ts — un curso por pilar). Cuando se generen los
// módulos -2/-3 con contenido, se agregan aquí y isModuleAvailable() los habilita.
export const MODULE_CATALOG: Record<AreaId, ModuleDefinition[]> = {
  management: [
    { id: 'management-1', areaId: 'management', name: 'Liderazgo estratégico', description: 'Cómo alinear decisiones, objetivos y equipo.', objective: 'Mejorar dirección y ejecución', difficulty: 'beginner' },
    { id: 'management-2', areaId: 'management', name: 'Delegación y equipos', description: 'Domina el arte de delegar, liderar y potenciar a tu equipo para dejar de ser el cuello de botella.', objective: 'Reducir tiempo operativo del fundador', difficulty: 'intermediate' },
    { id: 'management-3', areaId: 'management', name: 'Cultura de crecimiento', description: 'Contratar, delegar y mantener la esencia de tu PyME mientras duplicas tu tamaño.', objective: 'Escalar delegando el 80% de lo operativo', difficulty: 'advanced' }
  ],
  sales: [
    { id: 'sales-1', areaId: 'sales', name: 'Prospección', description: 'Identificar y abrir oportunidades reales.', objective: 'Generar más pipeline', difficulty: 'beginner' },
    { id: 'sales-2', areaId: 'sales', name: 'Negociación y cierre', description: 'Cierra ventas con elegancia manejando objeciones con técnicas de negociación consultiva.', objective: 'Aumentar tasa de cierre un 20%', difficulty: 'intermediate' },
    { id: 'sales-3', areaId: 'sales', name: 'Ventas recurrentes', description: 'Transforma compradores ocasionales en clientes leales y crea un sistema de referidos automático.', objective: 'Aumentar LTV un 25%', difficulty: 'advanced' }
  ],
  marketing: [
    { id: 'marketing-1', areaId: 'marketing', name: 'Posicionamiento', description: 'Cómo comunicar valor para diferenciarte.', objective: 'Aumentar visibilidad de marca', difficulty: 'beginner' },
    { id: 'marketing-2', areaId: 'marketing', name: 'Embudo de conversión', description: 'Atrae, convence y cierra ventas con un sistema simple y automatizado.', objective: 'Aumentar conversión prospecto→cliente un 20%', difficulty: 'intermediate' },
    { id: 'marketing-3', areaId: 'marketing', name: 'Marketing con datos', description: 'Deja de adivinar: mide qué campañas funcionan y optimiza cada dólar.', objective: 'Mejorar ROAS un 20%', difficulty: 'advanced' }
  ],
  operations: [
    { id: 'operations-1', areaId: 'operations', name: 'Procesos', description: 'Documentar y optimizar tareas clave.', objective: 'Reducir errores y desperdicio', difficulty: 'beginner' },
    { id: 'operations-2', areaId: 'operations', name: 'Procesos sin caos', description: 'Documentación de procesos y eliminación de cuellos de botella para operar con fluidez.', objective: 'Eliminar cuellos de botella en 30 días', difficulty: 'intermediate' },
    { id: 'operations-3', areaId: 'operations', name: 'Mejora continua', description: 'Ciclo de mejora continua para estandarizar tu negocio sin burocracia.', objective: '+20% capacidad, −30% errores', difficulty: 'advanced' }
  ],
  finance: [
    { id: 'finance-1', areaId: 'finance', name: 'Flujo de caja', description: 'Control del dinero que entra y sale.', objective: 'Mantener liquidez', difficulty: 'beginner' },
    { id: 'finance-2', areaId: 'finance', name: 'Presupuesto real', description: 'Presupuesta sin burocracia, detecta fugas de dinero y optimiza costos operativos.', objective: 'Reducir gastos innecesarios 15%', difficulty: 'intermediate' },
    { id: 'finance-3', areaId: 'finance', name: 'Optimización de costos', description: 'Analiza estados financieros, optimiza márgenes y decide con datos reales.', objective: 'Aumentar margen neto un 10%', difficulty: 'advanced' }
  ],
  technology: [
    { id: 'technology-1', areaId: 'technology', name: 'Herramientas digitales', description: 'Elegir sistemas simples y útiles.', objective: 'Reducir trabajo manual', difficulty: 'beginner' },
    { id: 'technology-2', areaId: 'technology', name: 'Automatización', description: 'Elimina tareas repetitivas y visualiza métricas clave sin programar.', objective: 'Ahorrar 10 h semanales de gestión', difficulty: 'intermediate' },
    { id: 'technology-3', areaId: 'technology', name: 'Seguridad digital', description: 'Protege los activos digitales con respaldos infalibles y gestión de accesos.', objective: 'Cero riesgo de pérdida de datos', difficulty: 'advanced' }
  ],
  talent: [
    { id: 'talent-1', areaId: 'talent', name: 'Contratación', description: 'Seleccionar personas con mejor fit.', objective: 'Fortalecer el equipo', difficulty: 'beginner' },
    { id: 'talent-2', areaId: 'talent', name: 'Selección de talento', description: 'Capta, entrevista y retén el talento que tu PyME necesita para escalar.', objective: 'Reducir rotación un 30%', difficulty: 'intermediate' },
    { id: 'talent-3', areaId: 'talent', name: 'Retención de talento', description: 'Detecta cuándo tu equipo quiere irse y diseña compensación competitiva.', objective: 'Reducir rotación voluntaria un 20%', difficulty: 'advanced' }
  ],
  customer: [
    { id: 'customer-1', areaId: 'customer', name: 'Experiencia', description: 'Cómo generar confianza y trato memorable.', objective: 'Mejorar percepción de marca', difficulty: 'beginner' },
    { id: 'customer-2', areaId: 'customer', name: 'Experiencia del cliente', description: 'Domina el viaje de tu cliente y convierte el servicio en tu ventaja competitiva.', objective: 'Aumentar recompra un 20%', difficulty: 'intermediate' },
    { id: 'customer-3', areaId: 'customer', name: 'Fidelización', description: 'Métrica de recomendación, programas de lealtad rentables y recuperación de clientes.', objective: 'Aumentar recompra, reducir deserción', difficulty: 'advanced' }
  ]
};

export const getAreaById = (areaId?: string): BusinessArea | undefined =>
  BUSINESS_AREAS.find(area => area.id === areaId);

// MODULE_CATALOG es la fuente de verdad: un módulo está disponible si
// existe contenido curricular real registrado para él (ver data/moduleLoader.ts).
const AVAILABLE_MODULE_IDS = new Set(
  Object.values(MODULE_CATALOG).flat().map(m => m.id)
);

export const isModuleAvailable = (moduleId?: string): boolean =>
  typeof moduleId === 'string' && AVAILABLE_MODULE_IDS.has(moduleId);
