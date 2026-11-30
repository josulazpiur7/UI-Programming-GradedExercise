import { useCallback, useEffect, useState } from "react";
import { Artwork } from "../api/museum";
import {
    deleteSavedArtwork,
    listSavedArtworks,
    upsertSavedArtwork,
} from "../db/database";
import { SavedArtworkRow } from "../db/schema";

let cachedItems: SavedArtworkRow[] = [];
let hasLoaded = false;
const listeners = new Set<(items: SavedArtworkRow[]) => void>();

function notifyAll(nextItems: SavedArtworkRow[]) {
  cachedItems = nextItems;
  listeners.forEach((listener) => listener(nextItems));
}

export function useSavedArtworks() {
  const [items, setItems] = useState<SavedArtworkRow[]>(cachedItems);
  const [loading, setLoading] = useState(!hasLoaded);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const rows = await listSavedArtworks();
      hasLoaded = true;
      notifyAll(rows);
    } catch {
      setError("Could not read saved artworks from local storage.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    listeners.add(setItems);
    if (!hasLoaded) {
      refresh();
    } else {
      setItems(cachedItems);
    }
    return () => {
      listeners.delete(setItems);
    };
  }, [refresh]);

  const isSaved = useCallback(
    (id: number) => items.some((row) => row.id === id),
    [items]
  );

  const saveArtwork = useCallback(async (artwork: Artwork) => {
    setError(null);
    try {
      const saved = await upsertSavedArtwork(artwork);
      const next = [saved, ...cachedItems.filter((row) => row.id !== saved.id)];
      notifyAll(next);
      return true;
    } catch {
      setError("Could not save this artwork locally. Please try again.");
      return false;
    }
  }, []);

  const removeArtwork = useCallback(async (id: number) => {
    setError(null);
    try {
      await deleteSavedArtwork(id);
      const next = cachedItems.filter((row) => row.id !== id);
      notifyAll(next);
      return true;
    } catch {
      setError("Could not remove this artwork. Please try again.");
      return false;
    }
  }, []);

  const toggleSave = useCallback(
    async (artwork: Artwork) => {
      if (cachedItems.some((row) => row.id === artwork.id)) {
        await removeArtwork(artwork.id);
        return false;
      }
      await saveArtwork(artwork);
      return true;
    },
    [removeArtwork, saveArtwork]
  );

  return {
    items,
    loading,
    error,
    isSaved,
    saveArtwork,
    removeArtwork,
    toggleSave,
    refresh,
  };
}