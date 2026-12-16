import Link from "next/link";
import { SeeOnAmazon } from "@/components/SeeOnAmazon";
import { amazonUrl, isOnAmazonUk } from "@/lib/amazon";
import { getLiveProduct } from "@/lib/creators/live";
import { displayName, productByAsin, reviewHref } from "@/lib/products";

/**
 * Product images for /guide/bolt-cutter-resistant-locks only (16 Dec 2026).
 * Images come only from the Amazon Creators API (UK). If the API returns no image for a
 * lock, that lock is shown without an image. No captions: alt text only, nothing on the image.
 */
export async function BoltGuideProductImages({ asins }: { asins: readonly string[] }) {
  const items = await Promise.all(
    asins.map(async (asin) => {
      const product = productByAsin(asin)!;
      const live = await getLiveProduct(asin);
      const image = live && !live.isDead ? live.image?.large ?? live.image?.medium ?? live.image?.small ?? null : null;
      const srcSet =
        live && image
          ? [
              live.image?.small ? live.image.small.url + " " + live.image.small.width + "w" : null,
              live.image?.medium ? live.image.medium.url + " " + live.image.medium.width + "w" : null,
              live.image?.large ? live.image.large.url + " " + live.image.large.width + "w" : null,
            ]
              .filter(Boolean)
              .join(", ")
          : "";
      const href = isOnAmazonUk(asin) ? live?.detailPageUrl || amazonUrl(asin) : null;
      return { asin, product, image, srcSet, href };
    }),
  );

  return (
    <div className="bolt-products">
      {items.map(({ asin, product, image, srcSet, href }) => {
        const name = displayName(product);
        const review = reviewHref(product);
        const alt = name + " " + (product.specs?.type ?? "lock");
        const img = image ? (
          <img
            src={image.url}
            alt={alt}
            width={image.width}
            height={image.height}
            srcSet={srcSet || undefined}
            sizes="(max-width: 719px) 240px, 260px"
            loading="lazy"
            decoding="async"
          />
        ) : null;
        return (
          <div className="bolt-product" key={asin}>
            {img ? (
              <div className="bolt-product-frame">
                {/* Native img: hotlink Amazon's own API image URLs only, never the Next/Vercel optimiser. */}
                {href ? (
                  <a href={href} rel="nofollow sponsored noopener" target="_blank" className="amazon-image-link">
                    {img}
                  </a>
                ) : (
                  img
                )}
              </div>
            ) : null}
            <p className="bolt-product-links">
              {img ? null : (
                <>
                  {review ? <Link href={review}>{name}</Link> : name}
                  {" · "}
                </>
              )}
              <SeeOnAmazon asin={asin} variant="text" label="See on Amazon" />
            </p>
          </div>
        );
      })}
    </div>
  );
}
