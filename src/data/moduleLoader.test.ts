import {
  getCheckpointHint,
  getCurriculumStats,
  getLessonData,
  getModuleContent,
  getModulePosition
} from './moduleLoader';

describe('getModuleContent', () => {
  it('devuelve el módulo exacto cuando moduleId está registrado', () => {
    const content = getModuleContent('sales', 'finance-2');
    expect(content.moduleId).toBe('finance-2');
  });

  it('cae al módulo por defecto del área', () => {
    expect(getModuleContent('sales').moduleId).toBe('sales-1');
    expect(getModuleContent('FINANCE').moduleId).toBe('finance-1');
  });

  it('infiere el área desde un moduleId no registrado', () => {
    expect(getModuleContent('', 'operations-99').moduleId).toBe('operations-1');
  });

  it('cae a management-1 como último recurso', () => {
    expect(getModuleContent('area-inexistente', 'xxx-99').moduleId).toBe('management-1');
  });
});

describe('getCurriculumStats', () => {
  it('cuenta módulos y lecciones del registry real', () => {
    const stats = getCurriculumStats();
    expect(stats.modules).toBe(24);
    expect(stats.lessons).toBeGreaterThan(0);
  });
});

describe('getModulePosition', () => {
  it('devuelve posición 1-based dentro del área', () => {
    expect(getModulePosition('sales-1', 'sales')).toEqual({ number: 1, total: 3 });
    expect(getModulePosition('sales-3', 'sales')).toEqual({ number: 3, total: 3 });
  });

  it('usa el módulo por defecto si el id no existe', () => {
    expect(getModulePosition('sales-99', 'sales')).toEqual({ number: 1, total: 3 });
  });
});

describe('getLessonData', () => {
  it('resuelve una lección existente con checkpoint válido', () => {
    const data = getLessonData('sales', 'sales-1', 'lesson-1');

    expect(data.title).toBeTruthy();
    expect(data.summary).toBeTruthy();
    expect(data.whatIs).toBeTruthy();
    expect(data.keyPoints.length).toBeGreaterThan(0);
    expect(data.actionItems.length).toBeGreaterThan(0);
    expect(data.checkpoint.options.length).toBeGreaterThan(1);
    expect(data.checkpoint.correct).toBeGreaterThanOrEqual(0);
    expect(data.checkpoint.correct).toBeLessThan(data.checkpoint.options.length);
  });

  it('tolera lessonIds no numéricos cayendo a la primera lección', () => {
    const numeric = getLessonData('sales', 'sales-1', 'lesson-1');
    const weird = getLessonData('sales', 'sales-1', 'abc');

    expect(weird.title).toBe(numeric.title);
  });

  it('usa el checkpoint específico del módulo cuando existe', () => {
    // MODULE_CHECKPOINTS['customer-2'][1] es el checkpoint autogenerado del taller.
    const data = getLessonData('customer', 'customer-2', 'lesson-1');
    expect(data.checkpoint.question).toContain('Customer Journey Map');
  });
});

describe('getCheckpointHint', () => {
  it('devuelve una pista por área sin revelar la respuesta', () => {
    const checkpoint = {
      question: '¿Pregunta?',
      options: ['A', 'B', 'C'],
      correct: 1,
      explanation: 'Porque sí'
    };

    const hint = getCheckpointHint('finance', checkpoint);

    expect(hint.length).toBeGreaterThan(10);
    // La pista usa el texto del pilar finance y no revela la explicación
    expect(hint).toContain('facturas');
    expect(hint).not.toContain('Porque sí');
  });

  it('usa la pista de management para áreas desconocidas', () => {
    const checkpoint = { question: 'Q', options: ['A', 'B'], correct: 0, explanation: 'E' };
    expect(getCheckpointHint('area-rara', checkpoint)).toBe(getCheckpointHint('management', checkpoint));
  });
});
