import { z } from "zod";

/** Shared URL state for searchable lists (scam patterns, articles). */
export const listSearchSchema = z.object({
  q: z.string().optional(),
  kategori: z.string().optional(),
});

export type ListSearch = z.infer<typeof listSearchSchema>;

export function mergeListSearch(prev: ListSearch, patch: ListSearch): ListSearch {
  const merged = { ...prev, ...patch };
  const out: ListSearch = {};
  if (merged.q) out.q = merged.q;
  if (merged.kategori) out.kategori = merged.kategori;
  return out;
}
