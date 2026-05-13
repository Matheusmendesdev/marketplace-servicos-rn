import { useCallback, useState, useMemo } from 'react';
import { WorkHistory, WorkStatus } from '../types';
import { mockWorkHistory } from '../data/mockData';

export const useHistoryViewModel = () => {
  const [workHistory, setWorkHistory] = useState<WorkHistory[]>(mockWorkHistory);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<WorkStatus | 'ALL'>('ALL');

  const filteredHistory = useMemo(() => {
    if (selectedFilter === 'ALL') {
      return workHistory;
    }
    return workHistory.filter(work => work.status === selectedFilter);
  }, [workHistory, selectedFilter]);

  const getAverageRating = useCallback(() => {
    if (workHistory.length === 0) return 0;
    const sum = workHistory.reduce((acc, work) => acc + work.rating, 0);
    return (sum / workHistory.length).toFixed(1);
  }, [workHistory]);

  const getTotalEarnings = useCallback(() => {
    return workHistory
      .filter(work => work.status === WorkStatus.COMPLETED)
      .reduce((acc, work) => acc + work.value, 0);
  }, [workHistory]);

  const updateWorkStatus = useCallback(async (workId: string, newStatus: WorkStatus) => {
    try {
      setLoading(true);
      setError(null);

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      setWorkHistory(prev =>
        prev.map(work =>
          work.id === workId ? { ...work, status: newStatus } : work
        )
      );
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao atualizar histórico';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    workHistory: filteredHistory,
    allWorkHistory: workHistory,
    loading,
    error,
    selectedFilter,
    setSelectedFilter,
    updateWorkStatus,
    getAverageRating,
    getTotalEarnings,
    clearError,
  };
};
