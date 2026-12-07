import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ReviewWithAmazonMedia } from "@/components/ReviewWithAmazonMedia";
import { reviewCopy } from "@/content/editorial";
import { REVIEW_DIRECT_ANSWERS, REVIEW_META_OVERRIDES, REVIEW_TITLE_OVERRIDES } from "@/content/thickening";
import { getLiveProduct } from "@/lib/creators/live";
import { articleJsonLd, faqJsonLd } from "@/lib/jsonld";
import { displayName, productBySlug } from "@/lib/products";
import { pageUrl } from "@/lib/site";

const SLUG = "oxford-grinder-s1";

/** Hourly ISR so prices and image URLs refresh well inside the 24-hour licence limit. */
export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const product = productBySlug(SLUG);
  const copy = reviewCopy[SLUG];
  if (!product || !copy) return {};
  const title = REVIEW_TITLE_OVERRIDES[SLUG] ?? `${displayName(product)} review`;
  const description = REVIEW_META_OVERRIDES[SLUG] ?? copy.meta;
  const url = pageUrl(`/reviews/${product.slug}`);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} · Lock Desk`,
      description,
      url,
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
}

export default async function OxfordGrinderS1ReviewPage() {
  const product = productBySlug(SLUG);
  const copy = reviewCopy[SLUG];
  if (!product || !copy) notFound();

  const title = REVIEW_TITLE_OVERRIDES[SLUG] ?? `${displayName(product)} review`;
  const live = await getLiveProduct(product.asin);

  return (
    <>
      <link rel="preconnect" href="https://m.media-amazon.com" />
      <JsonLd
        data={[
          articleJsonLd({
            title,
            description: REVIEW_META_OVERRIDES[SLUG] ?? copy.meta,
            path: `/reviews/${product.slug}`,
          }),
          faqJsonLd(copy.faqs),
        ]}
      />
      <ReviewWithAmazonMedia
        product={product}
        copy={copy}
        directAnswer={REVIEW_DIRECT_ANSWERS[SLUG]}
        live={live}
        mediaAlt="Oxford Grinder S1 D-lock with a 14 mm shackle and a carry bracket"
      />
    </>
  );
}
