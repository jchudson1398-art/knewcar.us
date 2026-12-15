// The one place that reads /explore-data.json rows by position (the file is built by src/pages/explore-data.json.ts).
// No page uses this yet; Explore still reads the rows itself.

/** One build (configuration) from /explore-data.json. The numbers for drive, body and the mpg items point into the file's lists; -1 means none. */
export interface ExploreCar {
  model: number; year: number; trim: string; drive: number; body: number;
  /** 0 when there is no verified MSRP. */
  msrp: number;
  photo: string; mpgLabel: number; mpgText: number; mpgKind: number;
  /** First 8 characters of the catalog id; null in a file built before ids were carried. */
  id8: string | null;
  /** Destination charge in whole dollars; null when none is recorded. */
  dest: number | null;
  /** True when the catalog still marks the build provisional. */
  prov: boolean;
}

export function decodeRow(r: unknown[]): ExploreCar {
  const dest = r[11] as number | undefined;
  return {
    model: r[0] as number, year: r[1] as number, trim: r[2] as string, drive: r[3] as number, body: r[4] as number,
    msrp: r[5] as number, photo: r[6] as string, mpgLabel: r[7] as number, mpgText: r[8] as number, mpgKind: r[9] as number,
    id8: typeof r[10] === "string" ? r[10] : null, dest: dest ? dest : null, prov: r[12] === 1,
  };
}

let once: Promise<{ raw: any; cars: ExploreCar[] }> | undefined;
/** The Explore data, fetched once per page. */
export function exploreData(): Promise<{ raw: any; cars: ExploreCar[] }> {
  once ??= fetch("/explore-data.json").then((r) => r.json()).then((raw) => ({ raw, cars: (raw.c as unknown[][]).map(decodeRow) }));
  return once;
}
