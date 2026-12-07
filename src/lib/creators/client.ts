/**
 * Amazon Creators API client (UK). Server-only.
 * Credentials stay in env and are never logged.
 */
import type { AmazonImageSize, ProductLive } from "@/lib/creators/types";

const TOKEN_URL = "https://api.amazon.co.uk/auth/o2/token";
const API_URL = "https://creatorsapi.amazon/catalog/v1/getItems";
const MARKETPLACE = "www.amazon.co.uk";
const DEFAULT_TAG = "lockdesk-21";

const RESOURCES = [
  "images.primary.small",
  "images.primary.medium",
  "images.primary.large",
  "offersV2.listings.price",
  "offersV2.listings.availability",
  "offersV2.listings.isBuyBoxWinner",
  "itemInfo.title",
  "parentASIN",
] as const;

const ASIN_RE = /^[A-Z0-9]{10}$/;
const IMAGE_HOST = "https://m.media-amazon.com/images/I/";
const DETAIL_PREFIX = "https://www.amazon.co.uk/";

type TokenCache = { token: string; expiresAt: number };
let tokenCache: TokenCache | null = null;

export function creatorsPartnerTag(): string {
  const fromEnv = (
    process.env.AMAZON_ASSOCIATE_TAG ||
    process.env.NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG ||
    ""
  ).trim();
  if (fromEnv && fromEnv !== "your-tag-21") return fromEnv;
  return DEFAULT_TAG;
}

function credentials(): { id: string; secret: string } | null {
  const id = process.env.AMAZON_CREATORS_CREDENTIAL_ID_UK?.trim() ?? "";
  const secret = process.env.AMAZON_CREATORS_SECRET_UK?.trim() ?? "";
  if (!id || !secret) return null;
  return { id, secret };
}

export function creatorsCredentialsConfigured(): boolean {
  return credentials() !== null;
}

async function readJson(res: Response): Promise<unknown> {
  const text = await res.text();
  try {
    return text ? JSON.parse(text) : null;
  } catch {
    return null;
  }
}

async function getAccessToken(): Promise<string | null> {
  const creds = credentials();
  if (!creds) return null;
  const now = Date.now();
  // Reuse for ~55 minutes of a 60-minute token.
  if (tokenCache && tokenCache.expiresAt - 5 * 60 * 1000 > now) {
    return tokenCache.token;
  }
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      grant_type: "client_credentials",
      client_id: creds.id,
      client_secret: creds.secret,
      scope: "creatorsapi::default",
    }),
    cache: "no-store",
  });
  if (!res.ok) {
    console.info(
      JSON.stringify({ msg: "creators-api token", ok: false, status: res.status }),
    );
    return null;
  }
  const body = (await readJson(res)) as { access_token?: string; expires_in?: number } | null;
  const token = body?.access_token;
  if (!token) return null;
  const expiresInMs = Math.max(60, Number(body?.expires_in) || 3600) * 1000;
  tokenCache = { token, expiresAt: Date.now() + expiresInMs };
  return token;
}

function isAmazonImageUrl(url: string): boolean {
  return url.startsWith(IMAGE_HOST) && !url.includes(" ");
}

function parseImage(raw: unknown): AmazonImageSize | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const rec = raw as { url?: unknown; width?: unknown; height?: unknown };
  if (typeof rec.url !== "string" || !isAmazonImageUrl(rec.url)) return undefined;
  const width = Number(rec.width);
  const height = Number(rec.height);
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return undefined;
  }
  return { url: rec.url, width, height };
}

function parseDetailPageUrl(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  if (!raw.startsWith(DETAIL_PREFIX)) return null;
  try {
    const u = new URL(raw);
    if (u.protocol !== "https:") return null;
    if (u.hostname !== "www.amazon.co.uk") return null;
    return raw; // use Amazon's URL unchanged
  } catch {
    return null;
  }
}

type RawListing = {
  isBuyBoxWinner?: boolean;
  violatesMAP?: boolean;
  price?: { money?: { displayAmount?: string; amount?: number; currency?: string } };
  availability?: { type?: string; message?: string };
};

function pickListing(listings: unknown): RawListing | null {
  if (!Array.isArray(listings) || listings.length === 0) return null;
  const rows = listings as RawListing[];
  return rows.find((row) => row.isBuyBoxWinner) ?? rows[0] ?? null;
}

