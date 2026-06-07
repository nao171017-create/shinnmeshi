import { useEffect, useState } from 'react';

type UseCsvDataOptions<T> = {
  url: string;
  sampleData: T[];
  parseCsv: (csvText: string) => T[];
  label: string;
};

type UseCsvDataState<T> = {
  data: T[];
  loading: boolean;
  error: string | null;
  usingSample: boolean;
};

export function useCsvData<T>({
  url,
  sampleData,
  parseCsv,
  label,
}: UseCsvDataOptions<T>): UseCsvDataState<T> {
  const [data, setData] = useState<T[]>(sampleData);
  const [loading, setLoading] = useState(Boolean(url));
  const [error, setError] = useState<string | null>(null);
  const [usingSample, setUsingSample] = useState(!url);

  useEffect(() => {
    let cancelled = false;

    async function loadCsvData() {
      if (!url) {
        setData(sampleData);
        setLoading(false);
        setError(null);
        setUsingSample(true);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url, { cache: 'no-store' });
        if (!response.ok) {
          throw new Error(`${response.status} ${response.statusText}`);
        }

        const csvText = await response.text();
        const parsedData = parseCsv(csvText);

        if (!cancelled) {
          setData(parsedData);
          setUsingSample(false);
        }
      } catch {
        if (!cancelled) {
          setData(sampleData);
          setError(`${label}CSVを読み込めなかったため、サンプルデータを表示しています。`);
          setUsingSample(true);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadCsvData();

    return () => {
      cancelled = true;
    };
  }, [label, parseCsv, sampleData, url]);

  return { data, loading, error, usingSample };
}
