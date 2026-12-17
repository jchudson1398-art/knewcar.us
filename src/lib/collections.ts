// The lifestyle collections (Jacob approved the names and the cars, 2026-12-16). The lists are made by
// scripts/build-collections.mjs from the catalog; this adds what a card needs: a cover photo and a count.
import fs from "node:fs";
import data from "../data/collections.json";
import { CATALOG, carImage } from "./catalog";

export interface Collection { slug: string; name: string; line: string; group: string; how: string; models: string[]; trims: string[]; count: number; cover: string; href: string }
const byKey = new Map(CATALOG.map((c) => [c.key, c]));
const used = new Set<string>();
export const COLLECTIONS: Collection[] = data.map((c) => {
  const keys = [...new Set([...c.models, ...c.trims.map((t) => t.split("|")[0])])].filter((k) => byKey.has(k));
  // Each card gets a different car where it can.
  const cover = keys.find((k) => !used.has(k)) ?? keys[0];
  // A collection with its own background picture (public/img/collections) shows that; the rest show a car for now.
  const own = fs.existsSync(`public/img/collections/${c.slug}.webp`);
  if (!own) used.add(cover);
  return { ...c, count: keys.length, cover: own ? `/img/collections/${c.slug}.webp` : carImage(byKey.get(cover)!), href: `/explore?collection=${c.slug}` };
});
export const GROUPS = [...new Set(COLLECTIONS.map((c) => c.group))].map((g) => ({ name: g, list: COLLECTIONS.filter((c) => c.group === g) }));
/** The four on the home page. */
export const FEATURED = ["out-of-office", "growing-together", "the-scenic-route", "under-25k-club"].map((s) => COLLECTIONS.find((c) => c.slug === s)!).filter(Boolean);
