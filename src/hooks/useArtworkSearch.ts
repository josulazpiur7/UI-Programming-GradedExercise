import { useCallback, useEffect, useRef, useState } from "react";
import { Artwork, searchArtworks } from "../api/museum";

export const PAGE_SIZE = 20;

export function useArtworkSearch() {
  const [items, setItems] = useState<Artwork[]>([]);
  const [total, setTotal] = useState(0);
  const [activeQuery, setActiveQuery] = useState("");

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadMoreError, setLoadMoreError] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);

  const search = useCallback(async (rawQuery: string) => {
    const trimmed = rawQuery.trim();

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setActiveQuery(trimmed);
    setLoading(true);
    setLoadingMore(false);
    setError(null);
    setLoadMoreError(null);

    try {
      const result = await searchArtworks(trimmed, 0, PAGE_SIZE, controller.signal);
      if (controller.signal.aborted) return;

      setItems(result.items);
      setTotal(result.total);
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      setItems([]);
      setTotal(0);
      setError(
        "Could not connect to the museum right now. Please check your internet connection and try again."
      );
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    search("");
    return () => {
      abortRef.current?.abort();
    };
  }, [search]);

  const loadMore = useCallback(async () => {
    if (loading || loadingMore || items.length >= total) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoadingMore(true);
    setLoadMoreError(null);

    try {
      const result = await searchArtworks(
        activeQuery,
        items.length,
        PAGE_SIZE,
        controller.signal
      );
      if (controller.signal.aborted) return;

      setItems((prev) => {
        const existingIds = new Set(prev.map((art) => art.id));
        const uniqueNew = result.items.filter((art) => !existingIds.has(art.id));
        return [...prev, ...uniqueNew];
      });
      setTotal(result.total);
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      setLoadMoreError("Could not load more artworks. Check your connection and try again.");
    } finally {
      if (!controller.signal.aborted) {
        setLoadingMore(false);
      }
    }
  }, [activeQuery, items.length, loading, loadingMore, total]);

  const retry = useCallback(() => {
    search(activeQuery);
  }, [activeQuery, search]);

  return {
    items,
    total,
    activeQuery,
    loading,
    loadingMore,
    error,
    loadMoreError,
    hasMore: items.length < total,
    search,
    loadMore,
    retry,
  };
}