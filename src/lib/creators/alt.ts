import { displayName, Product } from "@/lib/products";

/** Editorial alt text built from our own product data, never the Amazon title. */
const OVERRIDES: Record<string, string> = {
  "oxford-grinder-s1": "Oxford Grinder S1 D-lock with a 14 mm shackle and a carry bracket.",
};

export function mediaAlt(product: Product): string {
  const override = OVERRIDES[product.slug];
  if (override) return override;
  const type = product.specs?.type ?? "lock";
  return `${displayName(product)} ${type}.`;
}
