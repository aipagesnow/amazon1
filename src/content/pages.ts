export const BEST_VERDICTS: Record<string, { bestFor: string; caveat: string }> = {
  B0BLT59NFJ: {
    bestFor: "Spec shortlist pick for Diamond on ordinary bikes and e-bikes (1.7kg, 101 × 197 mm) when a bike listing is back.",
    caveat: "Not currently available on Amazon UK. See Pitbull STD 8003 or D1000 if you need a buyable Diamond option now.",
  },
  B074K6KSY5: {
    bestFor: "The straightforward choice for a weekday commute when Gold is enough. It has a frame mount and cable and weighs 1.61kg.",
    caveat: "The cable isn’t Sold Secure approved.",
  },
  B0D77XJR4Z: {
    bestFor: "For busy streets — but only after you’ve measured the stand and confirmed the compact shackle will close.",
    caveat: "The 92 × 155 mm shackle is tight, and there’s no clip listed.",
  },
  B0944HG7MK: {
    bestFor: "Useful when a compact D-lock won’t reach around the stand and you still want Diamond for an ordinary bike.",
    caveat: "For e-bikes, Sold Secure lists it as Gold, not Diamond.",
  },
  B073W8N26F: {
    bestFor: "The 4.9kg weight makes this much more suitable for use at home than for a daily commute.",
    caveat: "At 4.9kg it’s too heavy for a daily commute.",
  },
  B01A6ZRMEK: {
    bestFor: "Sold Secure Pedal Cycle Diamond on the official listing, with a frame mount in the box, at 1.44kg — a Diamond option you can open on Amazon UK today.",
    caveat: "Amazon UK’s title still says Gold; trust Sold Secure and the marking on the lock you receive. No powered/e-bike grade on our records, and no cable.",
  },
  B0BDML8H3N: {
    bestFor: "Gold folding reach on the bike when a Mini won’t close, if you’d rather not leave a chain at home.",
    caveat: "Not Diamond, and heavier than the Mini-7.",
  },
  B0D3RGPXWN: {
    bestFor: "Pedal Cycle Diamond at about 0.97kg when carry weight is the limit and 140 × 85 mm will close.",
    caveat: "Mount sold separately; confirm e-bike grade on Sold Secure.",
  },
};

export type Faq = { q: string; a: string };

export type GuideSection = {
  h2: string;
  paragraphs?: string[];
  bullets?: { lead: string; text: string }[];
};

export const GUIDE_META =
  "How to choose a bike lock in the UK: Sold Secure Gold or Diamond, what your insurance asks for, D-lock or chain, and a weight you will take with you.";

export const GUIDE_LEDE =
  "To choose a bike lock in the UK, check three things before the brand name: the Sold Secure grade your insurance asks for (usually Gold or Diamond), whether the lock will close on the stand you use, and whether it is light enough that you will actually take it with you.";

export const GUIDE_INTRO = [
  "Most people start with a brand they recognise. Then they find the lock will not close on the stand, or the insurer wanted a different grade. It is better to reverse that order.",
  "These reviews are a careful reading of Sold Secure grades and the maker’s specs. We have not taken a grinder to the locks. That is still enough to avoid the usual mistakes.",
];

export const GUIDE_START = [
  "Check the Sold Secure grade your policy asks for — Gold or Diamond — and whether it talks about e-bikes separately.",
  "Measure the stand and the frame tube, then compare that with the space inside the lock.",
  "Pick a weight you will actually take to work. A heavier lock left at home does nothing.",
];

export const GUIDE_SECTIONS: GuideSection[] = [
  {
    h2: "What Sold Secure Gold and Diamond mean",
    paragraphs: [
      "Sold Secure is the UK group that tests bike locks. Locks are graded Bronze, Silver, Gold, and Diamond. Gold is still what a lot of household cycle insurance asks for. Diamond is the next step up. Neither grade means the lock cannot be cut. Diamond is tested against a tougher set of tools than Gold. It is not a promise that a thief with a battery grinder will walk away.",
      "There is a separate Sold Secure test for e-bikes. A lock can be Diamond for an ordinary bike and only Gold for an e-bike. That split matters if your policy names the e-bike grade. The ABUS Granit XPlus 540 is the example on these pages: Diamond for ordinary bikes, Gold for e-bikes.",
      "Treat lines such as “20× more resistant” as advertising unless an independent grade is marked on the lock. If you are shopping locks sold against angle grinders, read [what to look for in an anti-grinder bike lock](/for/anti-grinder). After this page, read [best bike lock for insurance](/for/insurance). We do not keep a live list of which insurers accept which models. Those lists change, and we are not selling you a policy.",
    ],
  },
  {
    h2: "The cable in the box is usually not graded",
    paragraphs: [
      "Plenty of Gold D-locks come with a loop cable. On Kryptonite’s Evolution Mini-7, that cable is not part of the Sold Secure approval. Use it to hold a quick-release front wheel to the frame if you need to. Do not treat it as a second Gold lock, and do not lock the bike to the stand with the cable alone.",
      "If a product photo makes the whole kit look approved, ignore the photo. The D-lock is the graded product. The cable is a useful extra.",
    ],
  },
  {
    h2: "Will the lock close on your stand?",
    paragraphs: [
      "A compact D-lock that will not close around the stand does not protect the bike. The figure that matters is the locking area: the space inside the shackle. Compare that with the post plus the tube of your frame. Measuring the stand is more useful than choosing by brand.",
      "Longer shackles close more easily. The [ABUS Granit XPlus 540](/reviews/abus-granit-xplus-540) here is 300 mm; the OnGuard Pitbull LS is 115 × 292 mm. Both will take posts that a Mini cannot. The trade-off is extra room for a thief’s tool. Tight Minis — the Hiplok D1000 is 92 × 155 mm — are awkward on fat tyres, cargo frames, and some UK street furniture. The [Hiplok DX1000](/reviews/hiplok-dx1000) (112 × 205 mm) is the larger Hiplok if that compact hole is the problem. If you already know a compact lock fails on your rack, look at the LS, the 540, the Bordo 6500K if Gold and folding reach will do, or a chain you leave at home.",
    ],
  },
  {
    h2: "Will you actually carry it?",
    paragraphs: [
      "The lock you leave at home does not protect the bike at the station. Weight, and whether it clips to the frame, decide whether you take it every day.",
      "Among the locks we reviewed, the lightest Diamond D-lock is the [Seatylock Mason 140](/reviews/seatylock-mason-140) at about 0.97kg (mount sold separately). The clipped options sit next — the [Pitbull STD](/reviews/onguard-pitbull-std-8003) at 1.44kg and the [Evolution Mini-7](/reviews/kryptonite-evolution-mini-7) at 1.61kg — while bag-carry Diamond locks such as the Litelok X1 (1.7kg) and the D1000 (1.93kg) run heavier, and the Bordo 6500K, DX1000, and New York 1410 chain climb from 2.47kg up to 4.9kg. If 1.6kg already feels like too much, a 2kg lock with a tougher-sounding name will not help.",
      "A lock that clips to the frame is the one you are most likely to have with you every morning. If the box does not include a clip, budget for one, or be honest that you will carry it in a bag.",
    ],
  },
  {
    h2: "D-lock or chain",
    paragraphs: [
      "A D-lock — sometimes sold as a U-lock — is for a tight stand on a commute. A chain is for extra reach: home, a ground anchor, two bikes, or a post a compact D-lock cannot close around. A folding lock sits between those jobs: the Bordo 6500K is Sold Secure Gold, 120 cm, with an SH bracket, when you need Mini-7 grade and more reach than a rigid shackle, on the bike. [D-lock vs chain](/vs/d-lock-vs-chain) is the longer comparison.",
      "Many careful riders use both, and only carry the D-lock. That is a practical setup: Gold or Diamond on the bike for the station, and a heavy chain left where the bike is stored overnight. A 4.9kg chain is too heavy for a daily commute. Most people will stop carrying it after a few days.",
    ],
  },
  {
    h2: "How to lock the bike",
    paragraphs: [
      "Lock the frame to the stand. If the shackle will also take the rear wheel, do that. Do not lock a quick-release wheel to the stand and leave the frame free — the rest of the bike walks away.",
      "Fill the shackle as much as you reasonably can. Slack in a D-lock or a chain gives a thief room to get a tool in. Check the stand itself is bolted down. A Gold lock on a loose hoop is only as good as the hoop.",
      "At home, lock through the frame to something that does not move — a ground anchor if the policy asks for one, not a wooden fence post. Looping a chain twice can take up slack. It does not change the Sold Secure grade, and it does not turn a lamp-post into an approved anchor.",
    ],
  },
  {
    h2: "Which specs you can ignore",
    bullets: [
      {
        lead: "Anti-grinder marketing",
        text: "matters less if you park in sight for ten minutes and Gold already meets the policy. Carry the compact D-lock.",
      },
      {
        lead: "Compact “Mini” locks",
        text: "will not close on every fat lamp-post. Measure, then look at the Pitbull LS, the ABUS 540, the Bordo 6500K if Gold is enough, or a chain at home.",
      },
      {
        lead: "E-bike Diamond",
        text: "is unnecessary if you ride an ordinary bike and the policy only names Gold.",
      },
      {
        lead: "A 4.9kg chain",
        text: "is much more suitable for use at home than for a daily commute.",
      },
    ],
  },
  {
    h2: "Common mistakes",
    bullets: [
      {
        lead: "Locking a wheel and leaving the frame open.",
        text: "The frame is what you need to take home. A quick-release wheel is replaceable; the bike is not.",
      },
      {
        lead: "Trusting the cable as if it were Gold.",
        text: "The cable is usually ungraded. Use it for a wheel, not as the lock.",
      },
      {
        lead: "Buying Diamond, then leaving it at home.",
        text: "A Gold lock you take with you protects the bike. A Diamond lock left at home does not.",
      },
      {
        lead: "Never checking the insurer’s approved-lock list.",
        text: "A Sold Secure badge is required on many policies. Being on that insurer’s list is a separate check.",
      },
    ],
  },
];

