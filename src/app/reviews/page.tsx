import type { Metadata } from "next";
import Link from "next/link";
import { DisclosureStrip } from "@/components/DisclosureStrip";
import { RichText } from "@/components/RichText";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { REVIEW_GROUPS, REVIEWS_INTRO, REVIEWS_LEDE } from "@/content/pages";
import { REVIEWS_INTRO_EXTRA, REVIEWS_META } from "@/content/thickening";
import { articleJsonLd, itemListJsonLd } from "@/lib/jsonld";
import { getAllLive } from "@/lib/creators/live";
import { photoAlt, photos } from "@/lib/photos";
import {
  ALTERNATIVES_PATH,
  displayName,
  productBySlug,
  REVIEW_SLUGS,
  reviewHref,
} from "@/lib/products";
import { pageUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Bike lock reviews",
  description: REVIEWS_META,
  alternates: { canonical: pageUrl("/reviews") },
  openGraph: {
    title: "Bike lock reviews · Lock Desk",
    description: REVIEWS_META,
    url: pageUrl("/reviews"),
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Lock Desk — UK bike lock comparisons",
      },
    ],
  },
};

const GROUPS = REVIEW_GROUPS;


/** Hourly ISR so prices and image URLs refresh well inside the 24-hour licence limit. */
export const revalidate = 3600;

export default async function ReviewsIndexPage() {
  const live = await getAllLive();
  const items = REVIEW_SLUGS.map((slug) => productBySlug(slug)!).filter(Boolean);

  return (
    <>
      <JsonLd
        data={[
          articleJsonLd({
            title: "Bike lock reviews",
            description: REVIEWS_META,
            path: "/reviews",
          }),
          itemListJsonLd(
            items.map((p) => ({
              name: displayName(p),
              path: reviewHref(p) ?? "/reviews",
            })),
          ),
        ]}
      />
      <PageHero
        image={photos.commute}
        alt={photoAlt.commute}
        kicker="Reviews"
        title="Bike lock reviews"
        lede={REVIEWS_LEDE}
        overlay
      />
      <article className="prose wrap tight">
        <DisclosureStrip />
        <p className="meta">Last checked: {site.lastChecked}. We re-check grades and key specs whenever we refresh a review.</p>
        {REVIEWS_INTRO.map((p) => (
          <p key={p}>
            <RichText text={p} />
          </p>
        ))}
        <p>
          <RichText text={REVIEWS_INTRO_EXTRA} />
        </p>
        <p className="alt-chip">
          If you’ve come here for{" "}
          <Link href={ALTERNATIVES_PATH}>alternatives to the New York Mini</Link>, that page is
          separate from this index.
        </p>
        {GROUPS.map((group) => (
          <section className="card-group" key={group.title}>
            <h2>{group.title}</h2>
            <p className="measure">{group.blurb}</p>
            <div className="reviewed-list">
              {group.slugs.map((slug) => {
                const product = productBySlug(slug);
                return product ? <ProductCard key={product.asin} product={product} live={live[product.asin] ?? null} /> : null;
              })}
            </div>
          </section>
        ))}
        <p>
          If you haven’t measured your stand yet, start with{" "}
          <Link href="/guide">how to choose</Link>. Job guides:{" "}
          <Link href="/for/commuting">commuting</Link> ·{" "}
          <Link href="/for/insurance">insurance</Link>. Comparisons:{" "}
          <Link href="/vs/evolution-mini-7-vs-d1000">Mini-7 vs D1000</Link> ·{" "}
          <Link href="/vs/d1000-vs-dx1000">D1000 vs DX1000</Link> ·{" "}
          <Link href="/vs/d-lock-vs-chain">D-lock vs chain</Link>.
        </p>
      </article>
    </>
  );
}
