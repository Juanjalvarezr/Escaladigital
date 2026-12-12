import {
  buildCertificateId,
  isModuleCompleted,
  resolveStudentName
} from './certificate';

describe('isModuleCompleted', () => {
  it('aprueba por estado completed aunque el porcentaje sea menor', () => {
    expect(isModuleCompleted({ status: 'completed', completion_percentage: 80 })).toBe(true);
  });

  it('aprueba por porcentaje 100 aunque el estado no sea completed', () => {
    expect(isModuleCompleted({ status: 'in_progress', completion_percentage: 100 })).toBe(true);
  });

  it('rechaza progreso incompleto', () => {
    expect(isModuleCompleted({ status: 'in_progress', completion_percentage: 99 })).toBe(false);
    expect(isModuleCompleted({ status: null, completion_percentage: null })).toBe(false);
    expect(isModuleCompleted(null)).toBe(false);
    expect(isModuleCompleted(undefined)).toBe(false);
  });
});

describe('buildCertificateId', () => {
  it('compone MODULEID-USERID8 en mayúsculas', () => {
    expect(buildCertificateId('sales-1', 'abcdef1234567890')).toBe('SALES-1-ABCDEF12');
  });

  it('tolera ids faltantes sin lanzar', () => {
    expect(buildCertificateId(undefined, undefined)).toBe('-');
    expect(buildCertificateId('finance-2', '')).toBe('FINANCE-2-');
  });
});

describe('resolveStudentName', () => {
  it('prioriza full_name del perfil', () => {
    expect(resolveStudentName(
      { full_name: 'Ana Perfil', display_name: 'Ana Display' },
      { full_name: 'Ana Meta' },
      'ana@mail.com'
    )).toBe('Ana Perfil');
  });

  it('cae a display_name, metadata y prefijo del email en ese orden', () => {
    expect(resolveStudentName({ display_name: 'Ana Display' }, { name: 'Ana Meta' }, 'ana@mail.com')).toBe('Ana Display');
    expect(resolveStudentName(null, { name: 'Ana Meta' }, 'ana@mail.com')).toBe('Ana Meta');
    expect(resolveStudentName(null, null, 'ana@mail.com')).toBe('ana');
  });

  it('usa Estudiante cuando no hay ninguna fuente', () => {
    expect(resolveStudentName(null, null, null)).toBe('Estudiante');
    expect(resolveStudentName({}, {}, undefined)).toBe('Estudiante');
  });
});
