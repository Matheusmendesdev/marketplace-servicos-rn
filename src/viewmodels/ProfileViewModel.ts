import { useCallback, useState } from 'react';
import { ProfessionalProfile } from '../types';
import { mockProfile } from '../data/mockData';

export const useProfileViewModel = () => {
  const [profile, setProfile] = useState<ProfessionalProfile>(mockProfile);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateProfile = useCallback(
    async (updates: Partial<ProfessionalProfile>) => {
      try {
        setLoading(true);
        setError(null);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));

        setProfile(prev => ({ ...prev, ...updates }));
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Erro ao atualizar perfil';
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const updateBio = useCallback(
    (bio: string) => updateProfile({ bio }),
    [updateProfile]
  );

  const updatePhone = useCallback(
    (phone: string) => updateProfile({ phone }),
    [updateProfile]
  );

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    profile,
    loading,
    error,
    updateProfile,
    updateBio,
    updatePhone,
    clearError,
  };
};
