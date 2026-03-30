import { useState, useEffect } from 'react';

/**
 * useFetch Hook
 * Implements fetch with AbortController to prevent memory leaks in useEffect cleanup
 */
export const useFetch = (fetchFunction, args = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await fetchFunction(...args, signal);
        setData(result);
      } catch (err) {
        if (err.name !== 'CanceledError' && err.name !== 'AbortError') {
          setError(err.message || 'An error occurred');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => {
      controller.abort(); // Cleanup and abort on unmount
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...args]);

  return { data, loading, error };
};

export default useFetch;
