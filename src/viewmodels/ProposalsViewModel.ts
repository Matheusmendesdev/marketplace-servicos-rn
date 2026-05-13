import { useCallback, useState, useMemo } from 'react';
import { Proposal, ProposalStatus } from '../types';
import { mockProposals } from '../data/mockData';

export const useProposalsViewModel = () => {
  const [proposals, setProposals] = useState<Proposal[]>(mockProposals);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<ProposalStatus | 'ALL'>('ALL');

  const filteredProposals = useMemo(() => {
    if (selectedFilter === 'ALL') {
      return proposals;
    }
    return proposals.filter(proposal => proposal.status === selectedFilter);
  }, [proposals, selectedFilter]);

  const updateProposalStatus = useCallback(
    async (proposalId: string, newStatus: ProposalStatus) => {
      try {
        setLoading(true);
        setError(null);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));

        setProposals(prev =>
          prev.map(proposal =>
            proposal.id === proposalId
              ? { ...proposal, status: newStatus }
              : proposal
          )
        );
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Erro ao atualizar proposta';
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const acceptProposal = useCallback(
    (proposalId: string) => updateProposalStatus(proposalId, ProposalStatus.ACCEPTED),
    [updateProposalStatus]
  );

  const rejectProposal = useCallback(
    (proposalId: string) => updateProposalStatus(proposalId, ProposalStatus.REJECTED),
    [updateProposalStatus]
  );

  const negotiateProposal = useCallback(
    (proposalId: string) => updateProposalStatus(proposalId, ProposalStatus.NEGOTIATING),
    [updateProposalStatus]
  );

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    proposals: filteredProposals,
    allProposals: proposals,
    loading,
    error,
    selectedFilter,
    setSelectedFilter,
    acceptProposal,
    rejectProposal,
    negotiateProposal,
    updateProposalStatus,
    clearError,
  };
};
