import type { DiagnosticResult, LessonContent, QuizQuestion } from './gemini';
import { moduleCurriculum } from '../data/moduleCurriculum';

export function buildModuleRoadmapItem(moduleId: string, priority: 'high' | 'medium' | 'low'): DiagnosticResult['scalabilityRoadmap'][number] {
  const meta = moduleCurriculum[moduleId];
  const moduleName = meta?.name || moduleId;

  const topics = (meta?.documents || []).slice(0, 6).map((d, i) => {
    // Create short actionable mini-course topic titles from document titles
    const base = `${moduleName}: ${d.title}`;
    return `${base}`;
  }).slice(0, 5);

  return {
    phase: `Módulo: ${moduleName}`,
    description: meta?.purpose || `Empieza con una acción práctica para mejorar ${moduleName.toLowerCase()} en tu negocio.`,
    priority,
    topics
  };
}


export function buildTopicsForModule(moduleId: string, businessDescription: string): string[] {
  // Use available curriculum to synthesize 3 unique mini-course topics
  const meta = moduleCurriculum[moduleId];
  const moduleName = meta?.name || moduleId;
  const docs = (meta?.documents || []).slice(0, 6);

  const baseTopics = docs.length > 0 ? docs.map(d => `${moduleName}: ${d.title}`) : [
    `${moduleName}: Fundamentos esenciales`,
    `${moduleName}: Aplicación práctica paso a paso`,
    `${moduleName}: Casos de éxito y errores comunes`
  ];

  // Make sure topics are unique and influenced by businessDescription for personalization
  const personalization = (businessDescription || '').split(' ').slice(0, 4).join(' ');
  const topics = baseTopics.slice(0, 5).map((t, i) => `${t}${personalization ? ` — ${personalization}` : ''}`);
  return topics.slice(0, 5);
}

export function buildFallbackDiagnostic(businessDescription: string, mainChallenge: string, businessType: string, businessName: string): DiagnosticResult {
  const text = `${businessDescription} ${mainChallenge} ${businessType}`.toLowerCase();

  const add = (set: Set<string>, id: string) => set.add(id);
  const modules = new Set<string>();

  add(modules, 'management');
  add(modules, 'technology');

  const has = (re: RegExp) => re.test(text);

  if (has(/venta|ventas|clientes|lead|leads|prospect|conversi|cierre/)) {
    add(modules, 'sales');
    add(modules, 'customer');
  }

  if (has(/marketing|redes|facebook|instagram|tiktok|publicidad|anuncio|anuncios|seo|contenido/)) {
    add(modules, 'marketing');
  }

  if (has(/proceso|procesos|operaci|inventario|tiempo|demora|demoras|manual|errores|calidad/)) {
    add(modules, 'operations');
  }

  if (has(/logisti|entrega|env[ií]o|envios|despach|inventario|proveedor|proveedores|bodega|almac[eé]n/)) {
    add(modules, 'logistics');
  }

  if (has(/costo|costos|margen|márgen|flujo de caja|caja|presupuesto|precio|precios|finanz/)) {
    add(modules, 'finance');
  }

  if (has(/equipo|emplead|talento|contrat|rotaci|cultura|capacit/)) {
    add(modules, 'talent');
  }

  const recommendedModules = Array.from(modules);

  const isSalesHeavy = has(/venta|ventas|clientes|lead|leads|prospect|conversi|cierre/);
  const isOpsHeavy = has(/proceso|procesos|operaci|inventario|tiempo|demora|demoras|manual|errores|calidad/);
  const isMarketingHeavy = has(/marketing|redes|seo|contenido|publicidad|anuncio|anuncios/);
  const isFinanceHeavy = has(/costo|costos|margen|márgen|flujo de caja|caja|presupuesto|precio|precios|finanz/);
  const isTalentHeavy = has(/equipo|emplead|talento|contrat|rotaci|cultura|capacit/);
  const isLogisticsHeavy = has(/logisti|entrega|env[ií]o|envios|despach|proveedor|proveedores|bodega|almac[eé]n/);

  const modulePriority = (moduleId: string): 'high' | 'medium' | 'low' => {
    if (moduleId === 'management') return 'high';
    if (moduleId === 'technology') return 'high';
    if (moduleId === 'sales') return isSalesHeavy ? 'high' : 'medium';
    if (moduleId === 'customer') return isSalesHeavy ? 'high' : 'medium';
    if (moduleId === 'marketing') return isMarketingHeavy ? 'high' : 'medium';
    if (moduleId === 'operations') return isOpsHeavy ? 'high' : 'medium';
    if (moduleId === 'finance') return isFinanceHeavy ? 'high' : 'medium';
    if (moduleId === 'talent') return isTalentHeavy ? 'high' : 'low';
    if (moduleId === 'logistics') return isLogisticsHeavy ? 'high' : 'low';
    return 'medium';
  };

  const preferredOrder = [
    'management',
    'sales',
    'marketing',
    'operations',
    'logistics',
    'customer',
    'finance',
    'talent',
    'technology'
  ];

  const orderedModules = preferredOrder.filter((m) => recommendedModules.includes(m));
  const remaining = recommendedModules.filter((m) => !orderedModules.includes(m));
  const finalModules = [...orderedModules, ...remaining];

  // Ensure we provide a richer roadmap: aim for at least 6 modules in the roadmap
  const MIN_MODULES = 6;
  const allPossible = Array.from(new Set([...finalModules, ...preferredOrder]));
  const supplemented: string[] = [...finalModules];
  for (const candidate of allPossible) {
    if (supplemented.length >= MIN_MODULES) break;
    if (!supplemented.includes(candidate)) supplemented.push(candidate);
  }

  const scalabilityRoadmap: DiagnosticResult['scalabilityRoadmap'] = supplemented.map((moduleId) =>
    buildModuleRoadmapItem(moduleId, modulePriority(moduleId))
  );

  return {
    businessType: businessType || 'Negocio en etapa inicial',
    mainChallenge: mainChallenge || 'Crecimiento',
    executiveSummary: `Para ${businessName || 'tu negocio'}${businessType ? `, enfocado en ${businessType}` : ''}, preparé una ruta inicial centrada en ${mainChallenge || 'ordenar el crecimiento'}. La IA no respondió esta vez, así que puedes empezar con este plan local y conservarlo.`,
    generationSource: 'fallback',
    scalabilityRoadmap,
    recommendedModules
  };
}