export const GUIDE_CHOOSER_INTRO =
  "A short match of situation to the locks we have reviewed. Measure the stand before you buy a compact D-lock.";

export const GUIDE_CHOOSER: { situation: string; slug: string; name: string; why: string }[] = [
  {
    situation: "Weekday commute, Gold is enough, you want a frame clip and a cable",
    slug: "kryptonite-evolution-mini-7",
    name: "Kryptonite Evolution Mini-7",
    why: "The straightforward choice for a weekday commute when Gold is enough. It has a frame mount and cable and weighs 1.61kg. The cable is not Gold.",
  },
  {
    situation: "Higher-value bike, public stands, you will carry about 1.7kg",
    slug: "litelok-x1",
    name: "Litelok X1",
    why: "When the policy names Diamond and you still need a weekday carry, start here. Locking area 101 × 197 mm.",
  },
  {
    situation: "Pedal Cycle Diamond required, and about 0.97kg is the carry you will keep using",
    slug: "seatylock-mason-140",
    name: "Seatylock Mason 140",
    why: "Lightest published Diamond D-lock in this set. Measure 140 × 85 mm; mount sold separately; confirm e-bike grade on Sold Secure.",
  },
  {
    situation: "Known theft hotspot, you have measured a compact shackle",
    slug: "hiplok-d1000",
    name: "Hiplok D1000",
    why: "Only after you have measured the stand. Compact 92 × 155 mm shackle, sold as anti-grinder.",
  },
  {
    situation: "Compact D-lock will not close; you still want Diamond for an ordinary bike",
    slug: "abus-granit-xplus-540",
    name: "ABUS Granit XPlus 540",
    why: "The long shackle makes this useful when a compact D-lock will not reach. For e-bikes, the grade is Gold.",
  },
  {
    situation: "Diamond, a normal stand, you want a frame clip",
    slug: "onguard-pitbull-std-8003",
    name: "OnGuard Pitbull STD 8003",
    why: "Diamond with a frame mount in the box. No cable, and no e-bike grade on our records.",
  },
  {
    situation: "Gold is enough, a Mini will not reach, you still want the lock on the bike",
    slug: "abus-bordo-granit-6500k",
    name: "ABUS Bordo 6500K",
    why: "Gold folding reach on the bike when a Mini will not close. Not Diamond.",
  },
  {
    situation: "Home, garden, or a post a D-lock cannot reach",
    slug: "kryptonite-new-york-fahgettaboudit-1410",
    name: "New York 1410 chain",
    why: "The 4.9kg weight makes this much more suitable for use at home than for a daily commute.",
  },
  {
    situation: "Two bikes, or an anchor or post that 100 cm will not reach",
    slug: "kryptonite-new-york-fahgettaboudit-1415",
    name: "New York 1415 chain",
    why: "The 150 cm version of the 1410, with the same Sold Secure grades. At 6.92kg it stays where the bike is stored.",
  },
];

export const GUIDE_FAQS: Faq[] = [
  {
    q: "Is Gold enough, or do I need Diamond?",
    a: "Read the policy you signed. Many UK household cycle policies still name Sold Secure Gold. Some e-bike and high-value policies ask for Diamond, and some name the e-bike grade separately. Check the wording rather than guessing from a product page.",
  },
  {
    q: "Should I buy a D-lock or a chain?",
    a: "A D-lock is the better choice for a tight stand on a commute. A chain is better when you need extra reach at home. Many riders use both and only carry the D-lock. See [D-lock vs chain](/vs/d-lock-vs-chain).",
  },
  {
    q: "How do I know if a Mini will fit my stand?",
    a: "Measure the stand plus the frame tube, then compare that with the locking area. The Evolution Mini-7 is 83 × 178 mm; the D1000 is 92 × 155 mm; the Pitbull STD is 115 × 230 mm. If a compact lock already fails, look at the Pitbull LS (292 mm), the ABUS 540 (300 mm), the Bordo 6500K if Gold folding reach will do, or a chain at home — not a thicker Mini.",
  },
  {
    q: "Does a heavier lock mean a safer bike?",
    a: "Only if you take it with you. The New York Mini is 2.06kg and Gold; the Evolution Mini-7 is 1.61kg and also Gold. Most commuters are better with the lock they will actually carry.",
  },
];

export const HOME_LEDE =
  "We’ll help you pick a lock you’ll still take to work. It’s a small UK comparison of thirteen D-locks and chains: Sold Secure grade, whether it’ll close on your stand, and how heavy it is to carry.";

export const HOME_BRIEFING = {
  grade:
    "Match the Sold Secure grade your policy names — often Gold, sometimes Diamond. Then check the insurer’s approved-lock list; a badge on its own isn’t always enough.",
  fit: "Measure your stand plus your frame before you buy — a Mini won’t close on every post. If a compact shackle already fails on your rack, look at a longer D-lock, a folding lock, or a home chain rather than a thicker Mini.",
  carry:
    "Pick a weight — or a frame clip — you’ll still take out of the house. A heavier Diamond lock left at home protects the bike less than a Gold lock you take every day.",
};

export const HOME_COMMUTE =
  "For most commuters, a Gold compact D-lock with a frame clip works well. Step up to Diamond if the bike is expensive enough that the extra grade matters and you’ll still carry the weight.";

