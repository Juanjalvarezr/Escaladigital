import { publishToKnowledgeRepository } from './knowledgeRepository';
import { logger } from '../utils/logger';
import { buildFallbackDiagnostic, buildEnhancedFallbackLesson, buildFallbackQuiz, buildTopicsForModule } from './geminiFallbacks';

// 🔥 SISTEMA MEJORADO DE GENERACIÓN DE CONTENIDO POR IA (CLIENT-SAFE)
// =====================================================
// CARACTERÍSTICAS PRINCIPALES:
// ✅ Generación personalizada según tipo de negocio
// ✅ Contenido adaptado al desafío específico
// ✅ Lecciones secuenciales y progresivas
// ✅ Ejemplos reales del sector
// ✅ Herramientas recomendadas por industria
// ✅ Checklist de implementación práctica

const GEMINI_PROXY = process.env.REACT_APP_GEMINI_PROXY_URL || '/api/gemini';

async function callGeminiProxy(payload: { prompt: string; metadata?: any }) {
  const res = await fetch(GEMINI_PROXY, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-escala-key': process.env.REACT_APP_GEMINI_PROXY_KEY || '',
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Gemini proxy error: ${res.status} ${text}`);
  }

  return res.json();
}

export interface DiagnosticResult {
  businessType: string;
  mainChallenge: string;
  executiveSummary?: string;
  generationSource?: 'ai' | 'fallback';
  scalabilityRoadmap: {
    phase: string;
    description: string;
    priority: 'high' | 'medium' | 'low';
    topics?: string[];
    moduleId?: string;
  }[];
  recommendedModules: string[];
  organizationalAreas?: Record<string, 'defined' | 'not_defined'>;
}

export interface LessonContent {
  title: string;
  content: string;
  summary: string;
  keyPoints: string[];
  // Estructura enriquecida con IA
  whatIs: string;
  whyItMatters: string;
  howToApply: string[];
  realWorldExample: {
    company: string;
    situation: string;
    solution: string;
    result: string;
  };
  tools: Array<{ 
    name: string; 
    description: string; 
    why: string; 
    link?: string;
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    price: 'free' | 'freemium' | 'paid';
  }>;
  checklist: Array<{
    item: string;
    priority: 'critical' | 'important' | 'optional';
    timeframe: string;
  }>;
  commonMistakes: Array<{
    mistake: string;
    consequence: string;
    howToAvoid: string;
  }>;
  kpis: Array<{
    metric: string;
    target: string;
    howToMeasure: string;
  }>;
  nextSteps: string[];
  industryInsights?: {
    [industry: string]: {
      specificAdvice: string;
      localExamples: string[];
    };
  };
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export class GeminiService {

  private withTimeout<T>(promise: Promise<T>, timeoutMs: number, timeoutMessage: string): Promise<T> {
    return Promise.race([
      promise,
      new Promise<T>((_, reject) => {
        const id = window.setTimeout(() => reject(new Error(timeoutMessage)), timeoutMs);
        // In case the promise resolves/rejects earlier, we do nothing here; race handles it.
        // We avoid clearing the timeout because we don't have a handle to the original promise lifecycle.
        void id;
      })
    ]);
  }

  async generateDynamicQuestions(businessData: { actividad: string; description: string; goals: string }): Promise<string[]> {
    const prompt = `
      Eres un mentor de negocios amigable y empático. El usuario es un emprendedor principiante que te describe su empresa de forma muy sencilla:
      Actividad: ${businessData.actividad}
      Descripción: ${businessData.description || 'No provista'}
      Metas: ${businessData.goals || 'No provistas'}
      
      Genera exactamente 2 preguntas muy sencillas, conversacionales y sin usar tecnicismos (no hables de márgenes, KPIs o embudos todavía). 
      El objetivo es que el usuario se sienta comprendido y reflexione sobre qué le está costando más trabajo en su día a día (ej: "qué es lo que más te quita tiempo", "cómo consigues a tus clientes hoy").
      Las preguntas deben ser directas, amigables y específicas a su tipo de negocio.
      
      Devuelve un JSON estricto con un array de strings:
      ["Pregunta 1", "Pregunta 2"]
    `;

    try {
      const resp = await this.withTimeout(callGeminiProxy({ prompt }), 15000, 'Timeout preguntas');
      const { parsed, text } = resp as any;
      if (Array.isArray(parsed) && parsed.length >= 2) return parsed.slice(0, 2);
      const match = (text || '').match(/\[[\s\S]*\]/);
      if (match) return JSON.parse(match[0]).slice(0, 2);
    } catch (e) {
      console.warn('Error fetching dynamic questions', e);
    }
    return [
      '¿Qué es lo que más te está costando trabajo en tu día a día?',
      'De todo lo que haces en tu negocio, ¿qué es lo que más te gustaría aprender a mejorar?'
    ];
  }

  async analyzeBusiness(fullProfile: any): Promise<DiagnosticResult> {
    const prompt = `
      Eres un mentor de negocios ultra-empático. Analiza a este emprendedor que está empezando y necesita una guía sencilla, paso a paso:
      
      Perfil:
      - Nombre: ${fullProfile.nombre || 'No especificado'}
      - Empresa: ${fullProfile.companyName || 'No especificado'}
      - Actividad: ${fullProfile.actividad || 'No especificado'}
      - Etapa del negocio: ${fullProfile.businessStage || 'No especificada'}
      - Industria: ${fullProfile.industry || 'No especificada'}
      - Nicho: ${fullProfile.niche || 'No especificado'}
      - Oferta: ${fullProfile.offer || 'No especificada'}
      - Cliente ideal: ${fullProfile.idealClient || 'No especificado'}
      - Descripción: ${fullProfile.description || 'No especificado'}
      - Metas: ${fullProfile.goals || 'No especificado'}
      - Tiempo semanal disponible: ${fullProfile.timeAvailable || 'No especificado'}
      - Equipo: ${fullProfile.employees || 'No especificado'}
      - Áreas que quiere aprender: ${JSON.stringify(fullProfile.learningArea || [])}
      - Respuestas a tus preguntas previas: ${JSON.stringify(fullProfile.dynamicAnswers || {})}
      
      IMPORTANTE: Usa un lenguaje MUY básico y motivador. Nada de palabras técnicas complicadas. Muestra empatía. 
      Nuestra base de datos ya tiene temas básicos recomendados para los módulos, pero tú debes darle una envoltura ultra-personalizada y humana a su plan.
      
      Genera una respuesta en formato JSON con estas claves exactas:
      - businessType: El tipo de negocio de forma sencilla (ej: "Restaurante Local").
      - mainChallenge: El desafío principal que enfrenta en palabras simples.
      - executiveSummary: Un párrafo corto, muy cálido y motivador (hablándole por su nombre a ${fullProfile.nombre || 'el usuario'}), diciendo que entiendes su situación y que esta ruta lo ayudará paso a paso.
      - scalabilityRoadmap: array de fases con:
         - phase: Nombre de la fase, motivador y sencillo (Ej: "Fase 1: Atrayendo a tus primeros clientes fieles").
         - description: Qué va a aprender o lograr de manera práctica.
         - priority: "high" | "medium" | "low"
         - moduleId: El ID del módulo interno ("management", "sales", "operations", "marketing", "logistics", "customer", "finance", "talent", "technology").
      - recommendedModules: array de IDs de módulos (los mismos "moduleId").
    `;

    try {
      const resp = await this.withTimeout(
        callGeminiProxy({ prompt }),
        35_000,
        'Tiempo de espera agotado al consultar la IA (35s).'
      );

      const { parsed, text } = resp as { parsed?: any; text?: string };

      let parsedResult: DiagnosticResult | null = null;
      if (parsed && typeof parsed === 'object') {
        parsedResult = parsed as DiagnosticResult;
      } else {
        const jsonMatch = (text || '').match(/\{[\s\S]*\}/);
        if (jsonMatch) parsedResult = JSON.parse(jsonMatch[0]) as DiagnosticResult;
      }

      if (parsedResult) {
        parsedResult.scalabilityRoadmap = parsedResult.scalabilityRoadmap.map((it) => ({
          ...it,
          topics: it.topics && it.topics.length > 0 ? it.topics : buildTopicsForModule(it.moduleId || 'management', fullProfile.actividad || '')
        }));
        parsedResult.generationSource = 'ai';
        return parsedResult;
      }

      throw new Error('No se pudo procesar la respuesta de la IA');
    } catch (error) {
      console.error('Error en Gemini API (proxy):', error);
      return buildFallbackDiagnostic(
        [fullProfile.description, fullProfile.actividad, fullProfile.offer, fullProfile.idealClient, fullProfile.industry, fullProfile.niche]
          .filter(Boolean)
          .join(' '),
        fullProfile.goals || '',
        fullProfile.industry || fullProfile.niche || fullProfile.businessType || fullProfile.actividad || '',
        fullProfile.companyName || fullProfile.nombre || ''
      );
    }
  }

  async generateLessonContent(module: string, topic: string, businessContext: string): Promise<LessonContent> {
    // 🔥 PROMPT MEJORADO PARA CONTENIDO ULTRA PERSONALIZADO

    // RAG (Fase B): recuperar conocimiento semántico similar del repositorio.
    // Si pgvector/embeddings no están disponibles, knowledgeContext queda vacío
    // y el prompt es idéntico al anterior.
    let knowledgeContext = '';
    try {
      const { findSimilarByVector } = await import('./embeddings');
      const matches = await findSimilarByVector(
        `${module} ${topic} ${businessContext || ''}`,
        { areaId: module, count: 3, minSimilarity: 0.6 }
      );
      if (matches && matches.length > 0) {
        knowledgeContext = matches
          .map((m) => `- ${m.title}: ${m.summary || m.title}`)
          .join('\n');
      }
    } catch {
      // Búsqueda semántica opcional: nunca bloquea la generación
    }

    const enhancedPrompt = `
      ERES UN EXPERTO EMPRESARIAL DE NIVEL MUNDIAL en ${module} con 15+ años de experiencia transformando negocios como "${businessContext}".
      
      CONTEXTO ESPECÍFICO:
      - Tipo de negocio: ${businessContext}
      - Módulo: ${module}
      - Tema específico: ${topic}
      - Desafío del usuario: Integrar este conocimiento en su operación real
      
      OBJETIVO: Crear contenido que el usuario pueda APLICAR HOY MISMO y genere resultados en 7 días.
      
      GENERA UNA RESPUESTA JSON con esta estructura exacta:
      
      {
        "title": "Título potente y orientado a beneficios (ej: 'Multiplica tus ventas en 30 días con esto')",
        "summary": "Resumen ejecutivo que muestre valor inmediato (2-3 líneas máximas)",
        "keyPoints": [
          "Punto clave 1 - específico y accionable",
          "Punto clave 2 - medible y práctico", 
          "Punto clave 3 - resultado garantizado"
        ],
        "content": "Contenido completo y detallado (500-800 palabras) con estructura clara",
        "whatIs": "Definición ultra simple con analogía de la vida cotidiana (3-4 líneas)",
        "whyItMatters": "Impacto directo en dinero, tiempo o tranquilidad (3-4 líneas)",
        "howToApply": [
          "Paso 1: Acción específica con resultado medible",
          "Paso 2: Herramienta o técnica concreta",
          "Paso 3: Implementación práctica",
          "Paso 4: Medición y ajuste",
          "Paso 5: Escalable y repetible"
        ],
        "realWorldExample": {
          "company": "Empresa real o reconocible del sector ${module}",
          "situation": "Situación problemática específica y medible",
          "solution": "Aplicación exacta de lo enseñado",
          "result": "Resultado concreto con números (ej: '+45% ventas en 2 meses')"
        },
        "tools": [
          {
            "name": "Herramienta específica para ${topic}",
            "description": "Qué hace y para quién es ideal",
            "why": "Por qué es la mejor opción para este negocio",
            "link": "URL real si existe",
            "difficulty": "beginner",
            "price": "free"
          },
          {
            "name": "Herramienta intermedia para ${topic}",
            "description": "Opción más avanzada con más funciones",
            "why": "Ventajas sobre la versión básica",
            "link": "URL real si existe",
            "difficulty": "intermediate", 
            "price": "freemium"
          }
        ],
        "checklist": [
          {
            "item": "Acción crítica para implementar hoy",
            "priority": "critical",
            "timeframe": "Hoy"
          },
          {
            "item": "Seguimiento y medición",
            "priority": "important", 
            "timeframe": "Esta semana"
          },
          {
            "item": "Optimización y escalado",
            "priority": "optional",
            "timeframe": "Próximo mes"
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Error específico y común en ${topic}",
            "consequence": "Pérdida concreta (tiempo, dinero, clientes)",
            "howToAvoid": "Solución preventiva clara y específica"
          }
        ],
        "kpis": [
          {
            "metric": "Métrica clave de éxito para ${topic}",
            "target": "Meta específica y medible",
            "howToMeasure": "Método simple de medición"
          }
        ],
        "nextSteps": [
          "Próximo nivel 1: Tema avanzado relacionado",
          "Próximo nivel 2: Integración con otras áreas"
        ]
      }
      
      ESTILO Y REQUISITOS:
      - LENGUAJE: Directo, motivador, sin rodeos, 100% enfocado en acción y resultados
      - PERSONALIZACIÓN: Adaptado 100% a "${businessContext}" 
      - EJEMPLOS: Usar casos reales de empresas similares
      - NÚMEROS: Incluir métricas concretas siempre que sea posible
      - ACCIONABILIDAD: Cada punto debe ser aplicable inmediatamente
      - LONGITUD: Contenido completo pero conciso (500-800 palabras máximo)
      
      IMPORTANTE: El usuario debe sentir "¡Esto puedo aplicar HOY y me va a beneficiar inmediatamente!"
      ${knowledgeContext ? `
      CONOCIMIENTO DE LA BIBLIOTECA (temas ya generados y validados por la comunidad):
      ${knowledgeContext}
      INSTRUCCIÓN: Usa estos conocimientos como base de experiencia, pero genera una versión NUEVA y 100% personalizada para este negocio. No copies el texto literal.
      ` : ''}
    `;

    try {
      const resp = await this.withTimeout(
        callGeminiProxy({ prompt: enhancedPrompt }),
        25_000,
        '⏰ Generando contenido personalizado... (25s máximo)'
      );

      const { parsed, text } = resp as { parsed?: any; text?: string };

      let finalContent: LessonContent | null = null;
      if (parsed && typeof parsed === 'object') {
        finalContent = parsed as LessonContent;
      } else {
        const jsonMatch = (text || '').match(/\{[\s\S]*\}/);
        if (jsonMatch) finalContent = JSON.parse(jsonMatch[0]) as LessonContent;
      }

      if (finalContent) {
        logger.debug('gemini: contenido generado', module, topic, finalContent?.title);
        void publishToKnowledgeRepository({
          title: finalContent.title || topic,
          niche: businessContext || 'General',
          areaId: module,
          summary: finalContent.summary || '',
          content: finalContent
        });
        return finalContent;
      }

      throw new Error('No se pudo procesar la respuesta de la IA');
    } catch (error) {
      console.error(`❌ Error generando contenido para ${module} - ${topic}:`, error);
      return buildEnhancedFallbackLesson(module, topic, businessContext);
    }
  }


  async generateQuizQuestions(module: string, businessContext: string, difficulty: 'basic' | 'intermediate' | 'advanced'): Promise<QuizQuestion[]> {
    const prompt = `
      Como EXPERTO EN EVALUACIÓN, genera 5 preguntas desafiantes pero justas para el módulo "${module}" con dificultad ${difficulty}.
      
      Contexto del negocio: ${businessContext}
      
      OBJETIVO: Evaluar comprensión real y aplicación práctica, no solo memorización.
      
      Genera una respuesta en formato JSON con un array de objetos, cada uno con:
      - question: pregunta que requiere análisis, no solo recuerdo
      - options: array de 4 opciones plausibles
      - correctAnswer: índice de la respuesta correcta (0-3)
      - explanation: explicación clara que enseñe por qué es correcta y por qué las otras no
      
      ESTILO: Preguntas que simulen situaciones reales del negocio del usuario.
    `;

    try {
      const resp = await this.withTimeout(
        callGeminiProxy({ prompt }),
        20_000,
        'Tiempo de espera agotado al generar el quiz (20s).'
      );

      const { parsed, text } = resp as { parsed?: any; text?: string };

      if (Array.isArray(parsed)) {
        return parsed as QuizQuestion[];
      }

      const jsonMatch = (text || '').match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }

      throw new Error('No se pudo generar las preguntas de evaluación');
    } catch (error) {
      console.error('Error generando quiz:', error);
      return buildFallbackQuiz(module, difficulty);
    }
  }

}

export const geminiService = new GeminiService();
