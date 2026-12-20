import { describe, expect, it } from "vitest";
import { restoreSongs } from "./songStorage";

const song = { id: "demo", title: "Studi · F♯", progression: "C7 F7", bpm: 88 };

describe("local song library", () => {
  it("keeps only song metadata without changing the stored record", () => {
    const record = Object.freeze({ ...song, extra: "local-only" });
    expect(restoreSongs([record])).toEqual([song]);
    expect(record.extra).toBe("local-only");
  });
  it("keeps readable entries and handles an unavailable library", () => {
    expect(restoreSongs(null)).toEqual([]);
    expect(restoreSongs([null, {}, { ...song, title: 0 }, { ...song, progression: [] }, song])).toEqual([song]);
  });
  it("uses the same tempo range as the editor", () => {
    for (const bpm of [39, 241, Infinity, NaN, "80"])
      expect(restoreSongs([{ ...song, bpm }])).toEqual([]);
    for (const bpm of [40, 240])
      expect(restoreSongs([{ ...song, bpm }])).toHaveLength(1);
  });
  it("retains the first copy of each ID in most-recent order", () => {
    const unique = Array.from({length: 23}, (_, id) => ({ ...song, id: String(id) }));
    expect(restoreSongs([unique[0], ...unique])).toEqual(unique.slice(0, 20));
  });
});
