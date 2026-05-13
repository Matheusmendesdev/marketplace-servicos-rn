import { useCallback, useState } from 'react';
import { Service } from '../types';
import { mockServices } from '../data/mockData';

export const useServicesViewModel = () => {
  const [services, setServices] = useState<Service[]>(mockServices);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleServiceStatus = useCallback(async (serviceId: string) => {
    try {
      setLoading(true);
      setError(null);

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      setServices(prev =>
        prev.map(service =>
          service.id === serviceId
            ? { ...service, isActive: !service.isActive }
            : service
        )
      );
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao atualizar serviço';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteService = useCallback(async (serviceId: string) => {
    try {
      setLoading(true);
      setError(null);

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      setServices(prev => prev.filter(service => service.id !== serviceId));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao deletar serviço';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  const addService = useCallback(async (newService: Omit<Service, 'id' | 'createdAt'>) => {
    try {
      setLoading(true);
      setError(null);

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const service: Service = {
        ...newService,
        id: `service-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };

      setServices(prev => [...prev, service]);
      return service;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao adicionar serviço';
      setError(errorMessage);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    services,
    loading,
    error,
    toggleServiceStatus,
    deleteService,
    addService,
    clearError,
  };
};
