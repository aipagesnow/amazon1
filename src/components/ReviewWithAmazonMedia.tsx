/**
 * Review layout with the Creators API packshot. Falls back to the original layout when there is no live data.
 * Copy and structure are identical to ReviewArticle (diffed); only the media block and the API money link are added.
 */
import Link from "next/link";
import { DisclosureStrip } from "@/components/DisclosureStrip";
import { GradeStamp } from "@/components/GradeStamp";
import { PageHero } from "@/components/PageHero";
import { RichText } from "@/components/RichText";
import { AmazonCta, AmazonProductMedia } from "@/components/AmazonProductMedia";
import { SeeOnAmazon } from "@/components/SeeOnAmazon";
import type { ProductLive } from "@/lib/creators/types";
import { SpecFigures, SpecTable } from "@/components/SpecTable";
import { ReviewCopy } from "@/content/editorial";
import { reviewBanner } from "@/lib/photos";
import { REVIEW_RELATED_WELLS } from "@/content/thickening";
import { REVIEW_GUIDES } from "@/content/review-guides";
import {
  displayName,
  Product,
  productBySlug,
  REVIEW_SLUGS,
  reviewHref,
  shortName,
} from "@/lib/products";
import { isOnAmazonUk } from "@/lib/amazon";
import { site } from "@/lib/site";
import {
  SOLD_SECURE_APPROVED_SEARCH,
  soldSecureSearchHint,
} from "@/lib/sold-secure";

function AltCard({ slug, why, kicker }: { slug: string; why: string; kicker: string }) {
  const product = productBySlug(slug);
  if (!product) return null;
  const href = reviewHref(product);
  return (
    <article className="alt-card">
      <p className="kicker">{kicker}</p>
      <h3>{href ? <Link href={href}>{displayName(product)}</Link> : displayName(product)}</h3>
      <p>{why}</p>
      {href ? (
        <p>
          <Link href={href} className="primary-link">
            Read the review
          </Link>
        </p>
      ) : (
        <p className="meta">We don’t have a full review of this lock yet.</p>
      )}
      <SeeOnAmazon asin={product.asin} className="see-on-amazon" />
    </article>
  );
}

function ReviewNav({ slug }: { slug: string }) {
  const index = (REVIEW_SLUGS as readonly string[]).indexOf(slug);
  const prev = index > 0 ? productBySlug(REVIEW_SLUGS[index - 1]) : null;
  const next =
    index >= 0 && index < REVIEW_SLUGS.length - 1
      ? productBySlug(REVIEW_SLUGS[index + 1])
      : null;
  if (!prev && !next) return null;
  return (
    <nav className="review-nav" aria-label="Other reviews">
      <div>
        {prev ? (
          <Link href={`/reviews/${prev.slug}`}>
            <p className="kicker">Previous</p>
            <h3>{displayName(prev)}</h3>
          </Link>
        ) : null}
      </div>
      <div className="next">
        {next ? (
          <Link href={`/reviews/${next.slug}`}>
            <p className="kicker">Next</p>
            <h3>{displayName(next)}</h3>
          </Link>
        ) : null}
      </div>
    </nav>
  );
}

/**
 * Option: every review with a live Amazon UK listing gets the CTA in the hero, so the first
 * "See on Amazon" button sits on the first phone screen. Layout only: no copy changes.
 * (Before this option only four reviews with GSC clicks but no Amazon clicks used the hero CTA.)
 */
const HERO_CTA_SLUGS = new Set<string>(REVIEW_SLUGS);

