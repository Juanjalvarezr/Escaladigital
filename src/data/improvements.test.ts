/** Verificación de las 4 mejoras: pistas, resultados, fases y presets de nicho. */

import { getCheckpointHint } from '../data/moduleLoader';
import { formatDelta } from '../utils/outcomes';
import { GENERIC_PRESET, resolveSimulatorPreset, SIMULATOR_PRESET_COUNT } from '../data/simulatorPresets';
import { getLessonData } from '../data/moduleLoader';

describe('checkpoint con pista', () => {
  it('devuelve pista por área sin revelar la respuesta', () => {
    for (const area of ['sales', 'finance', 'marketing', 'management', 'operations', 'talent', 'technology', 'customer']) {
      const checkpoint = getLessonData(area, `${area}-1`, 'lesson-1').checkpoint;
      const hint = getCheckpointHint(area, checkpoint);
      expect(hint.length).toBeGreaterThan(30);
      expect(hint).not.toBe(checkpoint.explanation);
      expect(hint.toLowerCase()).not.toContain(checkpoint.options[checkpoint.correct].toLowerCase());
    }
  });
});

describe('resultado antes/después', () => {
  it('calcula deltas numéricos y texto', () => {
    expect(formatDelta('40', '55').label).toBe('+15');
    expect(formatDelta('50', '30').direction).toBe('down');
    expect(formatDelta('40', '40').direction).toBe('flat');
    expect(formatDelta('poco', 'mucho').direction).toBe('text');
  });
});

describe('simuladores por nicho', () => {
  it('resuelve presets para 20 nichos distintos', () => {
    const cases: Array<[string, string]> = [
      ['restaurante', 'food'],
      ['cafetería', 'food'],
      ['gastronomía', 'food'],
      ['tienda de ropa', 'retail'],
      ['e-commerce', 'retail'],
      ['agencia de marketing', 'services'],
      ['consultoría', 'services'],
      ['freelance', 'services'],
      ['SaaS', 'saas'],
      ['app móvil', 'saas'],
      ['clínica dental', 'health'],
      ['consultorio', 'health'],
      ['academia', 'education'],
      ['curso online', 'education'],
      ['constructora', 'construction'],
      ['empresa de logística', 'logistics'],
      ['salón de belleza', 'beauty'],
      ['finca cafetera', 'food'],
      ['agricultura', 'agro'],
      ['seguros', 'finance'],
      ['hotel', 'tourism']
    ];

    cases.forEach(([sector, expected]) => {
      expect(resolveSimulatorPreset(sector).id).toBe(expected);
    });
    expect(resolveSimulatorPreset('industria desconocida')).toBe(GENERIC_PRESET);
    expect(SIMULATOR_PRESET_COUNT).toBeGreaterThanOrEqual(10);
  });
});
