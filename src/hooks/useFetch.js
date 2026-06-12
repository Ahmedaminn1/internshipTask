import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * Generic data-fetching hook with abort support and optional callbacks.
 *
 * @param {Function} fetcherFn             - Async fn that receives `{ signal }` and returns data.
 * @param {object}   [options]
 * @param {boolean}  [options.enabled=true]     - Set false to skip the automatic initial fetch.
 * @param {*}        [options.initialData=null] - Value used as `data` before the first fetch.
 * @param {Function} [options.onSuccess]        - Called with the result on a successful fetch.
 * @param {Function} [options.onError]          - Called with the error message on failure.
 *
 * @returns {{ data, loading, error, refetch }}
 */



export default function useFetch(fetcherFn, {
  enabled = true,
  initialData = null,
  onSuccess,
  onError,
} = {}) {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState(null);

  // Holds the latest AbortController so rapid refetch calls cancel the previous request
  const abortRef = useRef(null);

  const execute = useCallback(async () => {
    // Cancel any in-flight request before starting a new one
    abortRef.current?.abort();
    abortRef.current = new AbortController();

    setLoading(true);
    setError(null);

    try {
      const result = await fetcherFn({ signal: abortRef.current.signal });
      setData(result);
      onSuccess?.(result);
    } catch (err) {
      if (err.name !== 'AbortError') {
        const message = err.message || 'Something went wrong';
        setError(message);
        onError?.(message);
      }
    } finally {
      setLoading(false);
    }
  }, [fetcherFn, onSuccess, onError]);

  useEffect(() => {
    if (!enabled) return;
    execute();
    return () => abortRef.current?.abort();
  }, [enabled, execute]);

  // refetch is just execute — no wrapper needed
  return { data, loading, error, refetch: execute };
}
