/**
 * Site-wide content: nav, logos, what-we-do, industries, problems, methodology.
 *
 * This is the file you'll touch most often when updating the homepage.
 */

export const site = {
  brand: "Outstage",
  tagline: "GTM systems for complex B2B companies.",
  description:
    "Outstage helps fintech, SaaS, telecom, AI, and infrastructure companies turn complex products, people, and ecosystems into visible, trusted, pipeline-generating GTM systems.",
  bookCallUrl: "mailto:hello@outstage.com?subject=Intro%20call",
  contactEmail: "hello@outstage.com",
};

export const nav = [
  { label: "Work", href: "/portfolio" },
  { label: "Approach", href: "/approach" },
  { label: "About", href: "/about" },
];

/**
 * Logos shown in the proof strip on the homepage.
 * These render as text wordmarks (no image files needed).
 */
export const logos: string[] = [
  "Visa",
  "Conferma",
  "Mastercard",
  "Bitpanda",
  "Vonage",
  "Ericsson",
  "HotelHub",
  "Metaco",
  "Ripple",
  "vaibe",
  "Körber",
  "Kiin",
  "Web Summit",
  "MWC",
  "Vercel",
  "Atlassian",
  "Oracle",
];

export const whatWeDo = [
  {
    number: "01",
    title: "Positioning & GTM Foundations",
    description:
      "We help companies define positioning, clarify messaging, structure GTM systems, and turn complex products into repeatable commercial narratives.",
    bullets: [
      "Positioning and messaging",
      "GTM system architecture",
      "Sales and product alignment",
      "Repeatable commercial narratives",
    ],
    bestFor:
      "Infrastructure, APIs, enterprise SaaS, ecosystem businesses, white-label products.",
  },
  {
    number: "02",
    title: "Founder & Executive Visibility",
    description:
      "We turn founders, sellers, and operators into visible industry voices — increasing trust before the sales conversation starts.",
    bullets: [
      "LinkedIn positioning",
      "Executive thought leadership",
      "Employee advocacy systems",
      "Founder-to-team visibility transfer",
    ],
    bestFor:
      "Founder-led companies scaling visibility into the broader team and ecosystem.",
  },
  {
    number: "03",
    title: "Event-Led GTM Activation",
    description:
      "We transform conferences into GTM systems — strategic meeting amplification, ecosystem positioning, and post-event pipeline momentum.",
    bullets: [
      "Strategic meeting amplification",
      "Account visibility",
      "Ecosystem positioning",
      "Post-event pipeline momentum",
    ],
    bestFor:
      "Web Summit, MWC, fintech and telecom conferences, travel industry ecosystems.",
  },
];

export const industries: string[] = [
  "Fintech",
  "Payments",
  "Telecom",
  "SaaS",
  "AI",
  "Digital Assets",
  "Travel Tech",
  "Workforce Software",
  "Enterprise Infrastructure",
];

export const problems = [
  {
    title: "Strong product, unclear story",
    description:
      "The technology works. The narrative doesn't yet match the depth of what's been built.",
  },
  {
    title: "Founder-led growth is not scaling",
    description:
      "Inbound and trust concentrate around one voice. The team needs to carry weight too.",
  },
  {
    title: "Team invisible on LinkedIn",
    description:
      "Sellers, operators, and founders aren't visible in the markets they need to win.",
  },
  {
    title: "Outbound feels random",
    description:
      "No system, no rhythm, no segmentation — just hopeful sequences and inconsistent meetings.",
  },
  {
    title: "Technical product hard to explain",
    description:
      "Buyers can't articulate what you do internally. The story is too deep, too fast, or too jargoned.",
  },
  {
    title: "Events do not compound",
    description:
      "Conferences produce photos and selfies, not pipeline, positioning, or post-event lift.",
  },
  {
    title: "Sales and marketing disconnected",
    description:
      "Two functions running parallel motions instead of one GTM system.",
  },
  {
    title: "AI usage is chaotic",
    description:
      "Tools are everywhere, workflows are nowhere. AI is generating noise, not leverage.",
  },
  {
    title: "Partnerships are not activating",
    description:
      "Logos on a slide, not pipeline on the books. Co-sell motions stall after kickoff.",
  },
  {
    title: "Fast growth created messy GTM",
    description:
      "Speed produced sprawl. Positioning, sequences, and assets are now fragmented across teams.",
  },
];

export const methodology = [
  {
    step: "01",
    title: "Diagnose",
    description:
      "Pressure-test positioning, GTM systems, and ecosystem leverage. Understand the buying motion before changing it.",
  },
  {
    step: "02",
    title: "Position",
    description:
      "Sharpen the narrative. Make a complex product commercially understandable to buyers, partners, and ecosystems.",
  },
  {
    step: "03",
    title: "Activate",
    description:
      "Stand up the systems — outbound, advocacy, executive visibility, partner motions — that produce repeatable conversations.",
  },
  {
    step: "04",
    title: "Amplify",
    description:
      "Turn relationships, events, and proof into compounding visibility across LinkedIn, media, and ecosystem channels.",
  },
  {
    step: "05",
    title: "Operationalise",
    description:
      "Codify what works into playbooks, rhythms, and assets the team can run independently.",
  },
];
