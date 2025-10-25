'use client';

import { Proposal } from '@/lib/types';
import { getHostFromUrl } from '@/lib/utils';
import { ExternalLinkIcon, EyeOpenIcon } from '@radix-ui/react-icons';

interface ProposalCardProps {
  proposal: Proposal;
  onPreview: (proposal: Proposal) => void;
}

export function ProposalCard({ proposal, onPreview }: ProposalCardProps) {
  const host = getHostFromUrl(proposal.url);

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-semibold text-gray-900 flex-1">
            {proposal.name}
          </h3>
        </div>

        <div className="space-y-2 mb-4">
          <p className="text-sm text-gray-600">
            <span className="font-medium">Flow ID:</span>{' '}
            <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">
              {proposal.flow_id}
            </span>
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-medium">URL:</span> {host}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onPreview(proposal)}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            <EyeOpenIcon className="w-4 h-4" />
            Visualizar
          </button>

          <a
            href={proposal.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
          >
            <ExternalLinkIcon className="w-4 h-4" />
            Nova aba
          </a>
        </div>
      </div>
    </div>
  );
}
