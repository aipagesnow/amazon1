import { LockTile } from "@/components/LockTile";
import type { ProductLive } from "@/lib/creators/types";
import { Product } from "@/lib/products";

export function ProductCard({ product, live = null }: { product: Product; live?: ProductLive | null }) {
  return <LockTile product={product} live={live} />;
}
