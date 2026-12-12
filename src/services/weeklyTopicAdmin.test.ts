/** Verificación Fase D: CRUD local, export/import JSON y A/B determinista. */

import {
  createEmptyTopic,
  exportTopicsJSON,
  importTopicsJSON,
  listCustomTopics,
  readPublishedWeeklyTopics,
  removeCustomTopic,
  saveCustomTopic
} from './weeklyTopicAdmin';
import { getExposureReport, getMessageVariant } from './messageVariant';

beforeEach(() => {
  window.localStorage.clear();
});

describe('weeklyTopicAdmin', () => {
  it('publica un tema y lo expone al repositorio sin rebuild', () => {
    const draft = createEmptyTopic('sales', 9);
    draft.title = 'Tema de prueba';
    draft.exercise.prompt = 'Aplica {empresa} en esta semana';

    saveCustomTopic(draft);

    expect(listCustomTopics()).toHaveLength(1);
    expect(readPublishedWeeklyTopics()).toHaveLength(1);
    expect(readPublishedWeeklyTopics()[0].title).toBe('Tema de prueba');
  });

  it('exporta, importa y elimina temas', () => {
    const draft = createEmptyTopic('finance', 10);
    draft.title = 'Caja real';
    saveCustomTopic(draft);

    const json = exportTopicsJSON();
    removeCustomTopic(draft.id);
    expect(listCustomTopics()).toHaveLength(0);

    const restored = importTopicsJSON(json);
    expect(restored).toHaveLength(1);
    expect(restored[0].title).toBe('Caja real');
  });
});

describe('messageVariant', () => {
  it('asigna una variante estable y registra exposición', () => {
    const first = getMessageVariant('sales');
    const second = getMessageVariant('sales');

    expect(['A', 'B']).toContain(first.variant);
    expect(first.message).toBe(second.message);
    expect(getExposureReport()[`sales:${first.variant}`]).toBeGreaterThanOrEqual(2);
  });
});
