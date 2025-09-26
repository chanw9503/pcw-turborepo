import { useState, useCallback } from 'react';

const useLoading = () => {
  const [loading, setLoading] = useState(false);

  const start = useCallback(() => setLoading(true), []);
  const stop = useCallback(() => setLoading(false), []);

  return { loading, start, stop };
};

export default useLoading;
