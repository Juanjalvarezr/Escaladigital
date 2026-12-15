import { useLearningStore } from './useLearningStore';

const daysAgo = (n: number) => {
  const d = new Date(Date.now() - n * 86400000);
  return d.toISOString().split('T')[0];
};

const resetStore = () => {
  useLearningStore.setState({
    xp: 0,
    streakDays: 0,
    lastActiveDate: null,
    lastVisitDate: null,
    freezeDaysAvailable: 1,
    dailyChallengeCompleted: false
  });
};

describe('useLearningStore — racha y streak freeze', () => {
  beforeEach(resetStore);

  it('primera actividad inicia racha en 1', () => {
    useLearningStore.getState().recordActivity();
    expect(useLearningStore.getState().streakDays).toBe(1);
    expect(useLearningStore.getState().lastActiveDate).toBe(daysAgo(0));
  });

  it('día consecutivo incrementa la racha', () => {
    useLearningStore.setState({ lastActiveDate: daysAgo(1), streakDays: 4 });
    useLearningStore.getState().recordActivity();
    expect(useLearningStore.getState().streakDays).toBe(5);
    expect(useLearningStore.getState().freezeDaysAvailable).toBe(1);
  });

  it('un día saltado con freeze disponible conserva la racha y consume el freeze', () => {
    useLearningStore.setState({ lastActiveDate: daysAgo(2), streakDays: 5, freezeDaysAvailable: 1 });
    useLearningStore.getState().recordActivity();
    const s = useLearningStore.getState();
    expect(s.streakDays).toBe(6);
    expect(s.freezeDaysAvailable).toBe(0);
  });

  it('varios días saltados sin freezes suficientes reinician la racha sin consumir freezes', () => {
    useLearningStore.setState({ lastActiveDate: daysAgo(4), streakDays: 5, freezeDaysAvailable: 1 });
    useLearningStore.getState().recordActivity();
    const s = useLearningStore.getState();
    expect(s.streakDays).toBe(1);
    expect(s.freezeDaysAvailable).toBe(1);
  });

  it('varios días saltados con freezes suficientes conserva la racha', () => {
    // Última actividad hace 3 días → 2 días de hueco → necesita 2 freezes
    useLearningStore.setState({ lastActiveDate: daysAgo(3), streakDays: 5, freezeDaysAvailable: 2 });
    useLearningStore.getState().recordActivity();
    const s = useLearningStore.getState();
    expect(s.streakDays).toBe(6);
    expect(s.freezeDaysAvailable).toBe(0);
  });

  it('alcanzar 7 días de racha regala un freeze (cap 2)', () => {
    useLearningStore.setState({ lastActiveDate: daysAgo(1), streakDays: 6, freezeDaysAvailable: 0 });
    useLearningStore.getState().recordActivity();
    const s = useLearningStore.getState();
    expect(s.streakDays).toBe(7);
    expect(s.freezeDaysAvailable).toBe(1);
  });

  it('no supera el cap de 2 freezes', () => {
    useLearningStore.setState({ lastActiveDate: daysAgo(1), streakDays: 13, freezeDaysAvailable: 2 });
    useLearningStore.getState().recordActivity();
    expect(useLearningStore.getState().freezeDaysAvailable).toBe(2);
  });

  it('actividad el mismo día no duplica racha ni XP', () => {
    const xpBefore = useLearningStore.getState().xp;
    useLearningStore.setState({ lastActiveDate: daysAgo(0), streakDays: 3 });
    useLearningStore.getState().recordActivity();
    const s = useLearningStore.getState();
    expect(s.streakDays).toBe(3);
    expect(s.xp).toBe(xpBefore);
  });
});
