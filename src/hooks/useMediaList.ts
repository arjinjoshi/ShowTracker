import { useEffect, useState } from "react";
import type { Search } from "../redux/slices/SearchListSlice";

type Fetcher = (key: string) => Promise<Search[]>;

interface Result {
  fetcher: Fetcher;
  key: string;
  items: Search[];
  error: boolean;
}

/**
 * Loads a list from TMDB whenever `fetcher` or `key` changes.
 * Pass `null` as the key to skip loading. Stale responses are ignored.
 */
export const useMediaList = (fetcher: Fetcher, key: string | null) => {
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    if (key === null) return;
    let cancelled = false;
    fetcher(key)
      .then((items) => {
        if (!cancelled) setResult({ fetcher, key, items, error: false });
      })
      .catch((err) => {
        console.error("TMDB request failed:", err);
        if (!cancelled) setResult({ fetcher, key, items: [], error: true });
      });
    return () => {
      cancelled = true;
    };
  }, [fetcher, key]);

  const current = result && result.fetcher === fetcher && result.key === key ? result : null;

  return {
    items: current?.items ?? [],
    error: current?.error ?? false,
    loading: key !== null && current === null,
  };
};