export const HOME_INSURANCE =
  "Match the Sold Secure grade on your policy, then check the insurer’s approved-lock list. A badge on its own isn’t always enough.";

export const HOME_PICK = {
  why: "Sold Secure Diamond for ordinary bikes and e-bikes, sold as anti-angle-grinder, 1.93kg, with a 92 × 155 mm locking area. We put it here because insurance often wants Diamond and it still packs into a bag.",
  who: "Higher-value bikes and e-bikes parked in public, where Gold isn’t enough for your policy. If Gold is enough, a lighter lock may be easier to carry every day.",
  change:
    "The locking area is small and there’s no frame mount in the box. Measure your stand and your frame before you buy.",
  alt: "if you need the same Diamond grade with a larger 112 × 205 mm locking area and can carry 2.75kg.",
};

export const BEST_LEDE =
  "There’s no single best lock for everyone. We’ve compared D-locks, a folding lock and a chain on Sold Secure grade, whether you’ll carry them, and whether they’ll close. The New York Mini is reviewed separately: at 2.06kg, with no frame clip, it’s a poorer daily commute.";

export const BEST_INTRO = [
  "People search for the best bike lock in the UK, but the useful answer is usually more specific. Match the Sold Secure grade on your policy, check that the lock will close on the stand you use, and pick a weight you will still take to work.",
  "On this shortlist: the Pitbull STD when you need Diamond with a frame mount and a live Amazon UK listing, the Evolution Mini-7 for a Gold weekday commute, the D1000 once you have measured a compact stand, the ABUS 540 for a long shackle, the Bordo 6500K for Gold folding reach, and the New York 1410 as a home chain. The Litelok X1 stays on the page for grades and fit while Amazon UK has no bike buy link. For Pedal Cycle Diamond under 1kg, see the [Seatylock Mason 140](/reviews/seatylock-mason-140) review outside this table.",
];

export const BEST_PICKS: { lead: string; slug: string; name: string; text: string }[] = [
  {
    lead: "Need Diamond with a mount you can buy today",
    slug: "onguard-pitbull-std-8003",
    name: "Pitbull STD 8003",
    text: "Diamond with a frame mount in the box, and more room inside the shackle than the Mini-7. No e-bike grade on our records. Amazon UK link is live on this shortlist.",
  },
  {
    lead: "Need the lightest published Pedal Cycle Diamond",
    slug: "seatylock-mason-140",
    name: "Seatylock Mason 140",
    text: "About 0.97kg with a 140 × 85 mm locking area. Measure the stand; mount sold separately; confirm e-bike grade on Sold Secure.",
  },
  {
    lead: "Need Gold with a clip and a cable",
    slug: "kryptonite-evolution-mini-7",
    name: "Evolution Mini-7",
    text: "The straightforward choice for a weekday commute when Gold is enough. It has a frame mount and cable and weighs 1.61kg. The cable is not graded.",
  },
  {
    lead: "Need Diamond with a longer shackle",
    slug: "onguard-pitbull-ls-8002",
    name: "Pitbull LS 8002",
    text: "Same Diamond family as the STD with a longer 115 × 292 mm shackle when a Mini or STD will not close on a fat post or cargo bike. Frame mount; 1.75kg.",
  },
  {
    lead: "Need Diamond with a cable in the box",
    slug: "onguard-pitbull-dt-8005",
    name: "Pitbull DT 8005",
    text: "Diamond D-lock with a cable and mount at 1.6kg. The cable is not graded — use it for wheels or accessories, not as the main lock.",
  },
  {
    lead: "Busy stand you have already measured",
    slug: "hiplok-d1000",
    name: "Hiplok D1000",
    text: "For busy streets — but only after you have measured the stand. The 92 × 155 mm shackle is tight on fat tyres and some UK stands, and there is no clip listed.",
  },
  {
    lead: "Compact D-lock will not fit the stand",
    slug: "abus-granit-xplus-540",
    name: "Granit XPlus 540",
    text: "The long shackle makes this useful when a compact D-lock will not reach around the stand. It is Diamond for ordinary bikes; for e-bikes the grade is Gold.",
  },
  {
    lead: "Need Gold with folding reach",
    slug: "abus-bordo-granit-6500k",
    name: "Bordo 6500K",
    text: "Gold folding reach on the bike when a Mini will not close, if you would rather not leave a chain at home. 120 cm, 2.47kg, SH bracket.",
  },
  {
    lead: "Need a metre of chain at home",
    slug: "kryptonite-new-york-fahgettaboudit-1410",
    name: "New York 1410",
    text: "The 4.9kg weight makes this much more suitable for use at home than for a daily commute. Take a D-lock on the bike for the commute.",
  },
  {
    lead: "Need more than a metre of chain at home",
    slug: "kryptonite-new-york-fahgettaboudit-1415",
    name: "New York 1415",
    text: "The 150 cm version of the 1410, for two bikes or an anchor the shorter chain will not reach. It weighs 6.92kg, so it is a lock to leave at home.",
  },
  {
    lead: "Need Diamond for bikes and e-bikes when Amazon restocks",
    slug: "litelok-x1",
    name: "Litelok X1",
    text: "Keep the review for Sold Secure grades and the 101 × 197 mm locking area. There is no Amazon UK buy button while the listing is unavailable.",
  },
];

export const BEST_WEIGHT =
  "You’ll carry from about 1.44kg (Pitbull STD 8003) up to 4.9kg (New York 1410 chain) on this shortlist — the 1410 is more than three times the Pitbull STD, so we treat it as a home lock rather than a commute lock. The bars below are relative to the heaviest lock in this comparison.";

export const REVIEWS_LEDE =
  "Thirteen locks, from Sold Secure Gold to Diamond: D-locks, a folding lock, and two chains. Each review says who it suits, when another lock fits you better, and what to watch for.";

export const REVIEWS_INTRO = [
  "This isn’t a ranking of every lock on Amazon. We took thirteen products people actually search for — Diamond D-locks, Gold D-locks, one Gold folding lock, and two New York chains — and wrote each one up against the same questions: grade, fit, weight, and whether you’ll carry it.",
  "Start with the group that matches the grade on your policy. Then read the verdict, not the name. A Diamond lock left at home protects your bike less than a Gold lock you take with you.",
];

export const REVIEW_GROUPS = [
  {
    title: "Sold Secure Diamond D-locks",
    blurb:
      "For higher-value bikes and policies that name Diamond. The Seatylock Mason 140 is Pedal Cycle Diamond at about 0.97kg with a compact 140 × 85 mm locking area (mount sold separately — confirm e-bike grade on Sold Secure). The X1 is ordinary-bike and e-bike Diamond at 1.7kg with a 101 × 197 mm locking area, carried in a bag on the listing. The Pitbull STD is Diamond with a frame mount (1.44kg, 115 × 230 mm); the DT is that lock plus a cable that isn’t graded; the LS is the long 115 × 292 mm sibling. The D1000 is the compact anti-grinder lock (1.93kg, 92 × 155 mm, no clip) — only if you’ve measured the stand. The DX1000 is the larger Hiplok (2.75kg, 112 × 205 mm, no clip) for e-bikes and cargo when 155 mm won’t close. The ABUS 540 is the long 300 mm shackle for posts a Mini can’t close around; for e-bikes the grade is Gold.",
    slugs: [
      "seatylock-mason-140",
      "litelok-x1",
      "onguard-pitbull-std-8003",
      "onguard-pitbull-dt-8005",
      "onguard-pitbull-ls-8002",
      "hiplok-d1000",
      "hiplok-dx1000",
      "abus-granit-xplus-540",
      "oxford-grinder-s1",
    ],
  },
  {
    title: "Sold Secure Gold — D-lock and folding",
    blurb:
      "For the many UK household policies that still name Gold. The Evolution Mini-7 is the straightforward choice for a weekday commute when Gold is enough: 1.61kg, a frame clip, and a cable in the box — the cable isn’t Gold. The Bordo 6500K is useful when you need Gold with more folding reach than a Mini and you still want the lock on the bike (120 cm, 2.47kg, SH bracket). The New York Mini is 18 mm thick and 2.06kg, with no clip; most weekday riders are better served by the Mini-7.",
    slugs: [
      "kryptonite-evolution-mini-7",
      "abus-bordo-granit-6500k",
      "kryptonite-new-york-fahgettaboudit-mini",
    ],
  },
  {
    title: "Chain for home and extra reach",
    blurb:
      "The New York 1410 is 100 cm of 14 mm chain at 4.9kg. Use it at home, in the garden, or on a post a D-lock can’t reach. It’s too heavy for a daily commute. Pair it with a D-lock you actually carry. The New York 1415 is the same chain at 150 cm and 6.92kg, for two bikes or an anchor that 100 cm won’t reach. Sold Secure lists both as Diamond for ordinary bikes and Gold for e-bikes.",
    slugs: ["kryptonite-new-york-fahgettaboudit-1410", "kryptonite-new-york-fahgettaboudit-1415"],
  },
] as const;