export function ReviewWithAmazonMedia({
  product,
  copy,
  directAnswer,
  live,
  mediaAlt,
}: {
  product: Product;
  copy: ReviewCopy;
  directAnswer?: string;
  live: ProductLive | null;
  mediaAlt: string;
}) {
  const related = copy.relatedWell ?? REVIEW_RELATED_WELLS[product.slug];
  const art = reviewBanner(product.slug);
  const isChain = (product.specs?.type ?? "").toLowerCase().includes("chain");
  const vsHref = isChain
    ? "/vs/d-lock-vs-chain"
    : product.slug === "hiplok-d1000" || product.slug === "hiplok-dx1000"
      ? "/vs/d1000-vs-dx1000"
      : product.slug === "kryptonite-evolution-mini-7"
        ? "/vs/evolution-mini-7-vs-d1000"
        : "/vs/d-lock-vs-chain";
  const vsLabel =
    vsHref === "/vs/d-lock-vs-chain"
      ? "D-lock vs chain"
      : vsHref === "/vs/d1000-vs-dx1000"
        ? "D1000 vs DX1000"
        : "Mini-7 vs D1000";
  const lead = copy.body[0];
  const headed = copy.subheads.map((heading, i) => ({
    heading,
    text: copy.body[i + 1],
  }));
  const rest = copy.body.slice(copy.subheads.length + 1);
  const heroCta = HERO_CTA_SLUGS.has(product.slug) && isOnAmazonUk(product.asin);
  const guide = REVIEW_GUIDES[product.slug];

  return (
    <article>
      <PageHero
        image={art.src}
        illustrative
        alt={art.alt}
        kicker={`${product.brand} · ${product.specs?.type ?? "Lock"}`}
        title={product.slug === "abus-granit-xplus-540" ? "ABUS Granit X Plus 540" : displayName(product)}
        lede={copy.hook}
        overlay
      >
        <p className="stamp-row">
          <GradeStamp grade={product.specs?.soldSecurePedal} label={copy.stamp} />
        </p>
        {heroCta ? (
          <div className="hero-amazon-cta">
            <DisclosureStrip className="disclosure disclosure-subtle hero-disclosure" />
            <AmazonCta asin={product.asin} live={live} className="btn-amazon" />
          </div>
        ) : null}
        <p className="job-line">{copy.job}</p>
      </PageHero>

      <div className="wrap prose tight">
        {heroCta ? null : <DisclosureStrip />}
        <p className="meta">Last checked: {product.lastChecked ?? site.lastChecked}.</p>
        <p className="meta">
          <Link href={site.authorHref}>{site.authorLine}</Link>
        </p>
        {directAnswer ? (
          <p className="direct-answer">{directAnswer}</p>
        ) : null}
        <div className={live && !live.isDead ? "amazon-review-lead" : undefined}>
          {live && !live.isDead ? (
            <AmazonProductMedia
              live={live}
              alt={mediaAlt}
              asin={product.asin}
            />
          ) : null}
          <div className="desk-verdict">
            <h2>Verdict</h2>
            <p>{copy.verdict}</p>
            <p className="meta">
              If you’re still matching grade, fit and carry, start with{" "}
              <Link href="/guide">how to choose a bike lock</Link>.
            </p>
            <AmazonCta asin={product.asin} live={live} className="btn-amazon" />
          </div>
        </div>

        <SpecFigures product={product} />

        <div className="grid-2">
          <div className="panel">
            <h3>Who this suits</h3>
            <ul>
              {copy.bestFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="panel">
            <h3>Less suitable if</h3>
            <ul>
              {copy.skipIf.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {lead ? <p><RichText text={lead} /></p> : null}
        {headed.map((section) =>
          section.text ? (
            <section key={section.heading}>
              <h3>{section.heading}</h3>
              <p><RichText text={section.text} /></p>
            </section>
          ) : null,
        )}
        {rest.map((paragraph) => (
          <p key={paragraph}><RichText text={paragraph} /></p>
        ))}

        {guide?.sections.map((section) => (
          <section key={section.heading} className="review-guide-section">
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>
                <RichText text={paragraph} />
              </p>
            ))}
            {section.bullets?.length ? (
              <ul>
                {section.bullets.map((bullet) => (
                  <li key={bullet}>
                    <RichText text={bullet} />
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}

        {guide ? null : (
        <>
        <div className="goodbad">
          <div>
            <h3>What works well</h3>
            <ul>
              {copy.good.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>What to watch for</h3>
            <ul>
              {copy.bad.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="change-note">
          <h3>One thing we’d change</h3>
          <p>{copy.change}</p>
        </div>
        </>
        )}

        <h2>The numbers</h2>
        <p>
          The weights, grades and sizes below come from the maker and from Sold Secure. If a
          figure’s missing, we’d rather leave the cell blank than guess.
        </p>
        <SpecTable product={product} />
        <p className="meta">
          It’s worth confirming the grade on Sold Secure’s{" "}
          <a
            href={SOLD_SECURE_APPROVED_SEARCH}
            target="_blank"
            rel="noopener noreferrer"
          >
            approved product search
          </a>{" "}
          before you buy. {soldSecureSearchHint(product.brand, shortName(product))}.
        </p>

        <h2>Other options</h2>
        <div className="alt-grid">
          <AltCard slug={copy.altBest} why={copy.altBestWhy} kicker="Another option" />
          <AltCard slug={copy.altSecond} why={copy.altSecondWhy} kicker="Also worth a look" />
        </div>

        {related ? (
          <aside className="chooser">
            <p className="kicker">Related</p>
            <h3>
              <Link href={related.href}>{related.title}</Link>
            </h3>
            <p>{related.blurb}</p>
          </aside>
        ) : null}

        <h2>Common questions</h2>
        <div className="faq-list">
          {copy.faqs.map((faq) => (
            <div className="faq-item" key={faq.q}>
              <h3>{faq.q}</h3>
              <p>
                <RichText text={faq.a} />
              </p>
            </div>
          ))}
        </div>

        <p>
          If you haven’t measured your stand yet, start with{" "}
          <Link href="/guide">how to choose a bike lock</Link>. You can compare the shortlist on{" "}
          <Link href="/best">best bike locks UK</Link>, or read{" "}
          <Link href={vsHref}>{vsLabel}</Link>. For the differences between lock types, see{" "}
          <Link href="/guide/bike-lock-types">bike lock types explained</Link>
          {isChain ? null : (
            <>
              , and for sizing, see{" "}
              <Link href="/guide/shackle-size-lock-security">shackle size and lock security</Link>
            </>
          )}
          . For how the research is put together, see{" "}
          <Link href="/method">how we research</Link>.
        </p>

        {guide ? (
          <div className="change-note review-summary">
            <h3>In short</h3>
            <p>
              <RichText text={guide.summary} />
            </p>
          </div>
        ) : null}

        <div className="review-close">
          <p>Prices and stock on Amazon can change, so it’s worth a check on the day you click through.</p>
          <Link href="/reviews" className="primary-link">
            All reviews
          </Link>
        </div>

        <ReviewNav slug={product.slug} />
      </div>

      <div className="review-sticky">
        <span className="sticky-name">{displayName(product)}</span>
        <GradeStamp grade={product.specs?.soldSecurePedal} label={copy.stamp} />
        <AmazonCta asin={product.asin} live={live} className="btn-amazon" />
      </div>
    </article>
  );
}
