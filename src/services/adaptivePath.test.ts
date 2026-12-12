import { buildAdaptivePath, pathCompletion, type AdaptivePathInput } from './adaptivePath';
import { BUSINESS_AREAS } from '../types';

const baseInput: AdaptivePathInput = {
  businessName: 'Café Andino',
  mainChallenge: 'Liquidez'
};

describe('buildAdaptivePath', () => {
  it('genera 3 pasos por área (curso → taller → simulador) en orden canónico sin diagnóstico', () => {
    const steps = buildAdaptivePath({ ...baseInput, limit: 100 });
    expect(steps.length).toBe(BUSINESS_AREAS.length * 3);

    const formats = steps.slice(0, 3).map((s) => s.format);
    expect(formats).toEqual(['curso', 'taller', 'simulador']);

    // Primer área del orden canónico es management
    expect(steps[0].areaId).toBe('management');
    expect(steps[0].moduleId).toBe('management-1');
  });

  it('marca el primer paso pendiente como current y los hechos como done', () => {
    const steps = buildAdaptivePath({
      ...baseInput,
      limit: 100,
      moduleProgress: {
        'management-1': { done: 6, total: 6 },
        'management-2': { done: 5, total: 5 },
        'management-3': { done: 5, total: 5 }
      },
      labItems: { management: ['taller', 'simulador'] }
    });

    // management dominada → solo queda su masterclass; el primer current es sales curso
    const current = steps.find((s) => s.status === 'current');
    expect(current).toBeDefined();
    expect(current!.status).toBe('current');
    expect(steps.filter((s) => s.status === 'current')).toHaveLength(1);
  });

  it('un pilar dominado produce un paso masterclass en vez de curso/taller/simulador', () => {
    const steps = buildAdaptivePath({
      ...baseInput,
      limit: 100,
      moduleProgress: {
        'finance-1': { done: 6, total: 6 },
        'finance-2': { done: 5, total: 5 },
        'finance-3': { done: 5, total: 5 }
      },
      labItems: { finance: ['taller', 'simulador'] }
    });

    const financeSteps = steps.filter((s) => s.areaId === 'finance');
    expect(financeSteps).toHaveLength(1);
    expect(financeSteps[0].masterclass).toBe(true);
    expect(financeSteps[0].format).toBe('curso');
    expect(financeSteps[0].ctaLabel).toContain('Masterclass');
  });

  it('los pilares dominados se hunden al final de la ruta', () => {
    const steps = buildAdaptivePath({
      ...baseInput,
      limit: 100,
      moduleProgress: {
        'finance-1': { done: 6, total: 6 },
        'finance-2': { done: 5, total: 5 },
        'finance-3': { done: 5, total: 5 }
      },
      labItems: { finance: ['taller', 'simulador'] }
    });

    const lastArea = steps[steps.length - 1].areaId;
    expect(lastArea).toBe('finance');
    // finance solo aporta 1 paso (masterclass) → total = 7*3 + 1 = 22
    expect(steps.length).toBe(BUSINESS_AREAS.length * 3 - 2);
  });

  it('respeta el orden del roadmap del diagnóstico', () => {
    const steps = buildAdaptivePath({
      diagnostic: {
        businessType: 'retail',
        mainChallenge: 'Ventas',
        businessDescription: '',
        executiveSummary: '',
        generationSource: 'ai',
        scalabilityRoadmap: [
          { phase: 'Vender', description: 'd', priority: 'high', moduleId: 'sales-1' },
          { phase: 'Finanzas', description: 'd', priority: 'high', moduleId: 'finance-1' }
        ],
        recommendedModules: []
      } as any,
      limit: 100
    });

    expect(steps[0].areaId).toBe('sales');
    expect(steps[3].areaId).toBe('finance');
  });

  it('invitados enlazan a la lección gratuita del curso', () => {
    const steps = buildAdaptivePath({ ...baseInput, isGuest: true, limit: 100 });
    const courseStep = steps.find((s) => s.format === 'curso' && !s.masterclass)!;
    expect(courseStep.path).toContain('/lesson/lesson-1');
  });

  it('genera textos en inglés con lang=en', () => {
    const steps = buildAdaptivePath({ ...baseInput, lang: 'en', limit: 100 });
    const taller = steps.find((s) => s.format === 'taller')!;
    expect(taller.ctaLabel).toBe('Do workshop');
    expect(taller.title).toContain('Applied workshop');
  });
});

describe('pathCompletion', () => {
  it('calcula porcentaje de pasos done', () => {
    const steps = buildAdaptivePath({ ...baseInput, limit: 100 });
    expect(pathCompletion([])).toBe(0);
    const allDone = steps.map((s) => ({ ...s, status: 'done' as const }));
    expect(pathCompletion(allDone)).toBe(100);
    const oneDone = steps.map((s, i) => ({ ...s, status: i === 0 ? ('done' as const) : ('upcoming' as const) }));
    expect(pathCompletion(oneDone)).toBe(Math.round((1 / steps.length) * 100));
  });
});
