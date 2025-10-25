import { create } from 'zustand';
import { AuthState, User } from '@/lib/types';
import {
  saveToken,
  saveUser,
  clearSession,
  getToken,
  getUser,
  mockLogin,
} from '@/lib/auth';

/**
 * Store global de autenticação usando Zustand
 */
export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  token: null,
  user: null,

  /**
   * Login do usuário
   */
  login: async (email: string, password: string) => {
    try {
      // Chama função de login mock
      const { token, user } = await mockLogin(email, password);

      // Salva no localStorage
      saveToken(token);
      saveUser(user);

      // Atualiza o estado
      set({
        isAuthenticated: true,
        token,
        user,
      });
    } catch (error) {
      console.error('Erro no login:', error);
      throw error;
    }
  },

  /**
   * Logout do usuário
   */
  logout: () => {
    // Limpa o localStorage
    clearSession();

    // Reseta o estado
    set({
      isAuthenticated: false,
      token: null,
      user: null,
    });
  },
}));

/**
 * Inicializa o store com dados do localStorage (se existirem)
 * Deve ser chamado no cliente após montagem
 */
export const initAuthStore = () => {
  const token = getToken();
  const user = getUser();

  if (token && user) {
    useAuthStore.setState({
      isAuthenticated: true,
      token,
      user,
    });
  }
};
