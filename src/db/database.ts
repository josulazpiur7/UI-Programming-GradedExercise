import { desc, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/expo-sqlite";
import * as SQLite from "expo-sqlite";
import { Artwork } from "../api/museum";
import { appSettings, SavedArtworkRow, savedArtworks } from "./schema";

let nativeDb: ReturnType<typeof drizzle> | null = null;

function getNativeDb() {
  if (!nativeDb) {
    const expoDb = SQLite.openDatabaseSync("pocket_gallery.db");
    expoDb.execSync(`
      CREATE TABLE IF NOT EXISTS saved_artworks (
        id INTEGER PRIMARY KEY NOT NULL,
        title TEXT NOT NULL,
        creator TEXT,
        creation_date TEXT,
        current_location TEXT,
        technique TEXT,
        tombstone TEXT,
        image_url TEXT,
        aspect_ratio REAL NOT NULL DEFAULT 1,
        saved_at INTEGER NOT NULL
      );
      CREATE TABLE IF NOT EXISTS app_settings (
        key TEXT PRIMARY KEY NOT NULL,
        value TEXT NOT NULL
      );
    `);
    nativeDb = drizzle(expoDb);
  }
  return nativeDb;
}

export async function listSavedArtworks(): Promise<SavedArtworkRow[]> {
  const db = getNativeDb();
  return db.select().from(savedArtworks).orderBy(desc(savedArtworks.savedAt));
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

  const db = getNativeDb();
  await db
    .insert(savedArtworks)
    .values(row)
    .onConflictDoUpdate({
      target: savedArtworks.id,
      set: row,
    });
  return row;
}

export async function deleteSavedArtwork(id: number): Promise<void> {
  const db = getNativeDb();
  await db.delete(savedArtworks).where(eq(savedArtworks.id, id));
}

export async function getSetting(key: string): Promise<string | null> {
  const db = getNativeDb();
  const rows = await db
    .select()
    .from(appSettings)
    .where(eq(appSettings.key, key));
  return rows[0]?.value ?? null;
}

export async function setSetting(key: string, value: string): Promise<void> {
  const db = getNativeDb();
  await db
    .insert(appSettings)
    .values({ key, value })
    .onConflictDoUpdate({
      target: appSettings.key,
      set: { value },
    });
}