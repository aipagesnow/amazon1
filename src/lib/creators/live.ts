/**
 * Cached live product data. Prices refresh hourly. No API data is used after 23 hours.
 * One batched GetItems per refresh for every product on the site (10 ASINs per call).
 */
import { unstable_cache } from "next/cache";
import { isOnAmazonUk } from "@/lib/amazon";
import { fetchLiveProducts } from "@/lib/creators/client";
import { usableLive } from "@/lib/creators/display";
import type { ProductLive } from "@/lib/creators/types";
import { products } from "@/lib/products";

export { canShowPrice, formatAsOf, isUnavailable, usableLive, PRICE_DISCLAIMER } from "@/lib/creators/display";

/** ASINs we ask the API about: every product that has a live UK listing. */
function siteAsins(): string[] {
  return products.map((p) => p.asin.toUpperCase()).filter((asin) => isOnAmazonUk(asin)).sort();
}

const getCachedMap = unstable_cache(
  async () => {
    const result = await fetchLiveProducts(siteAsins());
    return Object.fromEntries(result.items);
  },
  ["creators-api-live-site-v1"],
  { revalidate: 3600 },
);

// Many pages render in parallel at build time. Share one in-flight request.
let inflight: Promise<Record<string, ProductLive>> | null = null;

export async function getLiveMap(): Promise<Record<string, ProductLive>> {
  if (!inflight) {
    inflight = getCachedMap().finally(() => {
      setTimeout(() => {
        inflight = null;
      }, 5000);
    });
  }
  try {
    return await inflight;
  } catch {
    inflight = null;
    console.info(
      JSON.stringify({
        msg: "creators-api refresh",
        asins: 0,
        ok: 0,
        dead: 0,
        throttled: false,
        error: "fetch-failed",
      }),
    );
    return {};
  }
}

export async function getLiveProduct(asin: string): Promise<ProductLive | null> {
  const id = asin.trim().toUpperCase();
  if (!id || !isOnAmazonUk(id)) return null;
  const map = await getLiveMap();
  return usableLive(map[id] ?? null);
}

/** Live data for several ASINs, keyed by ASIN. Missing or stale entries are null. */
export async function getLiveFor(asins: string[]): Promise<Record<string, ProductLive | null>> {
  const map = await getLiveMap();
  const out: Record<string, ProductLive | null> = {};
  for (const raw of asins) {
    const id = raw.trim().toUpperCase();
    out[id] = isOnAmazonUk(id) ? usableLive(map[id] ?? null) : null;
  }
  return out;
}

/** Usable live data for every product on the site, keyed by ASIN (null when missing, stale or not on Amazon UK). */
export async function getAllLive(): Promise<Record<string, ProductLive | null>> {
  return getLiveFor(products.map((p) => p.asin));
}
