/** Tests de progressService: conteo de laboratorio, progreso guest y merge remoto+local. */

jest.mock('../supabase', () => ({
  isSupabaseConfigured: true,
  supabase: { from: jest.fn() }
}));

import {
  countLabByArea,
  createEmptyProgress,
  computeGuestProgress,
  computeProgressFromRows
} from './progressService';
import { BUSINESS_AREAS, MODULE_CATALOG } from '../types';
import { LESSONS_PER_MODULE, QUIZZES_PER_MODULE } from '../data/courseConfig';
import { LAB_ITEMS_PER_AREA } from './labProgress';

beforeEach(() => {
  window.localStorage.clear();
});

describe('countLabByArea', () => {
  it('cuenta items por área', () => {
    const map = countLabByArea({
      'taller:finance': '2026-01-01',
      'simulador:finance': '2026-01-02',
      'taller:sales': '2026-01-03'
    });
    expect(map).toEqual({ finance: 2, sales: 1 });
  });

  it('ignora keys sin área y entradas vacías', () => {
    expect(countLabByArea({})).toEqual({});
    expect(countLabByArea({ suelto: 'x' })).toEqual({});
  });
});

describe('createEmptyProgress', () => {
  it('crea una entrada por cada área de negocio', () => {
    const p = createEmptyProgress();
    expect(Object.keys(p).sort()).toEqual(BUSINESS_AREAS.map(a => a.id).sort());
  });

  it('calcula totales según módulos reales del catálogo', () => {
    const p = createEmptyProgress();
    BUSINESS_AREAS.forEach(area => {
      const moduleCount = MODULE_CATALOG[area.id]?.length || 0;
      expect(p[area.id].totalLessons).toBe(moduleCount * LESSONS_PER_MODULE + LAB_ITEMS_PER_AREA);
      expect(p[area.id].totalQuizzes).toBe(moduleCount * QUIZZES_PER_MODULE);
    });
  });
});

describe('computeGuestProgress', () => {
  it('suma los items de laboratorio a las lecciones del área', () => {
    const p = computeGuestProgress({
      'taller:finance': 'x',
      'simulador:finance': 'y',
      'taller:sales': 'z'
    });
    expect(p.finance.completedLessons).toBe(2);
    expect(p.sales.completedLessons).toBe(1);
    expect(p.marketing.completedLessons).toBe(0);
  });
});

describe('computeProgressFromRows', () => {
  it('cuenta lecciones de módulos y filas de laboratorio', () => {
    const p = computeProgressFromRows('user-1', [
      { module_id: 'sales-1', completion_percentage: 40, lessons_completed: ['l1', 'l2', 'l3'] },
      { module_id: 'finance-lab', completion_percentage: 100, lessons_completed: ['taller', 'simulador'] }
    ], {});
    expect(p.sales.completedLessons).toBe(3);
    expect(p.sales.completedQuizzes).toBe(0);
    expect(p.finance.completedLessons).toBe(2); // items del lab cuentan como lecciones
    expect(p.finance.completedQuizzes).toBe(0); // las filas -lab no cuentan quizzes
  });

  it('marca quiz cuando quiz_score >= 70 (no por completion_percentage)', () => {
    const p = computeProgressFromRows('user-1', [
      { module_id: 'marketing-1', completion_percentage: 60, quiz_score: 80, lessons_completed: [] }
    ], {});
    expect(p.marketing.completedQuizzes).toBe(1);
  });

  it('NO marca quiz aunque completion_percentage sea 100 sin quiz_score', () => {
    // Regresión: antes un quiz aprobado inflaba el % del módulo y se contaba
    // como quiz por la heurística >=60. Ahora el quiz se mide solo con quiz_score.
    const p = computeProgressFromRows('user-1', [
      { module_id: 'marketing-1', completion_percentage: 100, quiz_score: 40, lessons_completed: ['l1', 'l2', 'l3', 'l4', 'l5'] }
    ], {});
    expect(p.marketing.completedQuizzes).toBe(0);
  });

  it('combina progreso remoto con items locales no sincronizados', () => {
    // Remoto tiene 1 item de taller en finance-lab; local tiene taller+simulador
    const p = computeProgressFromRows('user-1', [
      { module_id: 'finance-lab', completion_percentage: 50, lessons_completed: ['taller'] }
    ], { 'taller:finance': 'a', 'simulador:finance': 'b' });
    // remoto aporta 1 lesson; local tiene 2, extra = 1
    expect(p.finance.completedLessons).toBe(2);
  });

  it('tolera rows nulas o vacías', () => {
    const p = computeProgressFromRows('user-1', null, {});
    BUSINESS_AREAS.forEach(area => {
      expect(p[area.id].completedLessons).toBe(0);
    });
  });

  it('usa el respaldo localStorage cuando supera al remoto', () => {
    const modId = MODULE_CATALOG.sales?.[0]?.id;
    expect(modId).toBeTruthy();
    window.localStorage.setItem(
      `escala:progress:user-9:${modId}`,
      JSON.stringify({ lessons_completed: ['a', 'b', 'c', 'd'], completion_percentage: 80 })
    );
    const p = computeProgressFromRows('user-9', [
      { module_id: modId, completion_percentage: 20, lessons_completed: ['a'] }
    ], {});
    expect(p.sales.completedLessons).toBe(4); // gana el local (4 > 1)
    expect(p.sales.completedQuizzes).toBe(0); // el % local mide lecciones, no quiz
  });

  it('cuenta el quiz desde el espejo local escala:quiz cuando no hay remoto', () => {
    const modId = MODULE_CATALOG.sales?.[0]?.id;
    window.localStorage.setItem(
      `escala:quiz:user-9:${modId}`,
      JSON.stringify({ score: 85, passed: true, at: '2026-01-01' })
    );
    const p = computeProgressFromRows('user-9', [], {});
    expect(p.sales.completedQuizzes).toBe(1);
  });
});
