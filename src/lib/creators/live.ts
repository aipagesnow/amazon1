/**
 * Cached live product data. Prices refresh hourly. No API data is used after 23 hours.
 */
import { unstable_cache } from "next/cache";
import { fetchLiveProducts } from "@/lib/creators/client";
import { usableLive } from "@/lib/creators/display";
import type { ProductLive } from "@/lib/creators/types";

export { canShowPrice, formatAsOf, isUnavailable, usableLive, PRICE_DISCLAIMER } from "@/lib/creators/display";

const getCachedMap = unstable_cache(
  async (key: string) => {
    const asins = key.split(",").filter(Boolean);
    const result = await fetchLiveProducts(asins);
    return Object.fromEntries(result.items);
  },
  ["creators-api-live-v1"],
  { revalidate: 3600 },
);

export async function getLiveProduct(asin: string): Promise<ProductLive | null> {
  const id = asin.trim().toUpperCase();
  if (!id) return null;
  try {
    const map = await getCachedMap(id);
    return usableLive(map[id] ?? null);
  } catch {
    console.info(
      JSON.stringify({
        msg: "creators-api refresh",
        asins: 1,
        ok: 0,
        dead: 0,
        throttled: false,
        error: "fetch-failed",
      }),
    );
    return null;
  }
}
