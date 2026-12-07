export type AmazonImageSize = {
  url: string;
  width: number;
  height: number;
};

export type LivePrice = {
  display: string;
  amount: number;
  currency: string;
};

export type LiveAvailability = {
  type: string;
  message?: string;
};

/** Normalised Creators API payload. Never shown past the 23-hour guard. */
export type ProductLive = {
  asin: string;
  fetchedAt: string;
  detailPageUrl: string | null;
  image: {
    small?: AmazonImageSize;
    medium?: AmazonImageSize;
    large?: AmazonImageSize;
  } | null;
  price?: LivePrice;
  availability?: LiveAvailability;
  isBuyBoxWinner?: boolean;
  violatesMAP?: boolean;
  isDead: boolean;
  /** API title for internal ASIN checks only — do not render in place of editorial names. */
  title?: string;
  parentASIN?: string;
};