export const METHOD_META =
  "How Lock Desk researches bike locks: Sold Secure grades, manufacturer specs, and UK insurance wording. We have not cut these locks open.";

export const METHOD_INTRO =
  "Lock Desk reviews locks from Sold Secure grades and manufacturer specs. We have not cut these locks open. Every claim on a review page should be something we can point to on a spec sheet, a Sold Secure grade, or the manufacturer’s own notes.";

export const METHOD_USE = [
  "The product record: the Amazon listing we reviewed, name, brand, and the published specs — weight, locking area, shackle or chain size, keys, frame clip, cable.",
  "Manufacturer notes, including whether a cable in the box is part of the Sold Secure approval.",
  "Sold Secure’s public grades for ordinary bikes and, where we have it, e-bikes — confirm on their [approved product search](https://soldsecure.com/approved-product-search) before you buy.",
  "How UK cycle insurance typically names Gold and Diamond. We do not keep a live list of approved models — insurers change those lists.",
];

export const METHOD_SHAPE =
  "Each review opens with a verdict explaining who the lock suits and when another option is clearer. Then come who this suits, less suitable if, the main body, what works well, what to watch for, one thing we’d change, the numbers, alternatives from the same set of locks, and common questions. Every review links up to [how to choose a bike lock](/guide) and across to other reviews.";

export const METHOD_WONT = [
  "We have not taken a grinder or bolt cropper to these locks. Advertised cut-times are the manufacturer’s, not ours.",
  "We do not invent a weight, locking area, or grade. If a figure is missing, we leave it blank.",
  "We do not print live prices. They change on Amazon.",
  "We do not copy Amazon customer reviews or star ratings onto these pages.",
  "Scene photos (streets, stands, unbranded locks) are for context. We do not use Amazon listing photos.",
];

export const METHOD_WHY = [
  "A lot of bike-lock writing either copies the manufacturer’s headline or pretends to be a lab. This site states the grade, the weight, whether the lock will close, and who should look elsewhere.",
  "A verdict here is our reading of those facts, not a hands-on security test. Use it to match Sold Secure grade, fit, and carry to your bike. Then read your policy, and measure the stand.",
];

export type UseCase = {
  slug: string;
  title: string;
  description: string;
  h2: string;
  notFor: string;
  body: string[];
  picks: string[];
  faqs: Faq[];
  /** Optional answer-first block, shown under the hero and above the rest of the page. */
  directAnswer?: string;
  fold?: { gold: string; diamond: string };
  policy?: string[];
  records?: string;
  checklist?: string[];
};

