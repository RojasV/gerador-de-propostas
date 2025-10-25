'use client';

import { Proposal } from '@/lib/types';
import * as Dialog from '@radix-ui/react-dialog';
import { Cross2Icon } from '@radix-ui/react-icons';

interface ProposalPreviewDialogProps {
  proposal: Proposal | null;
  open: boolean;
  onClose: () => void;
}

export function ProposalPreviewDialog({
  proposal,
  open,
  onClose,
}: ProposalPreviewDialogProps) {
  if (!proposal) return null;

  return (
    <Dialog.Root open={open} onOpenChange={onClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed left-[50%] top-[50%] z-50 w-[95vw] max-w-6xl h-[90vh] translate-x-[-50%] translate-y-[-50%] bg-white rounded-lg shadow-lg focus:outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95">
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <div>
                <Dialog.Title className="text-lg font-semibold text-gray-900">
                  {proposal.name}
                </Dialog.Title>
                <Dialog.Description className="text-sm text-gray-600 mt-1">
                  Flow ID: {proposal.flow_id}
                </Dialog.Description>
              </div>
              <Dialog.Close asChild>
                <button
                  className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  aria-label="Fechar"
                >
                  <Cross2Icon className="w-5 h-5" />
                </button>
              </Dialog.Close>
            </div>

            {/* Iframe */}
            <div className="flex-1 overflow-hidden">
              <iframe
                src={proposal.url}
                className="w-full h-full border-0"
                title={proposal.name}
                sandbox="allow-same-origin allow-scripts allow-forms"
              />
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
