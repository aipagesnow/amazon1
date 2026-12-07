# Image provenance & Associates compliance

**Purpose:** Associates-safe image policy for Lock Desk (lockdesk.co.uk).

## What we use
Locally hosted editorial/lifestyle scene images under `public/images/` (12 WebP files). Reviews and related pages use **shared editorial scene banners** mapped in `src/lib/photos.ts` (`reviewBanner` / `typePhoto`) — not brand packshots, except on the opted-in review below. Scene banners are served from this site only.

On **`/reviews/oxford-grinder-s1` only**, the product packshot, live price and money link come from the Amazon Creators API (UK). The browser hotlinks the image URLs Amazon returns on `https://m.media-amazon.com/images/I/…`. Those URLs are not downloaded, copied into `/public`, or run through the Next/Vercel image optimiser (`next/image` is used with `unoptimized` and a pass-through loader). Only the small/medium/large URLs from the API are used — the `_SLxxx_` suffix is not rewritten. Images sit in a square box on a white background with `object-fit: contain` (no crop, cover, filters, overlays or text on the image). Alt text uses our editorial product name, not Amazon’s title.

Open Graph and JSON-LD images stay on the local site assets. Amazon image URLs are not used in OG tags or JSON-LD.

## What we do not use
- Amazon CDN or scraped Amazon listing photos on any page that is not explicitly opted in
- Amazon logos, smile marks, or wordmarks as site branding
- Per-product Amazon packshots on locked or shared review chrome (`ProductCard`, `LockTile`, `ReviewArticle`)
- Amazon star ratings or review counts (the Creators API has no CustomerReviews resource we can use)

## Disclosure & links
Affiliate outbound links use **See on Amazon** (or equivalent) with `rel="nofollow sponsored"`. The Associates tag lives in env (`AMAZON_ASSOCIATE_TAG`), never in git. On the opted-in review, money buttons next to API content use the API `detailPageURL` unchanged. If the API is down, those buttons fall back to the existing tagged `/dp/ASIN?tag=` link.

Live prices, when shown, refresh at least hourly, carry an “as of” time in GMT, and include Amazon’s required price disclaimer behind “Details”.

## Note
Photos are illustrative/editorial for the bike-lock niche (UK street, station, and fit scenes), except the opted-in Amazon packshot described above. Scene banners are not claimed as Amazon-owned assets, and they are not hands-on lab or packshot photography unless the page copy says otherwise.

## Amazon product images (Creators API, UK)

Every review, the hub, /best, the compact/delivery/anchor/cable guides, /for/* and /vs/* now use the Creators API packshot and price where the ASIN is accessible. One batched GetItems per hour (cached 1h, dropped after 23h). Hotlinked from m.media-amazon.com with a native img, no optimiser, no crop. Money buttons use the API detailPageURL unchanged. Fallback is the old tagged /dp/ASIN link with no image. Litelok X1 is skipped on purpose (its ASIN now returns a Moto listing).
