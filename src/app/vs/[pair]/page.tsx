import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DisclosureStrip } from "@/components/DisclosureStrip";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { RichText } from "@/components/RichText";
import { AmazonThumb, LiveSeeOnAmazon } from "@/components/AmazonProductMedia";
import { getAllLive } from "@/lib/creators/live";
import { mediaAlt } from "@/lib/creators/alt";
import type { ProductLive } from "@/lib/creators/types";
import { CompareTable } from "@/components/SpecTable";
import { pairOf, PAIRS } from "@/content/pages";
import { VS_AFTER_EXTRA } from "@/content/thickening";
import { articleJsonLd, faqJsonLd } from "@/lib/jsonld";
import { photoAlt, photos } from "@/lib/photos";
import { displayName, Product, productBySlug, reviewHref } from "@/lib/products";
import { pageUrl } from "@/lib/site";

/** Hourly ISR so prices and image URLs refresh well inside the 24-hour licence limit. */
export const revalidate = 3600;

export function generateStaticParams() {
  return PAIRS.map((p) => ({ pair: p.slug }));
}

type Props = { params: Promise<{ pair: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pair: slug } = await params;
  const pair = pairOf(slug);
  if (!pair) return {};
  const url = pageUrl(`/vs/${pair.slug}`);
  const documentTitle = pair.documentTitle ?? pair.title;
  return {
    title: documentTitle,
    description: pair.description,
    alternates: { canonical: url },
        openGraph: {
      title: `${documentTitle} · Lock Desk`,
      description: pair.description,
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

function ProductCol({ product, kicker, live }: { product: Product; kicker: string; live: ProductLive | null }) {
  const href = reviewHref(product);
  return (
    <div className="vs-col">
      <p className="kicker">{kicker}</p>
      <h3>{displayName(product)}</h3>
      <AmazonThumb live={live} alt={mediaAlt(product)} />
      {href ? (
        <p>
          <Link href={href} className="primary-link">
            Read the review
          </Link>
        </p>
      ) : null}
      <LiveSeeOnAmazon asin={product.asin} live={live} className="see-on-amazon" />
    </div>
  );
}

export default async function VsPage({ params }: Props) {
  const { pair: slug } = await params;
  const pair = pairOf(slug);
  if (!pair) notFound();
  const a = productBySlug(pair.a)!;
  const b = productBySlug(pair.b)!;
  const live = await getAllLive();

  return (
    <>
      <JsonLd
        data={[
          articleJsonLd({
            title: pair.title,
            description: pair.description,
            path: `/vs/${pair.slug}`,
          }),
          faqJsonLd(pair.faqs),
        ]}
      />
      <PageHero
        image={pair.slug === "d-lock-vs-chain" ? photos.vs : photos.bannerCommute}
        alt={pair.slug === "d-lock-vs-chain" ? photoAlt.vs : photoAlt.bannerCommute}
        kicker="Comparison"
        illustrative
        title={pair.title}
        lede={pair.directAnswer ? undefined : pair.intro}
        overlay
      >
        <DisclosureStrip />
      </PageHero>
      <article className="prose wrap tight">
        {pair.directAnswer ? (
          <>
            <p className="direct-answer">{pair.directAnswer}</p>
            <p className="lede">{pair.intro}</p>
          </>
        ) : null}
        <div className="who-each">
          {pair.whoEach.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <h2>Side by side</h2>
        <CompareTable
          products={[a, b]}
          leadWithAntiGrinder={pair.leadWithAntiGrinder}
          caption={pair.tableNote}
        />
        {pair.afterTable.map((paragraph) => (
          <p key={paragraph}>
            <RichText text={paragraph} />
          </p>
        ))}
        {VS_AFTER_EXTRA[pair.slug] ? (
          <p>
            <RichText text={VS_AFTER_EXTRA[pair.slug]} />
          </p>
        ) : null}
        {pair.slug === "d-lock-vs-chain" ? (
          <p>
            Weighing up cable and folding locks too? See{" "}
            <Link href="/guide/bike-lock-types">bike lock types explained</Link>, or{" "}
            <Link href="/guide/cable-locks">when a cable lock is enough</Link>.
          </p>
        ) : null}
        {pair.slug === "d1000-vs-dx1000" ? (
          <p>
            For how locking area and shackle thickness relate to the grade, see{" "}
            <Link href="/guide/shackle-size-lock-security">shackle size and lock security</Link>.
          </p>
        ) : null}
        <h2>Read the reviews</h2>
        <div className="vs-split">
          <ProductCol product={a} kicker={a.specs?.type ?? "Lock"} live={live[a.asin] ?? null} />
          <ProductCol product={b} kicker={b.specs?.type ?? "Lock"} live={live[b.asin] ?? null} />
        </div>
        {pair.slug === "d-lock-vs-chain" ? (
          <>
            <h2>Are D-locks better than chains?</h2>
            <p>
              Not as a class, no. We’d carry a D-lock to the station and leave the chain at home.
              The Mini-7 is 1.61 kg and Gold, with a frame mount, so it’s the one you’ll actually
              take. The 1410 is 4.9 kg, and it’s the one with the reach when a D-lock won’t close.
              Grade, and whether you’ll use it, matter more than the shape.
            </p>
          </>
        ) : null}
        <h2>Common questions</h2>
        <div className="faq-list">
          {pair.faqs.map((faq) => (
            <div className="faq-item" key={faq.q}>
              <h3>{faq.q}</h3>
              <p>
                <RichText text={faq.a} />
              </p>
            </div>
          ))}
        </div>
        <p>
          <Link href="/guide">How to choose</Link> · <Link href="/best">Best of</Link> ·{" "}
          <Link href="/for/commuting">Commuting</Link> ·{" "}
          <Link href="/for/insurance">Insurance</Link> ·{" "}
          <Link href="/reviews">Reviews</Link>
        </p>
      </article>
    </>
  );
}