export function buildEnhancedFallbackLesson(module: string, topic: string, businessContext: string): LessonContent {
  return {
    title: `${topic} - ${module}`,
    summary: `Lección fundamental sobre ${topic.toLowerCase()} para tu negocio.`,
    content: `Contenido básico sobre ${topic.toLowerCase()} aplicado a ${businessContext}.`,
    keyPoints: [`Concepto clave de ${topic}`, `Aplicación práctica`, `Beneficios inmediatos`],
    whatIs: `${topic} es una herramienta esencial para mejorar tu negocio.`,
    whyItMatters: `Aplicar ${topic.toLowerCase()} te ayudará a optimizar procesos y aumentar resultados.`,
    howToApply: [
      'Analiza tu situación actual',
      'Identifica oportunidades de mejora',
      'Aplica los conceptos básicos',
      'Mide los resultados',
      'Ajusta según sea necesario'
    ],
    realWorldExample: {
      company: 'Empresa Local Exitosa',
      situation: `Tenía problemas con ${topic.toLowerCase()}`,
      solution: `Implementó estas técnicas de ${topic.toLowerCase()}`,
      result: 'Mejoró eficiencia en 40% en 2 meses'
    },
    tools: [
      {
        name: 'Herramienta Básica',
        description: 'Herramienta fundamental para empezar',
        why: 'Es simple y efectiva',
        difficulty: 'beginner',
        price: 'free'
      }
    ],
    checklist: [
      {
        item: 'Revisa conceptos básicos',
        priority: 'critical',
        timeframe: '30 minutos'
      },
      {
        item: 'Aplica a tu caso',
        priority: 'important',
        timeframe: '1 hora'
      }
    ],
    commonMistakes: [
      {
        mistake: 'No entender los fundamentos',
        consequence: 'Aplicación incorrecta',
        howToAvoid: 'Estudia los conceptos básicos primero'
      }
    ],
    kpis: [
      {
        metric: 'Eficiencia',
        target: '+20% en 30 días',
        howToMeasure: 'Tiempo vs resultado'
      }
    ],
    nextSteps: ['Practicar con ejercicios', 'Aplicar en negocio real'],
    industryInsights: {
      'retail': {
        specificAdvice: 'Enfócate en inventario y atención al cliente',
        localExamples: ['Tiendas de barrio', 'Supermercados locales']
      }
    }
  };
}

export function buildFallbackQuiz(module: string, difficulty: string): QuizQuestion[] {
  return [
    {
      question: `¿Cuál es el principal beneficio de aplicar ${module} en tu negocio?`,
      options: [
        'Aumentar eficiencia operativa',
        'Reducir costos innecesarios',
        'Mejorar la satisfacción del cliente',
        'Todas las anteriores'
      ],
      correctAnswer: 3,
      explanation: `${module} impacta múltiples áreas del negocio, generando beneficios integrales.`
    }
  ];
}