export const CASES: UseCase[] = [
  {
    slug: "commuting",
    title: "Best bike lock for commuting",
    description:
      "A commute lock is one you will take every day. For most UK riders that is a Gold compact D-lock with a frame clip. Step up to Diamond if the bike is worth the extra weight.",
    directAnswer:
      "If you want a folding bike lock for a commute, the one in this set is the [ABUS Bordo 6500K](/reviews/abus-bordo-granit-6500k): Sold Secure Gold, 120 cm of folding reach, with an SH bracket. Take it when a rigid Mini will not close and Gold is still enough. If you ride an e-bike, match the Powered Cycle grade on the policy, which is often Diamond. The [Litelok X1](/reviews/litelok-x1) is the usual starting point at 1.7kg when you will still carry it. The [Evolution Mini-7](/reviews/kryptonite-evolution-mini-7) remains the everyday Gold commute lock when a compact shackle already closes.",
    h2: "Two commute locks that cover most UK riders",
    notFor:
      "This page is aimed at daily riders. If you only need a lock for a shed, a ground anchor, or a heavy chain left at home, the home-chain and long-shackle reviews are a better place to start.",
    body: [
      "A commute lock has to come with you every working day. The Sold Secure grade needs to match your insurance. The lock has to close on the stand you use. Weight, and whether it clips to the frame, decide whether you will actually take it.",
      "For most UK commuters whose policy still names Sold Secure Gold, the Evolution Mini-7 works well for daily carrying: 1.61kg, a frame clip, and a cable in the box. The D-lock is Gold. The cable is not — use it for a quick-release wheel rather than as a second lock. That combination is why it sits ahead of thicker, heavier Gold Minis with no clip.",
      "If you ride an ordinary bike, the policy names Pedal Cycle Diamond, and about 0.97kg is the carry you will keep using, look at the [Seatylock Mason 140](/reviews/seatylock-mason-140). Measure 140 × 85 mm first; the mount is sold separately; confirm any e-bike grade on Sold Secure. If you ride an e-bike, or the policy names Diamond for bikes and e-bikes, and you will carry 1.7kg, take the Litelok X1 instead. It is Diamond for ordinary bikes and for e-bikes on our records. There is no frame clip in the box we looked at, so budget for a bag or a separate clip. Without one, it is likely to stay at home.",
      "Do not buy the Hiplok D1000 for a commute until you have checked that the 92 × 155 mm shackle closes on your stand. It is a Sold Secure Diamond lock. It is also compact, 1.93kg, and listed without a clip. The [DX1000](/reviews/hiplok-dx1000) is the larger Hiplok if that hole is the problem; it is 2.75kg, still with no clip. If you need Diamond and a clip on the bike, that is the [Pitbull STD 8003](/reviews/onguard-pitbull-std-8003).",
      "The 4.9kg weight of the New York 1410 makes it much more suitable to leave at home than to take on a daily commute. Use it for extra reach — a garden, a ground anchor, or a post a Mini cannot close around — and take a D-lock on the bike. That two-lock setup is what careful commuters usually keep using.",
      "A folding lock sits between a rigid D-lock and a chain. The Bordo 6500K is Sold Secure Gold, 120 cm, 2.47kg, with an SH bracket, so it can stay on the bike. It is a good option when Gold is enough and a compact shackle will not close on the stand. It is not a substitute for Powered Cycle Diamond on an e-bike policy. The longer comparison of shapes is on [D-lock vs chain](/vs/d-lock-vs-chain).",
      "For an e-bike commute, start with the Powered Cycle grade on the policy, then whether you will actually carry the lock. The X1 is Diamond for ordinary bikes and for e-bikes at 1.7kg. The [Hiplok D1000](/reviews/hiplok-d1000) and [DX1000](/reviews/hiplok-dx1000) have the same grades; measure 92 × 155 mm or 112 × 205 mm first, and neither listing includes a clip. The [Oxford Grinder S1](/reviews/oxford-grinder-s1) is also Diamond for both, with a carry bracket, but at about 2.36kg it is a heavier daily carry.",
      "Lock the frame to the stand, not just a wheel. If the shackle will take the rear wheel as well, do that. Fill the shackle as much as you can. Check the stand is fixed down. These steps matter more than the brand name on the box.",
    ],
    picks: ["kryptonite-evolution-mini-7", "litelok-x1"],
    faqs: [
      {
        q: "Can I commute with the 1410 chain?",
        a: "No. The 1410 weighs 4.9kg, which is too heavy to carry to work and back every day. Use the chain at home when you need extra reach — around a garden post or a ground anchor, for example — and take a D-lock on the bike for the commute.",
      },
      {
        q: "Gold or Diamond for commuting?",
        a: "For most UK commuters whose policy still names Sold Secure Gold, the Evolution Mini-7 fits well: 1.61kg, a frame clip, and a cable in the box. The cable is not Gold. If you need Pedal Cycle Diamond and about 0.97kg carry, look at the [Mason 140](/reviews/seatylock-mason-140) after measuring 140 × 85 mm. If you ride an e-bike, or need Diamond for bikes and e-bikes, and you will carry 1.7kg, look at the Litelok X1.",
      },
      {
        q: "Do I need a frame clip?",
        a: "Yes, if you are unlikely to carry a lock in a bag every day. The Mini-7, the Pitbulls, the ABUS 540 and the Bordo 6500K include a clip or bracket. The X1, D1000 and DX1000 we looked at do not. A Diamond lock left at home does not protect the bike; a Gold lock you take with you does.",
      },
      {
        q: "Will a Mini close on my station stand?",
        a: "Measure the stand plus the frame tube. The Mini-7 is 83 × 178 mm; the D1000 is 92 × 155 mm; the Pitbull STD is 115 × 230 mm. If a compact lock already fails, look at the [Pitbull LS](/reviews/onguard-pitbull-ls-8002), the [ABUS 540](/reviews/abus-granit-xplus-540) — 300 mm — or the [Bordo 6500K](/reviews/abus-bordo-granit-6500k) if Gold folding reach will do.",
      },
      {
        q: "Should I lock the wheels as well?",
        a: "Lock the frame to the stand first. If the shackle also takes the rear wheel, do that. Use the ungraded cable, if you have one, for a quick-release front wheel — not as the lock.",
      },
      {
        q: "What is the best folding bike lock for a commute?",
        a: "In this set, the [Bordo 6500K](/reviews/abus-bordo-granit-6500k). It is Sold Secure Gold, with 120 cm of folding reach, and an SH bracket is in the box. Choose it when a rigid Mini will not close and Gold still matches the policy. The Evolution Mini-7 is the lighter Gold daily lock when a compact shackle already closes. A folding lock is not automatically better than a D-lock — it is a different shape for reach.",
      },
      {
        q: "What is the best lock for an e-bike commute?",
        a: "Match the Powered Cycle grade on the policy first, which is often Diamond. The [Litelok X1](/reviews/litelok-x1) is the usual starting point: Diamond for ordinary bikes and for e-bikes, at 1.7kg. The D1000 and DX1000 have the same grades if you want Hiplok’s design and have measured the stand. The [Oxford Grinder S1](/reviews/oxford-grinder-s1) also has both Diamond grades and a bracket, at about 2.36kg. Then check the insurer’s approved-lock list. More on matching grades: [best bike lock for insurance](/for/insurance).",
      },
    ],
  },
  {
    slug: "insurance",
    title: "Best bike lock for insurance",
    description:
      "If your policy names Sold Secure Gold, look at the Evolution Mini-7; if it names Diamond, look at the Litelok X1, the Pitbull STD if you want a frame clip, or the D1000. Check the insurer’s approved-lock list too, because a grade alone is not always enough.",
    directAnswer:
      "If you need a lock for an e-bike, start with the Powered Cycle grade on the policy, not only the ordinary-bike grade. The [Litelok X1](/reviews/litelok-x1), [Hiplok D1000](/reviews/hiplok-d1000), [Hiplok DX1000](/reviews/hiplok-dx1000) and [Oxford Grinder S1](/reviews/oxford-grinder-s1) are Sold Secure Diamond for e-bikes on the records we use. The [ABUS 540](/reviews/abus-granit-xplus-540) and the New York chains are only Gold for e-bikes. Then check the insurer’s approved-lock list, and the marking on the lock you buy.",
    h2: "Three locks that can meet a typical policy",
    notFor: "We do not sell insurance, and we do not keep a live list of approved models.",
    body: [
      "Sold Secure is independent. Your insurer does not have to accept every lock that carries the badge. Many policies ask for a minimum grade and then publish a list of approved models. Both checks matter. A Gold badge on a lock that is missing from that list can still be a problem at claim time.",
      "We do not keep that list current, because insurers change it. Open the document that came with your policy. If it names models, match the model — not just “a Gold D-lock”. If it only names the grade, the Sold Secure marking on the lock you buy still needs to match.",
      "E-bike policies are where people get caught. Some name the e-bike grade rather than the ordinary-bike grade. A lock can be Diamond for an ordinary bike and only Gold for an e-bike. The ABUS 540 is Diamond for ordinary bikes and Gold for e-bikes. The Litelok X1, Hiplok D1000 and Hiplok DX1000 are Diamond for both. The OnGuard Pitbulls are Diamond for ordinary bikes on our records; we do not have an e-bike grade listed for them.",
    ],
    fold: {
      gold: "If your policy names Gold, look at the [Evolution Mini-7](/reviews/kryptonite-evolution-mini-7). If a Mini will not reach, look at the [Bordo 6500K](/reviews/abus-bordo-granit-6500k).",
      diamond:
        "If your policy names Diamond, look at the [Litelok X1](/reviews/litelok-x1), the [Pitbull STD](/reviews/onguard-pitbull-std-8003) if you want a frame clip, or the [D1000](/reviews/hiplok-d1000) if 92 × 155 mm will close.",
    },
    policy: [
      "Read the wording you signed. Many UK household cycle policies still say Sold Secure Gold. Some e-bike and high-value policies ask for Diamond, and some name the e-bike grade rather than the ordinary-bike grade.",
      "Then open the insurer’s approved-lock list. A lock can be Gold in Sold Secure’s database and still missing from one brand’s list. The grade is required, but it is not always enough.",
    ],
    records:
      "On the locks we reviewed: Evolution Mini-7, the Bordo 6500K and the New York Mini are Gold for ordinary bikes. Litelok X1, Hiplok D1000, Hiplok DX1000 and the Oxford Grinder S1 are Diamond for both ordinary bikes and e-bikes. The three OnGuard Pitbulls are Diamond for ordinary bikes on our records; we do not have an e-bike grade listed. The ABUS 540 is Diamond for ordinary bikes and Gold for e-bikes, so it does not match an e-bike policy that asks for e-bike Diamond. The New York 1410 and 1415 chains have the same split: Diamond for ordinary bikes, Gold for e-bikes.",
    checklist: [
      "Read the wording you signed — Gold or Diamond, ordinary bike or e-bike.",
      "Open the insurer’s approved-lock list.",
      "Match the model, not just the badge.",
      "Check the marking on the lock you actually receive.",
    ],
    picks: ["litelok-x1", "kryptonite-evolution-mini-7", "hiplok-d1000"],
    faqs: [
      {
        q: "If it is Gold, am I covered?",
        a: "Only if your policy names Gold and, where the insurer publishes a list, the exact model is on that list. A Sold Secure badge is not the same as being on the list.",
      },
      {
        q: "Ordinary-bike Diamond or e-bike Diamond?",
        a: "E-bike policies sometimes name the e-bike grade. The X1, D1000, DX1000 and Oxford Grinder S1 are Diamond for both. The ABUS 540 is Diamond for ordinary bikes and Gold for e-bikes. The Pitbulls are Diamond for ordinary bikes on our records; we do not have an e-bike grade listed.",
      },
      {
        q: "What is the best e-bike lock for insurance?",
        a: "The one that matches the Powered Cycle grade on the policy and, where the insurer publishes a list, appears on that list. If the wording names Powered Cycle Diamond, start with the [Litelok X1](/reviews/litelok-x1) if you will carry 1.7kg, or the [D1000](/reviews/hiplok-d1000) or [DX1000](/reviews/hiplok-dx1000) after you have measured the stand. The [Oxford Grinder S1](/reviews/oxford-grinder-s1) also has both Diamond grades and a carry bracket, at about 2.36kg. Do not use the ABUS 540 or a New York chain to meet an e-bike Diamond line: both are only Gold for e-bikes on our records.",
      },
      {
        q: "Does a cable in the box count?",
        a: "Usually not. On Kryptonite’s Mini-7 notes the cable is not part of the Sold Secure approval. The D-lock is the graded product. Do not lock the bike with the cable alone and expect the policy to treat that as Gold.",
      },
      {
        q: "Will you tell me which insurer accepts which lock?",
        a: "No. Lists change, and we do not sell insurance. Read the list that belongs to your policy. Then match the model.",
      },
    ],
  },
  {
    slug: "anti-grinder",
    title: "What to look for in an anti-grinder bike lock",
    description:
      "A UK buyer’s guide to anti-angle-grinder bike locks: Sold Secure Diamond, locking area, and weight you will still carry. Based on published specs and maker claims — not cut tests.",
    h2: "Three Diamond locks sold with anti-grinder claims",
    notFor:
      "This page is for riders who already need Diamond and are comparing locks marketed against angle grinders. If your policy still names Gold and you will carry a compact Mini every day, start with the commuting guide instead.",
    body: [
      "“Anti-grinder” on a product page is the maker’s language. It is not a Sold Secure grade on its own. In the UK, the independent mark you match to insurance is still Sold Secure Gold or Diamond (and, on some policies, the e-bike grade). Treat cut-time claims and “20× more resistant” lines as advertising unless an independent grade is marked on the lock.",
      "Start with the policy. If it still names Gold, an anti-grinder Diamond lock is the wrong upgrade for most weekday riders — a Gold Mini you take every day beats a heavier Diamond lock left at home. If the policy names Diamond, or the bike’s value and the street make Diamond the honest choice, then compare the three locks below on grade, locking area, and carry.",
      "All three are Sold Secure Diamond for ordinary bikes and for e-bikes on the records we use. All three are sold with anti-grinder marketing. None of the listings we looked at include a frame clip, so budget for a bag or a separate mount. A Diamond lock that stays indoors does not protect the bike.",
      "Measure the stand plus the frame tube before you order. The Hiplok D1000’s locking area is 92 × 155 mm. That is compact. Fat tyres, cargo frames, and some UK street furniture will not take it. The Hiplok DX1000 opens that to 112 × 205 mm at 2.75kg. The Litelok X1 sits between them on size at 101 × 197 mm and is the lightest of the three at 1.7kg.",
      "For most people who need Diamond they will still carry, and who have not already measured a tiny shackle, the X1 is the clearer starting point. Choose the D1000 only after 92 × 155 mm closes on your stand and you specifically want Hiplok’s compact anti-grinder design. Choose the DX1000 when the D1000 will not close and you still want that Hiplok design on a larger hole.",
      "Lock the frame to a fixed stand. Fill the shackle as much as you can. Check the stand is fixed down. Those habits matter as much as the marketing line on the box. For Gold daily carry, see the commuting guide. For matching a policy to a grade, see the insurance guide.",
    ],
    picks: ["litelok-x1", "hiplok-d1000", "hiplok-dx1000"],
    checklist: [
      "Confirm the policy names Diamond (ordinary bike or e-bike) before you shop on anti-grinder marketing alone.",
      "Measure the stand plus the frame tube — do not guess from a product photo.",
      "Decide how you will carry the lock; none of these three ships with a frame clip on the listings we checked.",
      "Treat maker cut-time claims as advertising; match the Sold Secure mark on the lock you receive.",
    ],
    faqs: [
      {
        q: "Is “anti-grinder” the same as Sold Secure Diamond?",
        a: "No. Anti-grinder is maker language. Diamond is the Sold Secure grade. A lock can be sold as anti-grinder and still need the Diamond mark to match a policy that names Diamond. Cut-times on a product page are advertising, not a grade.",
      },
      {
        q: "Which anti-grinder lock should I buy first?",
        a: "If you need Diamond you will still carry, and you have not measured a very small shackle, start with the [Litelok X1](/reviews/litelok-x1): 1.7kg, 101 × 197 mm, Diamond for ordinary bikes and e-bikes. Choose the [D1000](/reviews/hiplok-d1000) only after 92 × 155 mm closes. Choose the [DX1000](/reviews/hiplok-dx1000) when you want Hiplok’s larger 112 × 205 mm hole.",
      },
      {
        q: "Will a Gold Mini stop an angle grinder?",
        a: "Sold Secure Gold is not an anti-grinder claim. If your policy still names Gold and you will take the lock every day, a Gold Mini can still be the right commute lock. If the street or the policy is why you are shopping for anti-grinder marketing, you are in Diamond territory — and you still have to carry the lock.",
      },
      {
        q: "Do any of these clip to the frame?",
        a: "Not on the listings we looked at. The X1, D1000 and DX1000 are bag or separate-mount carries. If you need Diamond and a clip on the bike, look at the [Pitbull STD](/reviews/onguard-pitbull-std-8003) instead — knowing it is not sold as anti-grinder.",
      },
      {
        q: "D1000 or DX1000?",
        a: "Same Diamond grade for ordinary bikes and e-bikes. The D1000 is 1.93kg with a 92 × 155 mm locking area. The DX1000 is 2.75kg with 112 × 205 mm. Measure the stand. If the smaller hole closes and you want the lighter Hiplok, take the D1000. If it will not close, take the DX1000 or look at the X1’s 101 × 197 mm area.",
      },
    ],
  },
];

