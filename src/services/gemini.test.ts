/** Tests de GeminiService: parsing de respuestas del proxy y fallbacks locales. */

jest.mock('./knowledgeRepository', () => ({
  publishToKnowledgeRepository: jest.fn()
}));

import { GeminiService } from './gemini';

const service = new GeminiService();
const mockFetch = jest.fn();
(global as any).fetch = mockFetch;

const okResponse = (body: any) =>
  Promise.resolve({ ok: true, json: async () => body } as Response);
const failResponse = () =>
  Promise.resolve({ ok: false, status: 500, text: async () => 'err', json: async () => ({}) } as Response);

beforeEach(() => {
  mockFetch.mockReset();
});

describe('generateDynamicQuestions', () => {
  it('devuelve las preguntas parseadas del proxy', async () => {
    mockFetch.mockReturnValue(okResponse({ parsed: ['¿Qué te quita más tiempo?', '¿Cómo consigues clientes?'] }));
    const qs = await service.generateDynamicQuestions({ actividad: 'cafetería', description: '', goals: '' });
    expect(qs).toEqual(['¿Qué te quita más tiempo?', '¿Cómo consigues clientes?']);
  });

  it('extrae preguntas de texto JSON cuando parsed viene vacío', async () => {
    mockFetch.mockReturnValue(okResponse({ text: 'Aquí van: ["Pregunta A", "Pregunta B"]' }));
    const qs = await service.generateDynamicQuestions({ actividad: 'x', description: '', goals: '' });
    expect(qs).toEqual(['Pregunta A', 'Pregunta B']);
  });

  it('cae a preguntas por defecto si el proxy falla', async () => {
    mockFetch.mockReturnValue(failResponse());
    const qs = await service.generateDynamicQuestions({ actividad: 'x', description: '', goals: '' });
    expect(Array.isArray(qs)).toBe(true);
    expect(qs.length).toBe(2);
    expect(qs[0].length).toBeGreaterThan(10);
  });
});

describe('analyzeBusiness', () => {
  const profile = { nombre: 'Ana', companyName: 'Café Andino', actividad: 'Cafetería', goals: 'vender más' };

  it('marca generationSource=ai y rellena topics vacíos del roadmap', async () => {
    mockFetch.mockReturnValue(okResponse({
      parsed: {
        businessType: 'Cafetería',
        mainChallenge: 'pocas ventas',
        scalabilityRoadmap: [
          { phase: 'Fase 1', description: 'Atracción', priority: 'high', moduleId: 'sales' }
        ],
        recommendedModules: ['sales']
      }
    }));
    const result = await service.analyzeBusiness(profile);
    expect(result.generationSource).toBe('ai');
    expect(result.businessType).toBe('Cafetería');
    expect(result.recommendedModules).toEqual(['sales']);
    expect(result.scalabilityRoadmap[0].topics?.length).toBeGreaterThan(0);
  });

  it('cae al diagnóstico fallback si el proxy falla', async () => {
    mockFetch.mockReturnValue(failResponse());
    const result = await service.analyzeBusiness(profile);
    expect(result.generationSource).toBe('fallback');
    expect(result.recommendedModules.length).toBeGreaterThan(0);
    expect(result.scalabilityRoadmap.length).toBeGreaterThanOrEqual(1);
    expect(result.mainChallenge).toBeTruthy();
  });

  it('el fallback siempre incluye management y technology', async () => {
    mockFetch.mockReturnValue(failResponse());
    const result = await service.analyzeBusiness({});
    expect(result.recommendedModules).toContain('management');
    expect(result.recommendedModules).toContain('technology');
  });
});

describe('generateLessonContent', () => {
  it('devuelve el contenido parseado del proxy', async () => {
    const lesson = { title: 'Lección IA', summary: 's', content: 'c', keyPoints: ['k'] };
    mockFetch.mockReturnValue(okResponse({ parsed: lesson }));
    const result = await service.generateLessonContent('sales', 'Cierre', 'Cafetería');
    expect(result.title).toBe('Lección IA');
  });

  it('cae a lección fallback si el proxy falla', async () => {
    mockFetch.mockReturnValue(failResponse());
    const result = await service.generateLessonContent('finance', 'Flujo de caja', 'Cafetería');
    expect(result.title).toContain('Flujo de caja');
    expect(result.keyPoints.length).toBeGreaterThan(0);
    expect(result.howToApply.length).toBeGreaterThan(0);
  });
});

describe('generateQuizQuestions', () => {
  it('devuelve las preguntas parseadas', async () => {
    const quiz = [{ question: 'Q1', options: ['a', 'b', 'c', 'd'], correctAnswer: 0, explanation: 'e' }];
    mockFetch.mockReturnValue(okResponse({ parsed: quiz }));
    const result = await service.generateQuizQuestions('marketing', 'Cafetería', 'basic');
    expect(result).toEqual(quiz);
  });

  it('cae al quiz fallback si el proxy falla', async () => {
    mockFetch.mockReturnValue(failResponse());
    const result = await service.generateQuizQuestions('finance', 'Cafetería', 'basic');
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
    expect(result[0].options.length).toBeGreaterThan(1);
  });
});
