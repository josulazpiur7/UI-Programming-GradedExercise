// src/api/museum.ts
import { Platform } from "react-native";

const BASE_URL = "https://openaccess-api.clevelandart.org/api/artworks/";

type ApiImage = {
  url: string;
  width: string;
  height: string;
};

type ApiArtwork = {
  id: number;
  title: string;
  creators?: { description: string }[];
  creation_date?: string | null;
  current_location?: string | null;
  technique?: string | null;
  tombstone?: string | null;
  url?: string | null;
  images?: { web?: ApiImage } | null;
};

export type Artwork = {
  id: number;
  title: string;
  creator: string | null;
  creationDate: string | null;
  currentLocation: string | null;
  technique: string | null;
  tombstone: string | null;
  imageUrl: string | null;
  aspectRatio: number;
};

export type ArtworkDetail = Artwork & {
  technique: string | null;
  tombstone: string | null;
  sourceUrl: string | null;
};

function parseAspectRatio(web?: ApiImage): number {
  if (!web) return 1;
  const w = Number(web.width);
  const h = Number(web.height);
  if (!w || !h) return 1;
  return w / h;
}

export async function searchArtworks(
  query: string,
  skip: number,
  limit: number,
  signal?: AbortSignal
): Promise<{ total: number; items: Artwork[] }> {
  const trimmed = query.trim();
  const queryParam = trimmed ? `q=${encodeURIComponent(trimmed)}&` : "";
  const webCacheBust = Platform.OS === "web" ? `&_web=${Date.now()}` : "";

  const url =
    BASE_URL +
    "?" +
    queryParam +
    "has_image=1&cc0=1" +
    "&skip=" +
    skip +
    "&limit=" +
    limit +
    "&fields=id,title,creators,creation_date,current_location,technique,tombstone,images" +
    webCacheBust;

  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`Museum server returned status ${response.status}`);
  }

  const json: { info: { total: number }; data: ApiArtwork[] } =
    await response.json();

  const items: Artwork[] = json.data.map((a) => ({
    id: a.id,
    title: a.title,
    creator: a.creators?.[0]?.description ?? null,
    creationDate: a.creation_date ?? null,
    currentLocation: a.current_location ?? null,
    technique: a.technique ?? null,
    tombstone: a.tombstone ?? null,
    imageUrl: a.images?.web?.url ?? null,
    aspectRatio: parseAspectRatio(a.images?.web),
  }));

  return { total: json.info.total, items };
}

export async function getArtworkById(
  id: number,
  signal?: AbortSignal
): Promise<ArtworkDetail> {
  const webCacheBust = Platform.OS === "web" ? `?_web=${Date.now()}` : "";
  const response = await fetch(`${BASE_URL}${id}${webCacheBust}`, { signal });
  if (!response.ok) {
    throw new Error(`Museum server returned status ${response.status}`);
  }

  const json: { data: ApiArtwork } = await response.json();
  const a = json.data;

  return {
    id: a.id,
    title: a.title,
    creator: a.creators?.[0]?.description ?? null,
    creationDate: a.creation_date ?? null,
    currentLocation: a.current_location ?? null,
    imageUrl: a.images?.web?.url ?? null,
    aspectRatio: parseAspectRatio(a.images?.web),
    technique: a.technique ?? null,
    tombstone: a.tombstone ?? null,
    sourceUrl: a.url ?? null,
  };
}