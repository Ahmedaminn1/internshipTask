import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook for fetching data from an asynchronous service.
 * @param {Function} fetcherFn - The function that performs the fetch, receiving { signal }.
 * @returns {object} { data, loading, error, refetch }
 */
export default function useFetch(fetcherFn) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const execute = useCallback(async (signal) => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetcherFn({ signal });
      setData(result);
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message || 'Something went wrong');
      }
    } finally {
      setLoading(false);
    }
  }, [fetcherFn]);

  useEffect(() => {
    const abortController = new AbortController();
    execute(abortController.signal);

    return () => {
      abortController.abort();
    };
  }, [execute]);

  const refetch = useCallback(() => {
    const abortController = new AbortController();
    execute(abortController.signal);
  }, [execute]);

  return { data, loading, error, refetch };
}
