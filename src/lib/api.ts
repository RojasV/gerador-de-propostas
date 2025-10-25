import axios, { AxiosError, AxiosInstance } from 'axios';
import { Proposal } from './types';

/**
 * Cliente HTTP configurado com Axios
 */
class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Interceptor para adicionar token de autenticação
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('auth_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Interceptor para tratamento de erros
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          // Token inválido ou expirado
          localStorage.removeItem('auth_token');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  /**
   * GET /proposals - Busca todas as propostas
   */
  async getProposals(): Promise<Proposal[]> {
    try {
      const response = await this.client.get<Proposal[]>('/proposals');
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar propostas:', error);
      throw error;
    }
  }

  /**
   * GET /proposals/:id - Busca uma proposta específica
   */
  async getProposalById(id: string): Promise<Proposal> {
    try {
      const response = await this.client.get<Proposal>(`/proposals/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Erro ao buscar proposta ${id}:`, error);
      throw error;
    }
  }
}

// Exporta instância única do cliente
export const apiClient = new ApiClient();
