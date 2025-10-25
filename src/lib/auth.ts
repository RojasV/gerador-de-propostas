import { User } from './types';

const AUTH_TOKEN_KEY = 'auth_token';
const USER_DATA_KEY = 'user_data';

/**
 * Helpers de autenticação
 */

/**
 * Verifica se o usuário está autenticado
 */
export const isAuthenticated = (): boolean => {
  if (typeof window === 'undefined') return false;
  const token = localStorage.getItem(AUTH_TOKEN_KEY);
  return !!token;
};

/**
 * Salva o token de autenticação
 */
export const saveToken = (token: string): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(AUTH_TOKEN_KEY, token);
};

/**
 * Recupera o token de autenticação
 */
export const getToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(AUTH_TOKEN_KEY);
};

/**
 * Remove o token de autenticação
 */
export const removeToken = (): void => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(AUTH_TOKEN_KEY);
};

/**
 * Salva os dados do usuário
 */
export const saveUser = (user: User): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(USER_DATA_KEY, JSON.stringify(user));
};

/**
 * Recupera os dados do usuário
 */
export const getUser = (): User | null => {
  if (typeof window === 'undefined') return null;
  const userData = localStorage.getItem(USER_DATA_KEY);
  if (!userData) return null;
  try {
    return JSON.parse(userData);
  } catch {
    return null;
  }
};

/**
 * Remove os dados do usuário
 */
export const removeUser = (): void => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(USER_DATA_KEY);
};

/**
 * Limpa toda a sessão
 */
export const clearSession = (): void => {
  removeToken();
  removeUser();
};

/**
 * Mock de login - simula autenticação
 * Em produção, isso faria uma chamada real à API
 */
export const mockLogin = async (
  email: string,
  password: string
): Promise<{ token: string; user: User }> => {
  // Simula delay de rede
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Validação básica
  if (!email || !password) {
    throw new Error('Email e senha são obrigatórios');
  }

  if (password.length < 4) {
    throw new Error('Senha deve ter pelo menos 4 caracteres');
  }

  // Gera token mock
  const token = `mock_token_${Date.now()}`;

  // Gera usuário mock
  const user: User = {
    id: `user_${Date.now()}`,
    email,
    name: email.split('@')[0],
  };

  return { token, user };
};
