import type { Artwork } from "../api/museum";
import type { SavedArtworkRow } from "./schema";

const WEB_SAVED_KEY = "pocket_gallery_saved_artworks";
const WEB_SETTINGS_KEY = "pocket_gallery_settings";

function hasWebStorage(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.localStorage !== "undefined"
  );
}

function readWebSaved(): SavedArtworkRow[] {
  if (!hasWebStorage()) return [];
  try {
    const raw = window.localStorage.getItem(WEB_SAVED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as SavedArtworkRow[];
    return parsed.sort((a, b) => b.savedAt - a.savedAt);
  } catch {
    return [];
  }
}

function writeWebSaved(rows: SavedArtworkRow[]) {
  if (!hasWebStorage()) return;
  window.localStorage.setItem(WEB_SAVED_KEY, JSON.stringify(rows));
}

export async function listSavedArtworks(): Promise<SavedArtworkRow[]> {
  return readWebSaved();
}

export async function upsertSavedArtwork(
  artwork: Artwork
): Promise<SavedArtworkRow> {
  const row: SavedArtworkRow = {
    id: artwork.id,
    title: artwork.title,
    creator: artwork.creator ?? null,
    creationDate: artwork.creationDate ?? null,
    currentLocation: artwork.currentLocation ?? null,
    technique: artwork.technique ?? null,
    tombstone: artwork.tombstone ?? null,
    imageUrl: artwork.imageUrl ?? null,
    aspectRatio: artwork.aspectRatio || 1,
    savedAt: Date.now(),
  };

  const current = readWebSaved().filter((item) => item.id !== row.id);
  writeWebSaved([row, ...current]);
  return row;
}

export async function deleteSavedArtwork(id: number): Promise<void> {
  const next = readWebSaved().filter((item) => item.id !== id);
  writeWebSaved(next);
}

export async function getSetting(key: string): Promise<string | null> {
  if (!hasWebStorage()) return null;
  try {
    const raw = window.localStorage.getItem(WEB_SETTINGS_KEY);
    const parsed = raw ? (JSON.parse(raw) as Record<string, string>) : {};
    return parsed[key] ?? null;
  } catch {
    return null;
  }
}

export async function setSetting(key: string, value: string): Promise<void> {
  if (!hasWebStorage()) return;
  try {
    const raw = window.localStorage.getItem(WEB_SETTINGS_KEY);
    const parsed = raw ? (JSON.parse(raw) as Record<string, string>) : {};
    parsed[key] = value;
    window.localStorage.setItem(WEB_SETTINGS_KEY, JSON.stringify(parsed));
  } catch {
    // ignore storage quota errors on web
  }
}