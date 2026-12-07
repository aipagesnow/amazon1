import type { ProductLive } from "@/lib/creators/types";

const DROP_AFTER_MS = 23 * 60 * 60 * 1000;

/** Drop all API data (images, price, API link) once it is over 23 hours old. */
export function usableLive(live: ProductLive | null, now = Date.now()): ProductLive | null {
  if (!live) return null;
  if (live.isDead) return live;
  const fetched = Date.parse(live.fetchedAt);
  if (!Number.isFinite(fetched)) return null;
  if (now - fetched > DROP_AFTER_MS) return null;
  return live;
}

export function isUnavailable(live: ProductLive): boolean {
  const type = live.availability?.type;
  return type === "OUT_OF_STOCK" || type === "UNAVAILABLE";
}

/**
 * Whether a price may be shown. We always render an as-of stamp and the
 * official disclaimer, so a price between 1h and 23h is still allowed.
 */
export function canShowPrice(live: ProductLive, now = Date.now()): boolean {
  if (!usableLive(live, now)) return false;
  if (live.violatesMAP) return false;
  if (isUnavailable(live)) return false;
  if (!live.price?.display) return false;
  const fetched = Date.parse(live.fetchedAt);
  if (!Number.isFinite(fetched)) return false;
  if (now - fetched > DROP_AFTER_MS) return false;
  return true;
}

/** Licence examples use GMT, e.g. "as of 14:11 GMT" or "as of 01/07/2012 14:11 GMT". */
export function formatAsOf(fetchedAt: string, now = new Date()): string {
  const fetched = new Date(fetchedAt);
  if (Number.isNaN(fetched.getTime())) return "";
  const hh = String(fetched.getUTCHours()).padStart(2, "0");
  const mm = String(fetched.getUTCMinutes()).padStart(2, "0");
  const sameUtcDay =
    fetched.getUTCFullYear() === now.getUTCFullYear() &&
    fetched.getUTCMonth() === now.getUTCMonth() &&
    fetched.getUTCDate() === now.getUTCDate();
  if (sameUtcDay) return `as of ${hh}:${mm} GMT`;
  const dd = String(fetched.getUTCDate()).padStart(2, "0");
  const mo = String(fetched.getUTCMonth() + 1).padStart(2, "0");
  const yyyy = String(fetched.getUTCFullYear());
  return `as of ${dd}/${mo}/${yyyy} ${hh}:${mm} GMT`;
}

export const PRICE_DISCLAIMER =
  "Product prices and availability are accurate as of the date/time indicated and are subject to change. Any price and availability information displayed on Amazon.co.uk at the time of purchase will apply to the purchase of this product.";
