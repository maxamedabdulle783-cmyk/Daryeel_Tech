import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook oo loo isticmaalo data fetching
 * @param {Function} fetchFunction - Function-ka data soo qaadaya
 * @param {Array} params - Parameters
 * @param {boolean} immediate - Ma isla markiiba run
 */
function useAxios(fetchFunction, params = [], immediate = true) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState(null);

  const execute = useCallback(
    async (...args) => {
      setLoading(true);
      setError(null);

      try {
        const finalParams = args.length > 0 ? args : params;
        const result = await fetchFunction(...finalParams);
        setData(result);
        return result;
      } catch (err) {
        const errorMessage =
          err.response?.data?.message ||
          err.message ||
          'Khalad ayaa dhacay. Fadlan dib u isku day.';
        setError(errorMessage);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [fetchFunction, ...params]
  );

  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, []);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  return {
    data,
    loading,
    error,
    execute,
    reset,
    setData,
  };
}

export default useAxios;