import { useCallback, useEffect, useRef, useState } from "react";
import { ArtworkDetail, getArtworkById } from "../api/museum";

export function useArtworkDetail(
  id: number | null,
  initialData: ArtworkDetail | null
) {
  const [artwork, setArtwork] = useState<ArtworkDetail | null>(initialData);
  const [loading, setLoading] = useState<boolean>(id !== null);
  const [error, setError] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);

  const fetchDetail = useCallback(async () => {
    if (id === null || Number.isNaN(id)) {
      setLoading(false);
      setError("Invalid artwork identifier.");
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const fullDetail = await getArtworkById(id, controller.signal);
      if (controller.signal.aborted) return;
      setArtwork(fullDetail);
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      // Solo muestra el aviso si tampoco teníamos esos datos desde la búsqueda
      if (!initialData?.technique && !initialData?.tombstone) {
        setError(
          "Could not load extra details from the museum. Check your connection and try again."
        );
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, [id, initialData?.technique, initialData?.tombstone]);

  useEffect(() => {
    fetchDetail();
    return () => {
      abortRef.current?.abort();
    };
  }, [fetchDetail]);

  return {
    artwork,
    loading,
    error,
    retry: fetchDetail,
  };
}