export type Pair = {
  slug: string;
  title: string;
  /** Browser title when it should differ from the visible H1. Layout adds " · Lock Desk". */
  documentTitle?: string;
  description: string;
  a: string;
  b: string;
  /** Owen locked direct answer — shown above the visitor-first intro when set. */
  directAnswer?: string;
  intro: string;
  whoEach: [string, string];
  afterTable: string[];
  faqs: Faq[];
  leadWithAntiGrinder?: boolean;
  tableNote?: string;
};

export const PAIRS: Pair[] = [
  {
    slug: "evolution-mini-7-vs-d1000",
    title: "Kryptonite Evolution Mini-7 vs Hiplok D1000",
    description:
      "A Gold compact D-lock with a cable versus a Diamond D-lock sold as anti-grinder. Who each suits, and when the X1 is a better third option.",
    a: "kryptonite-evolution-mini-7",
    b: "hiplok-d1000",
    intro:
      "This compares a Sold Secure Gold commute Mini with a Diamond D-lock sold as anti-grinder. They suit different riders. If you want Diamond, you’ll still carry it, with a shackle that fits more stands, look at the Litelok X1 rather than forcing a choice between these two.",
    whoEach: [
      "The Mini-7 is the straightforward Gold choice when you’ll carry it every day: 1.61kg, a frame clip, and a cable.",
      "The D1000 fits Diamond once you’ve measured its tight 92 × 155 mm shackle; it’s 1.93kg with no clip.",
    ],
    afterTable: [
      "The Evolution Mini-7 is 1.61kg, Gold, a frame clip, and a cable in the box. The cable isn’t Gold. If that meets the policy, this is the lock you’re most likely to have with you every morning.",
      "The D1000 is Diamond for ordinary bikes and for e-bikes, sold as anti-grinder, 1.93kg, no clip, and a 92 × 155 mm locking area. It can make sense on a known high-theft stand you’ve already measured. If you haven’t measured, don’t guess from a product photo. Fat tyres, cargo frames, and some UK street furniture won’t take it.",
      "Carry is the other split. The Mini-7 is designed to live on the bike. The D1000, on the listing, is 1.93kg in a bag or in your hand. Upgrading to Diamond only helps if you still take the lock with you.",
      "If neither shackle will close, look at the [ABUS 540](/reviews/abus-granit-xplus-540) — 300 mm — rather than a thicker Mini. If you wanted Diamond with a usable locking area and 1.7kg, that’s the [Litelok X1](/reviews/litelok-x1).",
    ],
    faqs: [
      {
        q: "Gold or Diamond for this street?",
        a: "Gold is what many UK household policies still name. Diamond is the higher grade, tested against a tougher set of tools — it isn’t a promise against a battery grinder. Read the wording you signed.",
      },
      {
        q: "D1000 or DX1000?",
        a: "D1000 is 92 × 155 mm, 1.93kg. DX1000 is 112 × 205 mm, 2.75kg. Choose the one that closes. Don’t guess from a product photo. Side-by-side: [D1000 vs DX1000](/vs/d1000-vs-dx1000).",
      },
      {
        q: "Why not just buy the D1000 if it is Diamond?",
        a: "Because it has to close, and you’ve got to carry it. If Gold meets the policy and you’ll skip 1.93kg with no clip, the Mini-7 is the lock that protects your bike. If you need Diamond and you’ll still carry it, look at the [X1](/reviews/litelok-x1).",
      },
      {
        q: "Is the Mini-7 cable Gold?",
        a: "No. Kryptonite says the cable isn’t part of the Sold Secure approval. Use it for a quick-release wheel. Lock the frame with the D-lock.",
      },
    ],
    leadWithAntiGrinder: true,
    tableNote:
      "“Sold as angle-grinder resistant” is the maker’s language. The Sold Secure grade on the D1000 is Diamond. Cut-times are advertising.",
  },
  {
    slug: "d1000-vs-dx1000",
    title: "Hiplok D1000 vs DX1000: is one harder to cut, or just bigger?",
    description:
      "Is the Hiplok DX1000 harder to cut than the D1000? Both are Sold Secure Diamond. The D1000 is 1.93 kg and compact; the DX1000 is 2.75 kg and larger.",
    a: "hiplok-d1000",
    b: "hiplok-dx1000",
    directAnswer:
      "Both locks are Sold Secure Diamond for ordinary bikes and for e-bikes, and both are sold as Hiplok anti-grinder D-locks with no frame mount on the listings. The buying difference is the locking area and the weight. The D1000 is 1.93 kg with a 92 × 155 mm hole — the compact Mini you only buy after you’ve measured the stand. The DX1000 is 2.75 kg with a 112 × 205 mm hole — the larger sibling when the D1000 won’t close on an e-bike, fat tyre or fatter post. Cut times aren’t a grade. The anti-grinder guide covers how those claims sit next to the grade.",
    intro:
      "These two Hiplok D-locks sit in the same Sold Secure Diamond band, including the powered-cycle grade for e-bikes. Neither listing includes a frame mount. The real split is the hole and the weight. The D1000 is the compact Mini: 1.93 kg with a 92 × 155 mm locking area. The DX1000 is the larger sibling: 2.75 kg with a 112 × 205 mm locking area. Measure your stand and the frame first. If the shackle won’t close, the grade on the box doesn’t help.",
    whoEach: [
      "The D1000 suits a rider who needs Diamond on a known high-theft rack and has already checked that a 92 × 155 mm hole will close through the frame and the stand.",
      "The DX1000 suits the same Diamond brief when the Mini hole is too tight — fat tyres, some e-bike frames, cargo bikes, or a fatter post — and the rider will still carry about 2.75 kg with no mount.",
    ],
    afterTable: [
      "On the published sheet both locks are Sold Secure Diamond for ordinary bikes and for e-bikes, and both are sold as anti-grinder D-locks. Cut times aren’t a grade. Read [what to look for in an anti-grinder lock](/for/anti-grinder) for how those claims sit next to the Sold Secure grade.",
      "The D1000’s locking area is 92 × 155 mm with a 32 mm shackle, at 1.93 kg. That’s a tight Mini. Fat tyres, cargo frames, and some Sheffield-style stands won’t take it. Buy it only after you’ve stood next to the rack with a tape measure. Full write-up: [Hiplok D1000](/reviews/hiplok-d1000).",
      "The DX1000’s locking area is 112 × 205 mm with a 32 mm shackle, at 2.75 kg. That larger hole is the reason to step up when the D1000 won’t close. You pay for it in bag weight, and there’s still no frame mount on the listing. Full write-up: [Hiplok DX1000](/reviews/hiplok-dx1000).",
      "Carry is the shared catch. Neither lock is designed to live on the bike the way a Mini with a clip does. Upgrading to Diamond only helps if you still take the lock with you every time you leave the bike.",
      "If neither shackle will close, look at a longer D-lock such as the [ABUS Granit XPlus 540](/reviews/abus-granit-xplus-540) rather than guessing from a product photo. If you need Diamond and you’ll carry it, with a more usable hole than the D1000 and less weight than the DX1000, start with the [Litelok X1](/reviews/litelok-x1).",
      "Skip both if Gold on the policy is enough and you want a clip and a cable for the weekday commute — that’s closer to the Evolution Mini-7 lane. Skip both if you won’t carry roughly 2–3 kg in a bag. Skip both if you haven’t measured the stand.",
    ],
    faqs: [
      {
        q: "Is the Hiplok DX1000 stronger than the D1000?",
        a: "No. Hiplok rates both locks to the same anti-grinder construction and the same Sold Secure security standard. The DX1000 is larger and heavier; the D1000 is smaller and lighter to carry. The graded security level is the same — the difference is size and carry weight. (Hiplok guide; Sold Secure. Checked 27 Oct 2026.)",
      },
      {
        q: "Same Diamond grade — why not always buy the bigger hole?",
        a: "Because you’ve still got to carry it. The DX1000 is 2.75 kg and doesn’t come with a mount. If the D1000 closes round your stand, we’d go for the smaller one, because it’s the lock you’re more likely to take every day.",
      },
      {
        q: "Do these pages prove how long a grinder takes?",
        a: "No. Sold Secure Diamond is the independent grade on the sheet. Anti-grinder wording is the maker’s. See [anti-grinder](/for/anti-grinder).",
      },
    ],
    leadWithAntiGrinder: true,
    tableNote:
      "“Sold as angle-grinder resistant” is the maker’s language. The Sold Secure grade on both locks is Diamond. This comparison does not invent cut times.",
  },
  {
    slug: "d-lock-vs-chain",
    title: "D-lock vs chain lock",
    documentTitle: "Cable vs chain vs D-lock bike locks",
    description:
      "A cable is a light secondary tether, not a Sold Secure main lock. The Mini-7 (1.61 kg, Gold) is the commute D-lock; the 1410 (4.9 kg) is home reach.",
    a: "kryptonite-evolution-mini-7",
    b: "kryptonite-new-york-fahgettaboudit-1410",
    directAnswer:
      "A D-lock is the lock you carry on the bike, and a chain is for extra reach at home. The Evolution Mini-7 is a 1.61kg Sold Secure Gold D-lock with a frame clip. The New York 1410 is a 4.9kg chain for a garden, a ground anchor or a post a compact D-lock can’t close around. A cable lock isn’t treated as a Sold Secure main lock; use it as a secondary tether for a wheel or accessory.",
    intro:
      "A D-lock and a chain do different jobs. The Mini-7 is the lock you take on the bike. The New York 1410 is a 4.9kg chain for when a Mini can’t reach the only solid object. Using both is common. Commuting with the chain isn’t.",
    whoEach: [
      "The Mini-7 is for carrying on a commute.",
      "The 1410 is for extra reach at home.",
    ],
    afterTable: [
      "A D-lock is for a tight stand. A chain is for extra reach. That’s the main difference, and it’s why these two aren’t rivals.",
      "The Evolution Mini-7 is what you take on the bike: 1.61kg, a frame clip, Sold Secure Gold. You’ll carry it. You won’t carry 4.9kg twice a day, and you shouldn’t plan as if you will. If you want Diamond on the D-lock and a cable in the same box, look at the [OnGuard Pitbull DT 8005](/reviews/onguard-pitbull-dt-8005).",
      "The New York 1410 is 100 cm of 14 mm chain, Sold Secure Diamond for ordinary bikes and Gold for e-bikes, for a home, a garden, a ground anchor, or a post a compact D-lock can’t close around. Leave it where the bike is stored. Use it through the frame, to something that doesn’t move.",
      "Careful riders use both and only carry the D-lock. If the compact lock won’t close on the only stand at work, neither of these is the answer for that stand — see the [ABUS 540](/reviews/abus-granit-xplus-540). If you need Diamond on the bike and length at home, pair the [Litelok X1](/reviews/litelok-x1) with the chain.",
      "A folding lock is the other shape in this set when you need more reach than a rigid D-lock and still want the lock on the bike. The [Bordo 6500K](/reviews/abus-bordo-granit-6500k) is Sold Secure Gold, 120 cm, 2.47kg, with an SH bracket. It is not a chain, and it is not a substitute for Powered Cycle Diamond on an e-bike policy. If Gold is enough and a Mini will not close, the Bordo is the folding option to look at. The commute angle is also on [best bike lock for commuting](/for/commuting).",
    ],
    faqs: [
      {
        q: "What is the difference between a bike cable lock, a chain lock and a D-lock?",
        a: "A cable lock is light and easy to carry, but it isn’t treated as a Sold Secure main lock — it’s a secondary tether for a wheel or accessory. A D-lock is a rigid shackle for a stand you’ve measured; the Evolution Mini-7 is the commute example (1.61 kg, Gold, frame mount). A chain adds flexible length for an awkward post or a home anchor; the New York 1410 here is the 4.9 kg home example, not a daily carry.",
      },
      {
        q: "Can I commute with the 1410?",
        a: "Not really, no. At 4.9kg the 1410 is a lot to lug to work and back every day. We’d keep the chain at home for the extra reach, and take a D-lock on the bike for the commute.",
      },
      {
        q: "Does looping the chain twice change the grade?",
        a: "No. It can take up slack, which is useful. It doesn’t change the Sold Secure grade, and it doesn’t turn a lamp-post into an approved anchor.",
      },
      {
        q: "Should I own both?",
        a: "If you lock up at home or on a terrace as well as at the station, yes. The D-lock covers the commute. The chain covers the awkward post. That’s the setup most people can keep using.",
      },
      {
        q: "How do folding locks compare to D-locks?",
        a: "On the grade, not on a story about thieves. The folding lock in this set is the Bordo 6500K: Sold Secure Gold, 120 cm and 2.47kg, with an SH bracket. Take it when a Mini will not close and you still want the lock on the bike. A D-lock like the Evolution Mini-7 is also Gold, at 1.61kg, and it is the lighter daily lock when a rigid shackle already closes on your stand.",
      },
      {
        q: "What is the best folding bike lock?",
        a: "In this set, the [ABUS Bordo 6500K](/reviews/abus-bordo-granit-6500k). It is Sold Secure Gold, with 120 cm of folding bars, and an SH bracket so you can carry it on the bike. Choose it for reach when Gold is enough and a compact D-lock will not close. It is heavier than the Evolution Mini-7 (2.47kg against 1.61kg), and it does not meet a policy that names Powered Cycle Diamond. This page still treats a D-lock and a chain as different jobs: the Mini-7 for the commute, the New York 1410 for reach at home.",
      },
      {
        q: "Is a chain safer than a D-lock?",
        a: "Not as a class. Grade, thickness, and whether you use it all matter more than the shape. A Gold D-lock on the bike beats a Gold chain left in the shed. A chain wins when you need reach.",
      },
    ],
  },
];