function normaliseItem(raw: unknown, fetchedAt: string): ProductLive | null {
  if (!raw || typeof raw !== "object") return null;
  const item = raw as {
    asin?: string;
    detailPageURL?: string;
    images?: { primary?: { small?: unknown; medium?: unknown; large?: unknown } };
    itemInfo?: { title?: { displayValue?: string } };
    offersV2?: { listings?: unknown };
    parentASIN?: string;
  };
  const asin = String(item.asin || "").trim().toUpperCase();
  if (!ASIN_RE.test(asin)) return null;
  const primary = item.images?.primary ?? {};
  const small = parseImage(primary.small);
  const medium = parseImage(primary.medium);
  const large = parseImage(primary.large);
  const listing = pickListing(item.offersV2?.listings);
  const money = listing?.price?.money;
  const price =
    money && typeof money.displayAmount === "string" && money.displayAmount
      ? {
          display: money.displayAmount,
          amount: Number(money.amount),
          currency: String(money.currency || ""),
        }
      : undefined;
  const availabilityType = listing?.availability?.type;
  const live: ProductLive = {
    asin,
    fetchedAt,
    detailPageUrl: parseDetailPageUrl(item.detailPageURL),
    image: small || medium || large ? { small, medium, large } : null,
    price,
    availability: availabilityType
      ? { type: availabilityType, message: listing?.availability?.message }
      : undefined,
    isBuyBoxWinner: listing?.isBuyBoxWinner,
    violatesMAP: listing?.violatesMAP,
    isDead: false,
    title: item.itemInfo?.title?.displayValue,
    parentASIN: item.parentASIN,
  };
  return live;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export type FetchLiveResult = {
  items: Map<string, ProductLive>;
  ok: number;
  dead: number;
  throttled: boolean;
  ms: number;
};

/**
 * Batched GetItems. Chunks of 10, ≥1.1s between calls. Never logs credentials.
 */
export async function fetchLiveProducts(asins: string[]): Promise<FetchLiveResult> {
  const started = Date.now();
  const items = new Map<string, ProductLive>();
  const unique = [...new Set(asins.map((a) => a.trim().toUpperCase()).filter((a) => ASIN_RE.test(a)))];
  let ok = 0;
  let dead = 0;
  let throttled = false;
  const fetchedAt = new Date().toISOString();

  if (!unique.length || !credentials()) {
    return { items, ok, dead, throttled, ms: Date.now() - started };
  }

  const token = await getAccessToken();
  if (!token) {
    console.info(
      JSON.stringify({
        msg: "creators-api refresh",
        asins: unique.length,
        ok: 0,
        dead: 0,
        throttled: false,
        ms: Date.now() - started,
      }),
    );
    return { items, ok, dead, throttled, ms: Date.now() - started };
  }

  const chunks: string[][] = [];
  for (let i = 0; i < unique.length; i += 10) chunks.push(unique.slice(i, i + 10));

  for (let i = 0; i < chunks.length; i++) {
    if (i > 0) await sleep(1100);
    const chunk = chunks[i];
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        "x-marketplace": MARKETPLACE,
      },
      body: JSON.stringify({
        itemIds: chunk,
        itemIdType: "ASIN",
        marketplace: MARKETPLACE,
        partnerTag: creatorsPartnerTag(),
        condition: "New",
        resources: RESOURCES,
      }),
      cache: "no-store",
    });
    if (res.status === 429) {
      throttled = true;
      console.info(
        JSON.stringify({
          msg: "creators-api refresh",
          asins: unique.length,
          ok,
          dead,
          throttled: true,
          status: 429,
          ms: Date.now() - started,
        }),
      );
      break;
    }
    if (!res.ok) {
      console.info(
        JSON.stringify({
          msg: "creators-api refresh",
          asins: unique.length,
          ok,
          dead,
          throttled,
          status: res.status,
          ms: Date.now() - started,
        }),
      );
      break;
    }
    const body = (await readJson(res)) as {
      itemsResult?: { items?: unknown[] };
      errors?: { code?: string; message?: string; itemIds?: string[] }[];
    } | null;
    for (const raw of body?.itemsResult?.items ?? []) {
      const live = normaliseItem(raw, fetchedAt);
      if (!live) continue;
      items.set(live.asin, live);
      ok += 1;
    }
    for (const err of body?.errors ?? []) {
      const code = err.code || "";
      if (code === "ItemNotAccessible" || code === "ItemNotFound") {
        for (const id of err.itemIds ?? []) {
          const asin = String(id).trim().toUpperCase();
          if (!ASIN_RE.test(asin)) continue;
          items.set(asin, {
            asin,
            fetchedAt,
            detailPageUrl: null,
            image: null,
            isDead: true,
          });
          dead += 1;
        }
      }
    }
  }

  console.info(
    JSON.stringify({
      msg: "creators-api refresh",
      asins: unique.length,
      ok,
      dead,
      throttled,
      ms: Date.now() - started,
    }),
  );
  return { items, ok, dead, throttled, ms: Date.now() - started };
}
