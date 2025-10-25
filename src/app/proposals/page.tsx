'use client';

import { useEffect, useState } from 'react';
import { RouteGuard } from '@/lib/guards';
import { AppHeader } from '@/components/shell/AppHeader';
import { ProposalList } from '@/components/proposals/ProposalList';
import { apiClient } from '@/lib/api';
import { Proposal, RequestStatus } from '@/lib/types';

export default function ProposalsPage() {
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [status, setStatus] = useState<RequestStatus>('idle');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProposals();
  }, []);

  const loadProposals = async () => {
    setStatus('loading');
    setError(null);

    try {
      const data = await apiClient.getProposals();
      setProposals(data);
      setStatus('success');
    } catch (err) {
      console.error('Erro ao carregar propostas:', err);
      setError('Erro ao carregar propostas. Tente novamente mais tarde.');
      setStatus('error');
    }
  };

  return (
    <RouteGuard>
      <div className="min-h-screen bg-gray-50">
        <AppHeader />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Loading State */}
          {status === 'loading' && (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                <p className="mt-4 text-gray-600">Carregando propostas...</p>
              </div>
            </div>
          )}

          {/* Error State */}
          {status === 'error' && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <svg
                    className="h-6 w-6 text-red-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div className="ml-3 flex-1">
                  <h3 className="text-sm font-medium text-red-800">
                    Erro ao carregar propostas
                  </h3>
                  <p className="mt-2 text-sm text-red-700">{error}</p>
                  <button
                    onClick={loadProposals}
                    className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                  >
                    Tentar novamente
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Success State */}
          {status === 'success' && <ProposalList proposals={proposals} />}
        </main>
      </div>
    </RouteGuard>
  );
}
