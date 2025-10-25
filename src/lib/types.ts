/**
 * Contrato de Dados - Proposta
 */
export interface Proposal {
  id?: string;        // opcional se vier da API
  flow_id: string;    // ID do fluxo (obrigatório)
  name: string;       // nome do fluxo (obrigatório)
  url: string;        // onde renderiza o HTML (obrigatório)
}

/**
 * Estados de autenticação
 */
export interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  user: User | null;
  login: (email: string, password: string) => void;
  logout: () => void;
}

/**
 * Usuário (mock para MVP)
 */
export interface User {
  id: string;
  email: string;
  name: string;
}

/**
 * Resposta da API
 */
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

/**
 * Estados de requisição
 */
export type RequestStatus = 'idle' | 'loading' | 'success' | 'error';
