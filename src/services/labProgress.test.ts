import {
  LAB_MODULE_SUFFIX,
  LAB_ITEMS_PER_AREA,
  LAB_ITEM_IDS,
  labModuleId,
  isLabModuleId,
  extractLabProgress
} from './labProgress';

describe('labModuleId / isLabModuleId', () => {
  it('genera ids de módulo virtual por área', () => {
    expect(labModuleId('sales')).toBe('sales-lab');
    expect(labModuleId('finance')).toBe('finance-lab');
  });

  it('reconoce solo filas -lab', () => {
    expect(isLabModuleId('sales-lab')).toBe(true);
    expect(isLabModuleId('sales-1')).toBe(false);
    expect(isLabModuleId('lab')).toBe(false);
    expect(isLabModuleId(null)).toBe(false);
    expect(isLabModuleId(undefined)).toBe(false);
    expect(isLabModuleId(123 as any)).toBe(false);
  });

  it('expone los 2 items por área', () => {
    expect(LAB_ITEMS_PER_AREA).toBe(2);
    expect(LAB_ITEM_IDS).toEqual(['taller', 'simulador']);
    expect(LAB_MODULE_SUFFIX).toBe('-lab');
  });
});

describe('extractLabProgress', () => {
  it('extrae items completados por área desde filas -lab', () => {
    const result = extractLabProgress([
      { module_id: 'finance-lab', lessons_completed: ['taller', 'simulador'], completion_percentage: 100 },
      { module_id: 'sales-lab', lessons_completed: ['taller'], completion_percentage: 50 },
      { module_id: 'sales-1', lessons_completed: ['lesson-1'], completion_percentage: 20 }
    ]);

    expect(result.finance.doneItems).toEqual(['taller', 'simulador']);
    expect(result.finance.completionPercentage).toBe(100);
    expect(result.sales.doneItems).toEqual(['taller']);
    expect(result.sales.completionPercentage).toBe(50);
    // Las filas de curso no generan entrada de laboratorio
    expect(result['sales-1']).toBeUndefined();
  });

  it('tolera lessons_completed no-array y completion_percentage inválido', () => {
    const result = extractLabProgress([
      { module_id: 'marketing-lab', lessons_completed: 'taller', completion_percentage: 'basura' },
      { module_id: 'operations-lab' }
    ]);

    expect(result.marketing.doneItems).toEqual([]);
    expect(result.marketing.completionPercentage).toBe(0);
    expect(result.operations.doneItems).toEqual([]);
    expect(result.operations.completionPercentage).toBe(0);
  });

  it('ignora items que no son string dentro del array', () => {
    const result = extractLabProgress([
      { module_id: 'talent-lab', lessons_completed: ['taller', 42, null, 'simulador'], completion_percentage: 100 }
    ]);
    expect(result.talent.doneItems).toEqual(['taller', 'simulador']);
  });

  it('devuelve objeto vacío sin filas -lab', () => {
    expect(extractLabProgress([])).toEqual({});
    expect(extractLabProgress([{ module_id: 'sales-1' }])).toEqual({});
  });
});
