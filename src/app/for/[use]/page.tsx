import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DisclosureStrip } from "@/components/DisclosureStrip";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { RichText } from "@/components/RichText";
import { CASES, useOf } from "@/content/pages";
import {
  ANTI_GRINDER_BODY_EXTRA,
  ANTI_GRINDER_META,
  COMMUTE_BODY_EXTRA,
  COMMUTE_META,
  INSURANCE_META,
  INSURANCE_BODY_EXTRA,
} from "@/content/thickening";
import { articleJsonLd, faqJsonLd } from "@/lib/jsonld";
import { getAllLive } from "@/lib/creators/live";
import { photoAlt, photos } from "@/lib/photos";
import { productBySlug } from "@/lib/products";
import { pageUrl } from "@/lib/site";

/** Hourly ISR so prices and image URLs refresh well inside the 24-hour licence limit. */
export const revalidate = 3600;

export function generateStaticParams() {
  return CASES.map((c) => ({ use: c.slug }));
}

type Props = { params: Promise<{ use: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { use } = await params;
  const item = useOf(use);
  if (!item) return {};
  const url = pageUrl(`/for/${item.slug}`);
  const description =
    item.slug === "commuting"
      ? COMMUTE_META
      : item.slug === "anti-grinder"
        ? ANTI_GRINDER_META
        : item.slug === "insurance"
          ? INSURANCE_META
          : item.description;
  return {
    title: item.title,
    description,
    alternates: { canonical: url },
        openGraph: { title: `${item.title} · Lock Desk`, description, url, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Lock Desk — UK bike lock comparisons" }] },
  };
}

export default async function UseCasePage({ params }: Props) {
  const { use } = await params;
  const item = useOf(use);
  if (!item) notFound();
  const products = item.picks.map((slug) => productBySlug(slug)!);
  const live = await getAllLive();

  return (
    <>
      <JsonLd
        data={[
          articleJsonLd({
            title: item.title,
            description: item.description,
            path: `/for/${item.slug}`,
          }),
          faqJsonLd(item.faqs),
        ]}
      />
      <PageHero
        image={
          item.slug === "insurance"
            ? photos.insurance
            : item.slug === "anti-grinder"
              ? photos.pick
              : photos.commute
        }
        alt={
          item.slug === "insurance"
            ? photoAlt.insurance
            : item.slug === "anti-grinder"
              ? photoAlt.pick
              : photoAlt.commute
        }
        kicker="Guide"
        title={item.title}
        lede={item.description}
        overlay
      >
        <DisclosureStrip />
      </PageHero>
      <article className="prose wrap tight">
        {item.directAnswer ? (
          <p className="direct-answer">
            <RichText text={item.directAnswer} />
          </p>
        ) : null}
        {item.fold ? (
          <div className="fold-block">
            <article>
              <p className="kicker">If the policy says Gold</p>
              <p>
                <RichText text={item.fold.gold} />
              </p>
            </article>
            <article>
              <p className="kicker">If the policy says Diamond</p>
              <p>
                <RichText text={item.fold.diamond} />
              </p>
            </article>
          </div>
        ) : null}

        {item.checklist ? (
          <div className="chooser">
            <h3>Checklist</h3>
            <ul>
              {item.checklist.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        ) : null}

        <h2>{item.h2}</h2>
        <div className="cards">
          {products.map((p) => (
            <ProductCard key={p.asin} product={p} live={live[p.asin] ?? null} />
          ))}
        </div>

        <p>
          <strong>Less suitable if:</strong> {item.notFor}
        </p>
        {item.policy?.map((p) => (
          <p key={p}>{p}</p>
        ))}
        {item.records ? <p>{item.records}</p> : null}
        {item.body.map((p) => (
          <p key={p}>
            <RichText text={p} />
          </p>
        ))}
        {(item.slug === "commuting"
          ? COMMUTE_BODY_EXTRA
          : item.slug === "insurance"
            ? INSURANCE_BODY_EXTRA
            : item.slug === "anti-grinder"
              ? ANTI_GRINDER_BODY_EXTRA
              : []
        ).map(
          (p) => (
            <p key={p}>
              <RichText text={p} />
            </p>
          ),
        )}

        <h2>Common questions</h2>
        <div className="faq-list">
          {item.faqs.map((faq) => (
            <div className="faq-item" key={faq.q}>
              <h3>{faq.q}</h3>
              <p>
                <RichText text={faq.a} />
              </p>
            </div>
          ))}
        </div>
        <p>
          <Link href="/guide">How to choose a bike lock</Link> · <Link href="/best">Best of</Link> ·{" "}
          <Link href="/reviews">Reviews</Link> ·{" "}
          <Link href="/vs/evolution-mini-7-vs-d1000">Mini-7 vs D1000</Link> ·{" "}
          <Link href="/vs/d1000-vs-dx1000">D1000 vs DX1000</Link> ·{" "}
          <Link href="/vs/d-lock-vs-chain">D-lock vs chain</Link> ·{" "}
          <Link href="/best/compact-bike-locks-small-flats">Compact locks for flats</Link> ·{" "}
          <Link href="/for/delivery-riders">Delivery riders and e-bikes</Link> ·{" "}
          <Link href="/guide/ground-anchors-flats-car-parks">Ground anchors</Link> ·{" "}
          <Link href="/method">How we research</Link>
        </p>
      </article>
    </>
  );
}
