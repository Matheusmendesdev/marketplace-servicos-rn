import { useState, useCallback } from 'react';

export abstract class BaseViewModel {
  protected setLoading: (loading: boolean) => void;
  protected setError: (error: string | null) => void;

  constructor(
    protected onLoadingChange: (loading: boolean) => void,
    protected onErrorChange: (error: string | null) => void
  ) {
    this.setLoading = onLoadingChange;
    this.setError = onErrorChange;
  }

  protected async handleAsync<T>(
    asyncFn: () => Promise<T>,
    onSuccess?: (result: T) => void
  ): Promise<T | null> {
    try {
      this.setLoading(true);
      this.setError(null);
      const result = await asyncFn();
      onSuccess?.(result);
      return result;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';
      this.setError(errorMessage);
      return null;
    } finally {
      this.setLoading(false);
    }
  }
}

export function useViewModelState<T>(initialState: T) {
  const [state, setState] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return { state, setState, loading, setLoading, error, setError };
}
