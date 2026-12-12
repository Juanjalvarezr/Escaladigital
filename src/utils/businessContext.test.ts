/** Verificación Fase C: adaptación con/sin datos de empresa y micro-reto diario. */

import {
  applyBusinessContext,
  getAppliedExample,
  getSkipAlternative,
  resolveBusinessContext
} from '../utils/businessContext';
import { getDailyChallenge } from '../services/dailyChallenge';
import { getEmbeddedTopicsSync } from '../services/contentRepository';

describe('businessContext', () => {
  const full = resolveBusinessContext({
    businessName: 'Café Valle',
    sector: 'alimentos',
    mainChallenge: 'aumentar la retención'
  });

  it('reemplaza todos los marcadores', () => {
    expect(applyBusinessContext('{empresa} · {sector} · {reto}', full))
      .toBe('Café Valle · alimentos · aumentar la retención');
    expect(applyBusinessContext('{EMPRESA}', full)).toBe('Café Valle');
  });

  it('genera ejemplos por área sin dejar marcadores', () => {
    for (const area of ['sales', 'finance', 'marketing', 'management', 'operations', 'talent', 'technology', 'customer']) {
      const example = getAppliedExample(area, full);
      expect(example).toContain('Café Valle');
      expect(example).not.toMatch(/\{empresa\}|\{sector\}|\{reto\}/i);
    }
  });

  it('funciona sin datos de empresa', () => {
    const empty = resolveBusinessContext(null);
    expect(empty.hasData).toBe(false);
    expect(getAppliedExample('sales', empty)).toContain('tu negocio');
    expect(getSkipAlternative('finance', empty)).toContain('tu negocio');
  });
});

describe('dailyChallenge', () => {
  it('está atado a un tema semanal y es determinista', () => {
    const first = getDailyChallenge('sales', { businessName: 'Café Valle' });
    const second = getDailyChallenge('sales', { businessName: 'Café Valle' });
    const topics = getEmbeddedTopicsSync();
    const topic = topics.find(item => item.id === first.topicId);

    expect(first.areaId).toBe('sales');
    expect(topic).toBeDefined();
    expect(first.week).toBe(topic?.week);
    expect(first.id).toBe(second.id);
    expect(first.prompt).toBe(second.prompt);
  });

  it('cubre los 8 pilares cuando no se filtra por área', () => {
    const challenge = getDailyChallenge(null);
    const topics = getEmbeddedTopicsSync();
    expect(topics).toHaveLength(8);
    expect(topics.map(t => t.id)).toContain(challenge.topicId);
    expect(challenge.prompt).not.toMatch(/\{empresa\}|\{sector\}|\{reto\}/i);
  });
});
