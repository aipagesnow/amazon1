/**
 * Question-page probe (16 Dec 2026): which locks can't bolt cutters cut?
 * Copy from the approved draft, word for word. Desk research — no cut tests, no prices.
 */
import type { GapFaq, GapSection } from "@/content/gap-pages";

export const BOLT_PATH = "/guide/bolt-cutter-resistant-locks";
export const BOLT_TITLE = "Which Locks Can't Bolt Cutters Cut? Bike Lock Guide";
export const BOLT_H1 = "Which locks can't bolt cutters cut?";
export const BOLT_META =
  "Kryptonite says the 13 mm Evolution Mini-7 and 18 mm New York Mini hardened shackles resist bolt cutters. Sold Secure grades and angle grinders explained.";
export const BOLT_DIRECT =
  "Kryptonite says the 13 mm hardened shackle on the [Evolution Mini-7](/reviews/kryptonite-evolution-mini-7) and the 18 mm hardened shackle on the [New York Fahgettaboudit Mini](/reviews/kryptonite-new-york-fahgettaboudit-mini) resist bolt cutters and leverage attacks. An angle grinder is a different kind of attack, and Sold Secure only names angle grinders in the attack test for its highest e-bike and motorcycle grade.";

export const BOLT_IMAGE_AFTER_H2 = "Why bolt cutters struggle with a hardened shackle";
export const BOLT_IMAGE_ASINS = ["B074K6KSY5", "B0CW175JJ8"] as const;

export const BOLT_SECTIONS: GapSection[] = [
  {
    h2: "Why bolt cutters struggle with a hardened shackle",
    paragraphs: [
      "On the Evolution Mini-7's Sold Secure listing, Kryptonite describes a \"13MM HARDENED MAX-PERFORMANCE STEEL SHACKLE\" that \"resists bolt cutters and leverage attacks\". The New York Fahgettaboudit Mini listing uses the same wording for its \"18mm hardened\" shackle. These are Kryptonite's own claims about its locks, not a Lock Desk test result.",
      "The way a lock is positioned matters as well. Secured by Design says to \"secure your bike as close to the stand as possible to give any thieves little or no room to manoeuvre\", and Police Scotland advises keeping \"locks off the floor (locks are easier to break on the ground)\".",
    ],
  },
  {
    h2: "What the Sold Secure grades mean",
    paragraphs: [
      "Sold Secure has four grades for ordinary bikes (Pedal Cycle): Diamond, Gold, Silver and Bronze. It describes each grade by the kind of thief and the tools used in the test:",
    ],
    bullets: [
      "**Diamond** is \"the highest grade for bicycle locks & security\", with \"our most indepth attack test\" using \"heavier duty tools including some powertools\".",
      "**Gold** is tested with \"an extended attack with heavy duty tools\", and with \"less tools than Diamond\".",
      "**Silver** is \"tested against an enhanced tool list\".",
      "**Bronze** is \"tested against a short attack using a single, easily concealed hand tool\".",
    ],
    after: [
      "Sold Secure says its bike lock tests cover \"common tools that bike thieves use, such as bolt croppers, angle grinders & drills\", and that \"each Sold Secure pedal cycle grading/rating is tested against tools for a specific amount of time.\" Its public ratings pages do not say which tools or how many minutes apply to each grade, so the grade shows a level of resistance rather than a time.",
      "There is also a separate set of grades for e-bikes and motorcycles (Powered Cycle), which has Gold and Diamond only. Sold Secure says Pedal Cycle Diamond \"is equivalent to Powered Cycle Gold\" and that both are \"tested using the same tools, attack methods, and time limits\".",
    ],
  },
  {
    h2: "Angle grinders are a different threat",
    paragraphs: [
      "A bolt cutter squeezes through metal, while an angle grinder cuts through it with a spinning disc, so a shackle that resists one is not necessarily strong against the other. Sold Secure makes this distinction for its e-bike and motorcycle grades: \"in our Powered Cycle category, Diamond-rated products are tested against angle grinder attacks, whereas the Gold standard does not include angle grinders in the attack test.\" Avon and Somerset Police say Sold Secure \"diamond-grade locks ... offer excellent protection and can be angle-grinder resistant\".",
      "For how maker \"anti-grinder\" claims sit next to the Sold Secure grade, see [what to look for in an anti-grinder bike lock](/for/anti-grinder).",
    ],
  },
  {
    h2: "What the police and Secured by Design advise",
    paragraphs: [
      "Police Scotland says to \"choose a Sold Secure bike lock\" and \"make sure it is a D-lock or thick cable lock\". BikeRegister, which describes itself as a police-approved marking scheme, says to \"make sure you buy a certified Sold Secure lock\".",
      "Secured by Design says \"cheap cable locks ... won't stop a thief as they can be removed in seconds\", and that \"it can take thieves as little as a few seconds to cut through some locks that haven't achieved the Police Preferred Specification\". It also says all SBD-approved cycle locks \"have been independently accredited to the Sold Secure standard\". For a high-value e-bike, it suggests \"a cycle lock with a high security rating and with technology to resist attack by battery powered angle grinders\".",
      "If your insurance policy names a Sold Secure grade, match that grade first. Then check that the lock closes round your stand and frame, and that you are happy to carry it.",
    ],
  },
];

export const BOLT_FAQS: GapFaq[] = [
  {
    q: "Are bolt croppers the same as bolt cutters?",
    a: "Bolt croppers is the usual UK term for bolt cutters. Sold Secure lists \"bolt cropping\" among the attack methods it tests against, and Kryptonite uses \"bolt cutters\" in its shackle claims.",
  },
  {
    q: "Does a thicker shackle mean a lock resists bolt cutters?",
    a: "Not on its own. Kryptonite claims bolt-cutter resistance for both the 13 mm Evolution Mini-7 shackle and the 18 mm New York Fahgettaboudit Mini shackle. The Sold Secure grade looks at how the whole lock performs in an attack test. [Shackle size and how to judge lock security](/guide/shackle-size-lock-security) explains the difference between shackle thickness and locking area.",
  },
  {
    q: "Will a lock that resists bolt cutters also resist an angle grinder?",
    a: "Not necessarily. Sold Secure only names angle grinders in the attack test for Powered Cycle Diamond. See [what to look for in an anti-grinder bike lock](/for/anti-grinder) for the Diamond locks sold with anti-grinder claims.",
  },
];
