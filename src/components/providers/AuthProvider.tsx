'use client';

import { useEffect } from 'react';
import { initAuthStore } from '@/store/auth.store';

interface AuthProviderProps {
  children: React.ReactNode;
}

/**
 * Provider que inicializa o auth store com dados do localStorage
 */
export function AuthProvider({ children }: AuthProviderProps) {
  useEffect(() => {
    // Inicializa o store de autenticação
    initAuthStore();
  }, []);

  return <>{children}</>;
}