export function useOf(slug: string) {
  return CASES.find((c) => c.slug === slug);
}

export function pairOf(slug: string) {
  return PAIRS.find((p) => p.slug === slug);
}

export const ALT_HERO = "kryptonite-new-york-fahgettaboudit-mini";
export const ALT_TITLE = "Best alternatives to the Kryptonite New York Mini";
export const ALT_META =
  "The New York Mini is 2.06kg, 18 mm Gold, with no frame clip. Better options: Evolution Mini-7 to carry, Litelok X1 for Diamond, or a New York chain at home.";
export const ALT_LEDE =
  "The Fahgettaboudit Mini is an 18 mm Gold D-lock at 2.06kg, with no frame clip and no cable. People search it because of the name. Most riders need a lock they will actually carry, a Diamond lock for insurance, or a long chain to leave at home.";
export const ALT_BODY = [
  "Keep the New York Mini only if you want an 18 mm Gold compact D-lock as a second lock on a heavy bike, and you do not need a clip or a cable. The extra thickness is why people look at it. The extra weight is why most commuters should choose something else as their only lock.",
  "The Fahgettaboudit name is branding. What you actually get is a Gold Mini that is 450 g heavier than the Evolution Mini-7, with a smaller locking area (83 × 153 mm versus 83 × 178 mm), no clip, and no cable. Sold Secure Gold is still Gold. Insurers who name that grade may accept it if the exact model is on their list. They look at the grade and the model, not at the New York name.",
];
export const ALT_FAQS: Faq[] = [
  {
    q: "Should I still buy the New York Mini?",
    a: "Only as a thick second lock you will not have to attach every morning. For most weekday riders, the Evolution Mini-7 is easier to take every day.",
  },
  {
    q: "Is the Mini on the best-of page?",
    a: "No. The [best bike locks UK](/best) page lists the shortlist from the thirteen. This Mini is reviewed because people search the name, not because it is a commute shortlist pick.",
  },
  {
    q: "New York Mini or Evolution Mini-7?",
    a: "The Evolution Mini-7 has a 13 mm shackle, weighs 1.61kg, and includes a frame clip and a cable. The New York Mini has an 18 mm shackle, weighs 2.06kg, and has no clip and no cable. Both are Sold Secure Gold. For most commuters, the lighter lock that is easier to take every day is the better choice.",
  },
  {
    q: "What if I wanted New York for maximum security?",
    a: "If the policy wants Diamond, look at the [Litelok X1](/reviews/litelok-x1), not a thicker Gold Mini. If you need length at home, the [New York 1410 chain](/reviews/kryptonite-new-york-fahgettaboudit-1410) is the sibling that actually uses the name well.",
  },
];
