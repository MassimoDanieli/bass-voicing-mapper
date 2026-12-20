import type { SavedSong } from "./pages/SavedSongs";

// Validate the persisted representation without writing to the user's library.
export function restoreSongs(data: unknown): SavedSong[] {
  if (!Array.isArray(data)) return [];
  const songs: SavedSong[] = [];
  const seen = new Set<string>();
  for (const item of data) {
    if (!item || typeof item !== "object" || Array.isArray(item)) continue;
    const { id, title, progression, bpm } = item;
    if (typeof id !== "string" || !id.trim() || seen.has(id) ||
        typeof title !== "string" || !title.trim() || typeof progression !== "string" ||
        typeof bpm !== "number" || !Number.isFinite(bpm) || bpm < 40 || bpm > 240) continue;
    songs.push({ id, title, progression, bpm });
    seen.add(id);
    if (songs.length === 20) break;
  }
  return songs;
}
