import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ReviewWithAmazonMedia } from "@/components/ReviewWithAmazonMedia";
import { reviewCopy } from "@/content/editorial";
import { REVIEW_DIRECT_ANSWERS, REVIEW_META_OVERRIDES, REVIEW_TITLE_OVERRIDES } from "@/content/thickening";
import { getLiveProduct } from "@/lib/creators/live";
import { mediaAlt } from "@/lib/creators/alt";
import { articleJsonLd, faqJsonLd } from "@/lib/jsonld";
import { displayName, productBySlug, REVIEW_SLUGS } from "@/lib/products";
import { pageUrl } from "@/lib/site";

/** Hourly ISR so prices and image URLs refresh well inside the 24-hour licence limit. */
export const revalidate = 3600;

export function generateStaticParams() {
  return REVIEW_SLUGS.map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = productBySlug(slug);
  const copy = reviewCopy[slug];
  if (!product || !copy) return {};
  const title = REVIEW_TITLE_OVERRIDES[slug] ?? `${displayName(product)} review`;
  const description = REVIEW_META_OVERRIDES[slug] ?? copy.meta;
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

export default async function ReviewPage({ params }: Props) {
  const { slug } = await params;
  const product = productBySlug(slug);
  const copy = reviewCopy[slug];
  if (!product || !copy) notFound();

  const title = REVIEW_TITLE_OVERRIDES[slug] ?? `${displayName(product)} review`;
  const live = await getLiveProduct(product.asin);
  return (
    <>
      {live && !live.isDead ? <link rel="preconnect" href="https://m.media-amazon.com" /> : null}
      <JsonLd
        data={[
          articleJsonLd({
            title,
            description: REVIEW_META_OVERRIDES[slug] ?? copy.meta,
            path: `/reviews/${product.slug}`,
          }),
          faqJsonLd(copy.faqs),
        ]}
      />
      <ReviewWithAmazonMedia
        product={product}
        copy={copy}
        directAnswer={REVIEW_DIRECT_ANSWERS[slug]}
        live={live}
        mediaAlt={mediaAlt(product)}
      />
    </>
  );
}
