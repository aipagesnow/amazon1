import { SeeOnAmazonLink } from "@/components/SeeOnAmazonLink";
import { amazonUrl, isOnAmazonUk } from "@/lib/amazon";
import {
  PRICE_DISCLAIMER,
  canShowPrice,
  formatAsOf,
  isUnavailable,
} from "@/lib/creators/display";
import type { AmazonImageSize, ProductLive } from "@/lib/creators/types";

type CtaProps = {
  asin: string;
  live: ProductLive | null;
  className?: string;
  label?: string;
};

/** Money button: API detailPageURL unchanged when present, else the existing tagged fallback. */
export function AmazonCta({ asin, live, className, label = "See on Amazon" }: CtaProps) {
  if (!isOnAmazonUk(asin)) {
    return <span className="amazon-unavailable">Not currently available on Amazon UK</span>;
  }
  const href = live?.detailPageUrl || amazonUrl(asin);
  return <SeeOnAmazonLink asin={asin} href={href} className={className} label={label} />;
}

function primaryImage(live: ProductLive): AmazonImageSize | null {
  return live.image?.large ?? live.image?.medium ?? live.image?.small ?? null;
}

type Props = {
  live: ProductLive;
  /** Editorial alt text from our product name, not the Amazon title. */
  alt: string;
  asin: string;
  /** When true this may be the LCP image. Only one priority image per page. */
  priority?: boolean;
};

/**
 * Opt-in Amazon packshot, live price and API money link.
 * Hotlinks m.media-amazon.com with a native img (Amazon URLs only; no Next/Vercel optimiser).
 * No crop, cover, filters, overlays or text on the image.
 */
export function AmazonProductMedia({ live, alt, asin, priority = false }: Props) {
  const image = primaryImage(live);
  const showPrice = canShowPrice(live);
  const unavailable = isUnavailable(live);
  const asOf = formatAsOf(live.fetchedAt);
  const srcSet = [
    live.image?.small ? `${live.image.small.url} ${live.image.small.width}w` : null,
    live.image?.medium ? `${live.image.medium.url} ${live.image.medium.width}w` : null,
    live.image?.large ? `${live.image.large.url} ${live.image.large.width}w` : null,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <div className="amazon-media">
      {image ? (
        <div className="amazon-media-frame">
          {/*
            Native img, not next/image: hotlink Amazon's own URLs only.
            A custom loader cannot be passed into next/image (client component),
            and the Next/Vercel optimiser must not fetch or re-host these files.
            srcSet is built only from the small/medium/large URLs Amazon returned.
          */}
          <img
            src={image.url}
            alt={alt}
            width={image.width}
            height={image.height}
            srcSet={srcSet || undefined}
            sizes="(max-width: 479px) 140px, (max-width: 719px) 200px, 360px"
            fetchPriority={priority ? "high" : "auto"}
            loading={priority ? "eager" : "eager"}
            decoding="async"
            style={{ objectFit: "contain", width: "100%", height: "100%" }}
          />
        </div>
      ) : null}

      {showPrice ? (
        <div className="amazon-price">
          Amazon.co.uk price: <strong>{live.price!.display}</strong>
          {asOf ? <> · {asOf}</> : null}
          {" · "}
          <details className="amazon-price-details">
            <summary>Details</summary>
            <p>{PRICE_DISCLAIMER}</p>
          </details>
        </div>
      ) : unavailable ? (
        <p className="amazon-price amazon-price-unavailable">Currently unavailable on Amazon.co.uk</p>
      ) : live.violatesMAP ? (
        <p className="amazon-price">See price on Amazon</p>
      ) : null}

      <AmazonCta
        asin={asin}
        live={live}
        className="btn-amazon"
        label="See on Amazon"
      />
    </div>
  );
}
