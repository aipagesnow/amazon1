import type { Metadata } from "next";
import { BoltGuideProductImages } from "@/components/BoltGuideProductImages";
import { GapPage, gapMetadata } from "@/components/GapPage";
import {
  BOLT_DIRECT,
  BOLT_FAQS,
  BOLT_H1,
  BOLT_IMAGE_AFTER_H2,
  BOLT_IMAGE_ASINS,
  BOLT_META,
  BOLT_PATH,
  BOLT_SECTIONS,
  BOLT_TITLE,
} from "@/content/gap-pages-bolt";
import { photoAlt, photos } from "@/lib/photos";
import { pageUrl } from "@/lib/site";

/** Hourly ISR so the Amazon API image URLs refresh well inside the 24-hour licence limit. */
export const revalidate = 3600;

export const metadata: Metadata = gapMetadata(BOLT_PATH, BOLT_TITLE, BOLT_META, pageUrl(BOLT_PATH));

export default function BoltCutterResistantLocksPage() {
  return (
    <GapPage
      path={BOLT_PATH}
      title={BOLT_TITLE}
      h1={BOLT_H1}
      meta={BOLT_META}
      kicker="Guide"
      image={photos.fit}
      alt={photoAlt.fit}
      direct={BOLT_DIRECT}
      sections={BOLT_SECTIONS}
      boldSections
      richDirect
      insertAfter={{ h2: BOLT_IMAGE_AFTER_H2, node: <BoltGuideProductImages asins={BOLT_IMAGE_ASINS} /> }}
      faqs={BOLT_FAQS}
    />
  );
}
