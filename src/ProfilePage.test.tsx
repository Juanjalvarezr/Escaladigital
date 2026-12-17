import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

jest.mock('./components/SupabaseAuthProvider', () => ({
  useAuth: () => ({
    user: { id: 'u1', email: 'ana@test.com', user_metadata: {} },
    loading: false,
    signOut: jest.fn()
  })
}));

jest.mock('./supabase', () => ({
  supabase: {
    from: jest.fn()
  }
}));

jest.mock('./utils/userScopedStorage', () => ({
  readUserProfile: () => ({}),
  writeUserProfile: jest.fn()
}));

jest.mock('./stores/useLearningStore', () => ({
  useLearningStore: () => ({
    xp: 120,
    streakDays: 3,
    businessLevel: { badge: 'Nivel 2' }
  })
}));

import { supabase } from './supabase';
import ProfilePage from './pages/ProfilePage';

const makeChain = (data: any) => {
  const chain: any = {
    select: jest.fn(() => chain),
    eq: jest.fn(() => chain),
    order: jest.fn(() => chain),
    limit: jest.fn(() => Promise.resolve({ data, error: null })),
    single: jest.fn(() => Promise.resolve({ data, error: null })),
    insert: jest.fn(() => chain),
    update: jest.fn(() => chain)
  };
  return chain;
};

describe('ProfilePage', () => {
  beforeEach(() => {
    (supabase.from as jest.Mock).mockImplementation((table: string) => {
      if (table === 'profiles') {
        return makeChain({ id: 'u1', email: 'ana@test.com', full_name: 'Ana Ruiz', company: 'Studio Ana', industry: 'servicios', role: 'Fundador' });
      }
      if (table === 'user_settings') {
        return makeChain({ notifications_enabled: true, email_notifications: true, language: 'es', theme: 'dark', daily_goal_minutes: 30 });
      }
      return makeChain([]);
    });
  });

  test('renderiza las pestañas, la guía de primeros pasos y los ajustes', async () => {
    render(
      <MemoryRouter>
        <ProfilePage />
      </MemoryRouter>
    );

    expect(await screen.findByText('Ana Ruiz')).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/duplicar ventas/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Progreso/i }));
    expect(await screen.findByText('Primeros pasos')).toBeInTheDocument();
    expect(screen.getByText('Haz tu diagnóstico')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Ajustes/i }));
    expect(await screen.findByText('Notificaciones')).toBeInTheDocument();
  });
});