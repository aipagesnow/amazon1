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

type LiveSeeProps = {
  asin: string;
  live?: ProductLive | null;
  className?: string;
  variant?: "button" | "text";
  label?: string;
};

/** Drop-in for SeeOnAmazon: uses the API detailPageURL when live data exists, else the tagged fallback link. */
export function LiveSeeOnAmazon({ asin, live = null, className, variant = "button", label = "See on Amazon" }: LiveSeeProps) {
  const cls = className ?? (variant === "text" ? "amazon-text" : "see-on-amazon");
  return <AmazonCta asin={asin} live={live} className={cls} label={label} />;
}

function primaryImage(live: ProductLive): AmazonImageSize | null {
  return live.image?.large ?? live.image?.medium ?? live.image?.small ?? null;
}

function imageSrcSet(live: ProductLive): string {
  return [
    live.image?.small ? `${live.image.small.url} ${live.image.small.width}w` : null,
    live.image?.medium ? `${live.image.medium.url} ${live.image.medium.width}w` : null,
    live.image?.large ? `${live.image.large.url} ${live.image.large.width}w` : null,
  ]
    .filter(Boolean)
    .join(", ");
}

/** Price with as-of stamp and the official disclaimer behind Details. Nothing if no usable price. */
export function AmazonPriceLine({ live }: { live: ProductLive }) {
  const showPrice = canShowPrice(live);
  const unavailable = isUnavailable(live);
  const asOf = formatAsOf(live.fetchedAt);
  if (showPrice) {
    return (
      <div className="amazon-price">
        Amazon.co.uk price: <strong>{live.price!.display}</strong>
        {asOf ? <> · {asOf}</> : null}
        {" · "}
        <details className="amazon-price-details">
          <summary>Details</summary>
          <p>{PRICE_DISCLAIMER}</p>
        </details>
      </div>
    );
  }
  if (unavailable) {
    return <p className="amazon-price amazon-price-unavailable">Currently unavailable on Amazon.co.uk</p>;
  }
  if (live.violatesMAP) return <p className="amazon-price">See price on Amazon</p>;
  return null;
}

/**
 * Compact packshot and price for tiles and best-of cards. Same licence rules as the review block:
 * hotlinked Amazon URLs only, contain in a white box, no crop or overlay.
 */
export function AmazonThumb({ live, alt }: { live: ProductLive | null; alt: string }) {
  if (!live || live.isDead) return null;
  const image = primaryImage(live);
  if (!image) return null;
  // Same href as the money button: API detailPageURL unchanged, else the tagged fallback.
  const href = isOnAmazonUk(live.asin) ? live.detailPageUrl || amazonUrl(live.asin) : null;
  const frame = (
    <div className="amazon-thumb-frame">
        {/* Native img: Amazon URLs only, never through the Next/Vercel optimiser. */}
        <img
          src={image.url}
          alt={alt}
          width={image.width}
          height={image.height}
          srcSet={imageSrcSet(live) || undefined}
          sizes="(max-width: 719px) 320px, 256px"
          loading="lazy"
          decoding="async"
          style={{ objectFit: "contain", width: "100%", height: "100%" }}
        />
    </div>
  );
  return (
    <div className="amazon-thumb">
      {href ? (
        <a href={href} rel="nofollow sponsored noopener" target="_blank" className="amazon-image-link">
          {frame}
        </a>
      ) : (
        frame
      )}
      <AmazonPriceLine live={live} />
    </div>
  );
}

/** Wraps a packshot in the tagged Amazon product link when there is one. */
function AmazonImageLink({ href, children }: { href: string | null; children: React.ReactNode }) {
  if (!href) return <>{children}</>;
  return (
    <a href={href} rel="nofollow sponsored noopener" target="_blank" className="amazon-image-link">
      {children}
    </a>
  );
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
  const srcSet = imageSrcSet(live);
  // Same href as the money button: API detailPageURL unchanged, else the tagged fallback.
  const href = isOnAmazonUk(asin) ? live.detailPageUrl || amazonUrl(asin) : null;

  return (
    <div className="amazon-media">
      {image ? (
        <AmazonImageLink href={href}>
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
            sizes="(max-width: 719px) 320px, 360px"
            fetchPriority={priority ? "high" : "auto"}
            loading={priority ? "eager" : "eager"}
            decoding="async"
            style={{ objectFit: "contain", width: "100%", height: "100%" }}
          />
        </div>
        </AmazonImageLink>
      ) : null}

      <AmazonPriceLine live={live} />

      <AmazonCta
        asin={asin}
        live={live}
        className="btn-amazon"
        label="See on Amazon"
      />
    </div>
  );
}
