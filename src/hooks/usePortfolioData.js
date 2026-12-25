import { useEffect, useState } from 'react';
import { FALLBACK_PORTFOLIO } from '../data/portfolioData';
import { fetchPortfolio } from '../lib/api';

export default function usePortfolioData() {
  const [portfolio, setPortfolio] = useState(FALLBACK_PORTFOLIO);
  const [source, setSource] = useState('local');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    fetchPortfolio(controller.signal)
      .then((response) => {
        if (response?.data) {
          setPortfolio(response.data);
          setSource(response.meta?.source || 'api');
        }
      })
      .catch((error) => {
        if (error?.name !== 'AbortError') {
          setSource('local');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  return { portfolio, source, loading };
}
