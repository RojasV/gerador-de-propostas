'use client';

import { useState, useMemo } from 'react';
import { Proposal } from '@/lib/types';
import { ProposalCard } from './ProposalCard';
import { ProposalPreviewDialog } from './ProposalPreviewDialog';
import { normalizeText } from '@/lib/utils';
import { MagnifyingGlassIcon } from '@radix-ui/react-icons';

interface ProposalListProps {
  proposals: Proposal[];
}

export function ProposalList({ proposals }: ProposalListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [selectedProposal, setSelectedProposal] = useState<Proposal | null>(
    null
  );
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // Filtrar e ordenar propostas
  const filteredAndSortedProposals = useMemo(() => {
    let result = [...proposals];

    // Filtrar por termo de busca
    if (searchTerm) {
      const normalizedSearch = normalizeText(searchTerm);
      result = result.filter((proposal) => {
        const normalizedName = normalizeText(proposal.name);
        const normalizedFlowId = normalizeText(proposal.flow_id);
        return (
          normalizedName.includes(normalizedSearch) ||
          normalizedFlowId.includes(normalizedSearch)
        );
      });
    }

    // Ordenar por nome
    result.sort((a, b) => {
      const comparison = a.name.localeCompare(b.name);
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [proposals, searchTerm, sortOrder]);

  const handlePreview = (proposal: Proposal) => {
    setSelectedProposal(proposal);
    setIsPreviewOpen(true);
  };

  const handleClosePreview = () => {
    setIsPreviewOpen(false);
    setSelectedProposal(null);
  };

  return (
    <div className="space-y-6">
      {/* Barra de busca e ordenação */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Campo de busca */}
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Buscar por nome ou Flow ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>

          {/* Ordenação */}
          <div className="flex gap-2">
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
              className="block w-full sm:w-auto px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            >
              <option value="asc">A → Z</option>
              <option value="desc">Z → A</option>
            </select>
          </div>
        </div>

        {/* Contador de resultados */}
        <div className="mt-3 text-sm text-gray-600">
          {filteredAndSortedProposals.length === proposals.length ? (
            <span>
              {proposals.length}{' '}
              {proposals.length === 1 ? 'proposta' : 'propostas'}
            </span>
          ) : (
            <span>
              {filteredAndSortedProposals.length} de {proposals.length}{' '}
              {proposals.length === 1 ? 'proposta' : 'propostas'}
            </span>
          )}
        </div>
      </div>

      {/* Grid de propostas */}
      {filteredAndSortedProposals.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
          <div className="max-w-md mx-auto">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">
              Nenhuma proposta encontrada
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm
                ? 'Tente ajustar os termos de busca'
                : 'Não há propostas disponíveis no momento'}
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAndSortedProposals.map((proposal) => (
            <ProposalCard
              key={proposal.flow_id}
              proposal={proposal}
              onPreview={handlePreview}
            />
          ))}
        </div>
      )}

      {/* Modal de preview */}
      <ProposalPreviewDialog
        proposal={selectedProposal}
        open={isPreviewOpen}
        onClose={handleClosePreview}
      />
    </div>
  );
}
