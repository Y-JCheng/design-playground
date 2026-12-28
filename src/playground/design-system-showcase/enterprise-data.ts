/** Deterministic sample sales data for the AG Grid / AG Charts Enterprise panels (no Math.random, so renders are stable). */
export type Sale = {
  id: number;
  region: string;
  country: string;
  product: string;
  rep: string;
  quarter: string;
  revenue: number;
  units: number;
  margin: number;
};

const REGIONS: Record<string, string[]> = {
  Americas: ["United States", "Canada", "Brazil"],
  Europe: ["Germany", "France", "United Kingdom"],
  "Asia Pacific": ["Japan", "Taiwan", "Australia"],
};
const PRODUCTS = ["Starter", "Team", "Business", "Enterprise"];
const REPS = ["Avery", "Blake", "Casey", "Drew", "Emery", "Finley"];
const QUARTERS = ["Q1", "Q2", "Q3", "Q4"];

// small linear-congruential generator
function rng(seed: number) {
  let s = seed;
  return () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296;
}

export const SALES: Sale[] = (() => {
  const rand = rng(42);
  const rows: Sale[] = [];
  let id = 1;
  for (const [region, countries] of Object.entries(REGIONS)) {
    for (const country of countries) {
      for (const product of PRODUCTS) {
        for (const quarter of QUARTERS) {
          const units = Math.round(20 + rand() * 180);
          const price = 40 + PRODUCTS.indexOf(product) * 90;
          rows.push({
            id: id++,
            region,
            country,
            product,
            rep: REPS[Math.floor(rand() * REPS.length)],
            quarter,
            units,
            revenue: Math.round(units * price * (0.85 + rand() * 0.3)),
            margin: Math.round((18 + rand() * 40) * 10) / 10,
          });
        }
      }
    }
  }
  return rows;
})();

export const money = (v: number) => "$" + Math.round(v).toLocaleString("en-US");
