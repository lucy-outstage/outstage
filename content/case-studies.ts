/**
 * Case study data.
 *
 * To add a new case study: copy an existing entry, change the slug, fill in
 * the fields, and save. The site will pick it up automatically.
 *
 * `slug` becomes the URL: /work/<slug>
 * `industries` and `workTypes` drive the portfolio filters.
 * `category` drives the homepage grouping.
 */

export type Metric = {
  value: string;
  label: string;
};

export type CaseStudy = {
  slug: string;
  company: string;
  industry: string;
  industries: Industry[];
  workTypes: WorkType[];
  category: Category;
  acquiredBy?: string;
  affiliation?: string;
  engagementType: string;
  oneLineChallenge: string;
  description: string;
  context?: string;
  audience?: string;
  challenge?: string;
  methodology?: string[];
  metrics: Metric[];
  focusAreas: string[];
  featured?: boolean;
};

export type Industry =
  | "Fintech"
  | "Payments"
  | "Telecom"
  | "AI"
  | "SaaS"
  | "Travel Tech"
  | "Digital Assets"
  | "Workforce Software";

export type WorkType =
  | "GTM Foundations"
  | "Ecosystem GTM"
  | "Employee Advocacy"
  | "Event-Led GTM"
  | "AI Enablement"
  | "Outbound Systems"
  | "Thought Leadership";

export type Category =
  | "Infrastructure & Payments GTM"
  | "Enterprise & AI Enablement"
  | "LinkedIn & Employee Advocacy"
  | "Event-Led GTM Activations"
  | "Startup GTM Foundations";

export const INDUSTRIES: Industry[] = [
  "Fintech",
  "Payments",
  "Telecom",
  "AI",
  "SaaS",
  "Travel Tech",
  "Digital Assets",
  "Workforce Software",
];

export const WORK_TYPES: WorkType[] = [
  "GTM Foundations",
  "Ecosystem GTM",
  "Employee Advocacy",
  "Event-Led GTM",
  "AI Enablement",
  "Outbound Systems",
  "Thought Leadership",
];

export const CATEGORIES: Category[] = [
  "Infrastructure & Payments GTM",
  "Enterprise & AI Enablement",
  "LinkedIn & Employee Advocacy",
  "Event-Led GTM Activations",
  "Startup GTM Foundations",
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "conferma",
    company: "Conferma",
    industry: "Virtual Payments Infrastructure",
    industries: ["Fintech", "Payments", "Travel Tech"],
    workTypes: [
      "Ecosystem GTM",
      "GTM Foundations",
      "Thought Leadership",
      "Outbound Systems",
    ],
    category: "Infrastructure & Payments GTM",
    acquiredBy: "Mastercard",
    engagementType: "Long-term GTM partnership",
    oneLineChallenge:
      "Scale a virtual card infrastructure across global banking and corporate travel ecosystems.",
    description:
      "Supported one of the world's leading virtual card infrastructures during rapid global ecosystem expansion across banking and corporate travel.",
    context:
      "Conferma operates the rails behind virtual card payments for many of the world's largest issuers and travel management companies. As the business approached its acquisition by Mastercard, it needed to scale a repeatable, white-label GTM system across an expanding partner ecosystem — without losing the precision required by enterprise banking partners.",
    audience:
      "Issuer banks, travel management companies, corporate travel buyers, payments teams inside global enterprises.",
    challenge:
      "A complex, infrastructure-led product needed to land cleanly with two very different audiences — bank issuers and travel buyers — across dozens of markets, partners, and Visa-led launches. Existing GTM was bespoke per partner, slow to replicate, and hard to scale.",
    methodology: [
      "Built repeatable, white-label GTM systems usable across global issuer-bank ecosystems.",
      "Structured co-branded launch playbooks tied to Visa and Mastercard programmes.",
      "Designed sales enablement, positioning, and educational assets for issuer activation.",
      "Developed thought leadership programmes to support category education and partner pull-through.",
      "Operationalised a ~$3M GTM ecosystem activation around Visa launches.",
    ],
    metrics: [
      { value: "30 → 60", label: "Banking partners scaled" },
      { value: "100 → 400", label: "TMC partner growth" },
      { value: "$3M", label: "GTM ecosystem activation" },
      { value: "Global", label: "White-label GTM rollout" },
    ],
    focusAreas: [
      "Partner launches",
      "Ecosystem GTM",
      "Sales enablement",
      "Enterprise positioning",
      "Banking activation",
      "Thought leadership",
      "Co-branded GTM",
    ],
    featured: true,
  },
  {
    slug: "visa-commercial-pay",
    company: "Visa Commercial Pay",
    industry: "Enterprise Payments",
    industries: ["Payments", "Fintech"],
    workTypes: [
      "GTM Foundations",
      "Ecosystem GTM",
      "Thought Leadership",
    ],
    category: "Infrastructure & Payments GTM",
    affiliation: "Embedded launch leadership via Conferma infrastructure",
    engagementType: "Embedded GTM leadership",
    oneLineChallenge:
      "Operationalise the global rollout of Visa Commercial Pay across issuer banks.",
    description:
      "Worked as a dedicated GTM resource supporting rollout of Visa Commercial Pay powered by Conferma infrastructure.",
    context:
      "Visa Commercial Pay is the rebrand and consolidation of Visa's enterprise virtual payments offering, powered by Conferma. Issuer banks across multiple regions needed to be enabled to launch, sell, and explain the proposition to their corporate customers.",
    audience:
      "Issuer banks, Visa regional teams, corporate customers of issuing banks.",
    challenge:
      "A category-defining product needed coherent positioning, training, and launch materials that would work across many issuer banks — each with its own brand voice, regional nuance, and sales motion.",
    methodology: [
      "Built launch systems for banking ecosystems across multiple regions.",
      "Created positioning, messaging, training, and GTM assets for issuer enablement.",
      "Helped operationalise Visa's commercial virtual payments rollout end to end.",
      "Aligned launch materials between Visa, Conferma, and partner banks.",
    ],
    metrics: [
      { value: "Global", label: "Issuer-bank enablement" },
      { value: "Multi-region", label: "Launch systems built" },
      { value: "End-to-end", label: "GTM asset coverage" },
    ],
    focusAreas: [
      "Issuer enablement",
      "Banking GTM",
      "Sales training",
      "Product launches",
      "Ecosystem education",
      "Enterprise payments positioning",
    ],
    featured: true,
  },
  {
    slug: "bitpanda",
    company: "Bitpanda",
    industry: "Digital Assets Infrastructure",
    industries: ["Digital Assets", "Fintech"],
    workTypes: [
      "GTM Foundations",
      "Ecosystem GTM",
      "Thought Leadership",
      "Employee Advocacy",
    ],
    category: "Infrastructure & Payments GTM",
    affiliation: "Bitpanda Technology Solutions (BTS)",
    engagementType: "GTM repositioning + ecosystem enablement",
    oneLineChallenge:
      "Reposition a crypto brand into a regulated digital assets infrastructure provider for banks.",
    description:
      "Supported Bitpanda Technology Solutions during the crypto downturn and enterprise infrastructure expansion phase.",
    context:
      "During the post-2022 crypto downturn, Bitpanda's B2B arm needed to evolve from a crypto-flavoured story toward a regulated, enterprise-grade digital assets infrastructure narrative — one that would resonate with banks and fintechs, not retail traders.",
    audience:
      "Tier-1 and challenger banks, regulated fintechs, treasury and digital asset teams inside European financial institutions.",
    challenge:
      "The market read 'crypto' before it read 'infrastructure'. The team needed a credibility-first GTM narrative for banking buyers, while continuing to support active enterprise partners through the downturn.",
    methodology: [
      "Repositioned BTS from 'crypto' toward regulated digital assets infrastructure.",
      "Supported partner enablement with N26, Lydia, and Plum.",
      "Expanded GTM narratives beyond retail crypto into enterprise infrastructure.",
      "Built executive-led thought leadership systems for category education.",
    ],
    metrics: [
      { value: "Repositioned", label: "From crypto to regulated infra" },
      { value: "N26 · Lydia · Plum", label: "Partner enablement supported" },
      { value: "Executive-led", label: "Thought leadership built" },
    ],
    focusAreas: [
      "Infrastructure positioning",
      "Banking enablement",
      "Fintech partnerships",
      "Ecosystem GTM",
      "Thought leadership",
      "LinkedIn-led visibility",
    ],
    featured: true,
  },
  {
    slug: "vonage-ericsson",
    company: "Vonage / Ericsson",
    industry: "Telecom Infrastructure & AI Enablement",
    industries: ["Telecom", "AI"],
    workTypes: [
      "AI Enablement",
      "Outbound Systems",
      "Employee Advocacy",
      "Event-Led GTM",
    ],
    category: "Enterprise & AI Enablement",
    engagementType: "Enterprise outbound + AI GTM enablement",
    oneLineChallenge:
      "Modernise enterprise outbound and seller visibility across a 300+ seller organisation.",
    description:
      "Supporting enterprise outbound, AI-enabled GTM systems, and seller positioning across a 300+ seller organisation.",
    context:
      "Vonage, part of Ericsson, sells into enterprise communications, network APIs, and AI-driven customer engagement. With a global seller base, the GTM motion needed to absorb AI tooling, account-based outbound, and a more visible seller presence on LinkedIn — without overwhelming reps.",
    audience:
      "Enterprise buyers across CX, customer engagement, communications APIs, and emerging network-AI use cases.",
    challenge:
      "Hundreds of sellers, fragmented outbound, no consistent visibility on LinkedIn, and an emerging need to bring AI-assisted research and prospecting workflows into daily seller habits.",
    methodology: [
      "Introduced AI-assisted outbound and research workflows across enterprise sellers.",
      "Supported seller positioning across enterprise segments and verticals.",
      "Activated LinkedIn visibility systems for the seller organisation.",
      "Enabled SKO Barcelona visibility activation for 300+ employees.",
    ],
    metrics: [
      { value: "300+", label: "Sellers activated" },
      { value: "AI-assisted", label: "Outbound + research workflows" },
      { value: "SKO Barcelona", label: "Org-wide visibility activation" },
    ],
    focusAreas: [
      "AI GTM systems",
      "Outbound enablement",
      "Enterprise segmentation",
      "Employee advocacy",
      "LinkedIn positioning",
      "Seller visibility",
      "AI-assisted workflows",
    ],
    featured: true,
  },
  {
    slug: "hotelhub",
    company: "HotelHub",
    industry: "Corporate Travel Infrastructure",
    industries: ["Travel Tech", "SaaS"],
    workTypes: [
      "GTM Foundations",
      "Ecosystem GTM",
      "Outbound Systems",
      "Thought Leadership",
    ],
    category: "Startup GTM Foundations",
    acquiredBy: "S4BT",
    engagementType: "Ecosystem positioning + outbound system",
    oneLineChallenge:
      "Build pipeline and ecosystem visibility inside the global corporate travel market ahead of acquisition.",
    description:
      "Supported ecosystem positioning and GTM visibility inside the global corporate travel market.",
    context:
      "HotelHub sits inside the corporate travel infrastructure stack — a tightly networked, relationship-led market where the right meetings and the right narrative compound. The business needed both pipeline and visibility ahead of a strategic acquisition.",
    audience:
      "Travel management companies, hotel programme managers, corporate travel buyers, and ecosystem partners.",
    challenge:
      "A category-leading product with limited share of voice in trade media and an inconsistent outbound motion. Pipeline depended on relationships that weren't being systematically captured.",
    methodology: [
      "Built outbound systems generating 12+ strategic meetings per month.",
      "Secured 50+ trade and travel media placements.",
      "Structured GTM and messaging foundations across the team.",
      "Supported positioning during the acquisition period.",
    ],
    metrics: [
      { value: "12+", label: "Strategic meetings / month" },
      { value: "50+", label: "Trade & travel media placements" },
      { value: "Acquired", label: "GTM support through acquisition" },
    ],
    focusAreas: [
      "Ecosystem mapping",
      "Travel infrastructure GTM",
      "PR amplification",
      "Outbound systems",
      "Relationship-led growth",
    ],
  },
  {
    slug: "vaibe",
    company: "vaibe",
    industry: "Workforce SaaS",
    industries: ["Workforce Software", "SaaS"],
    workTypes: [
      "Outbound Systems",
      "Employee Advocacy",
      "GTM Foundations",
    ],
    category: "LinkedIn & Employee Advocacy",
    affiliation: "Venture linked to Körber",
    engagementType: "Outbound + employee advocacy build-out",
    oneLineChallenge:
      "Stand up a repeatable outbound motion and turn the team into a visible market presence.",
    description:
      "Supported outbound structure, employee advocacy, and operational GTM systems.",
    context:
      "vaibe is a workforce engagement SaaS venture connected to Körber. With a small but ambitious GTM team, it needed an outbound system that produced reliable meetings each month, plus a presence on LinkedIn that matched the quality of the product.",
    audience:
      "Operations leaders inside frontline-heavy workforces — logistics, manufacturing, retail, field operations.",
    challenge:
      "A 5-person outbound team with no consistent meeting pipeline, and a team that wasn't visible on LinkedIn. Both gaps were limiting growth velocity.",
    methodology: [
      "Led enablement for a 5-person outbound team.",
      "Built outbound playbooks, sequencing, and weekly cadence routines.",
      "Transitioned employees from zero posting to consistent LinkedIn visibility.",
      "Built employee advocacy and positioning systems across the team.",
    ],
    metrics: [
      { value: "~11", label: "Meetings / rep / month" },
      { value: "5-person", label: "Outbound team enabled" },
      { value: "0 → consistent", label: "LinkedIn team visibility" },
    ],
    focusAreas: [
      "SDR enablement",
      "Employee advocacy",
      "LinkedIn positioning",
      "Outbound systems",
      "Operational SaaS GTM",
    ],
  },
  {
    slug: "kiin",
    company: "Kiin",
    industry: "Team-Led LinkedIn GTM",
    industries: ["SaaS"],
    workTypes: ["Employee Advocacy", "GTM Foundations", "Thought Leadership"],
    category: "LinkedIn & Employee Advocacy",
    engagementType: "Team-wide LinkedIn GTM system",
    oneLineChallenge:
      "Convert founder-led visibility into team-wide inbound demand generation.",
    description:
      "Helping transform founder-led visibility into team-wide inbound demand generation.",
    context:
      "Kiin's growth had been founder-led — a single visible voice driving inbound. The team wanted to scale the engine by turning every team member into a credible, consistent voice in the market, without diluting the founder narrative.",
    audience:
      "Operators and founders in B2B who buy through LinkedIn and trust people, not company pages.",
    challenge:
      "Concentrating inbound demand on a single founder creates a ceiling. The team needed a repeatable system for team-wide visibility that produced predictable monthly inbound per profile.",
    methodology: [
      "Structured LinkedIn positioning systems for the full agency team.",
      "Built frameworks targeting ~4 inbound leads per profile per month.",
      "Codified content cadences, voice, and positioning per team member.",
      "Supported scaling from 0 → 20 clients in year one.",
    ],
    metrics: [
      { value: "~4", label: "Inbound leads / profile / month" },
      { value: "0 → 20", label: "Clients in year one" },
      { value: "Team-wide", label: "Founder-to-team visibility transfer" },
    ],
    focusAreas: [
      "Employee advocacy",
      "LinkedIn systems",
      "Founder visibility",
      "GTM amplification",
      "Inbound positioning",
    ],
  },
  {
    slug: "metaco",
    company: "Metaco",
    industry: "Institutional Digital Asset Infrastructure",
    industries: ["Digital Assets", "Fintech"],
    workTypes: ["Thought Leadership", "GTM Foundations"],
    category: "Infrastructure & Payments GTM",
    acquiredBy: "Ripple",
    engagementType: "Institutional thought leadership programme",
    oneLineChallenge:
      "Build category education for institutional stablecoins and digital asset custody ahead of acquisition.",
    description:
      "Built institutional thought leadership and category education around stablecoins and digital asset custody.",
    context:
      "Metaco operated at the institutional end of digital asset infrastructure — custody, tokenisation, and stablecoin rails for tier-1 banks. The acquisition by Ripple required a credible, sustained executive narrative to support the category, not just the company.",
    audience:
      "Tier-1 banks, custodians, central banks, regulators, and institutional digital asset teams.",
    challenge:
      "Institutional buyers don't move on hype — they move on category understanding. Metaco needed a thought leadership engine that translated highly technical infrastructure into an institutional narrative.",
    methodology: [
      "Built a stablecoin thought leadership library spanning regulation, custody, and rails.",
      "Ghostwrote 15+ institutional infrastructure articles for executive bylines.",
      "Supported category positioning ahead of acquisition by Ripple.",
      "Aligned executive narratives with banking and regulatory framing.",
    ],
    metrics: [
      { value: "15+", label: "Institutional articles ghostwritten" },
      { value: "Acquired", label: "Category support through Ripple deal" },
      { value: "Stablecoin-led", label: "Thought leadership library" },
    ],
    focusAreas: [
      "Executive positioning",
      "Institutional education",
      "Stablecoins",
      "Fintech infrastructure narratives",
    ],
  },
  {
    slug: "web-summit",
    company: "Web Summit",
    industry: "Founder Visibility & Ecosystem Amplification",
    industries: ["SaaS", "AI", "Fintech"],
    workTypes: ["Event-Led GTM", "Employee Advocacy", "Thought Leadership"],
    category: "Event-Led GTM Activations",
    engagementType: "Multi-company event-led GTM programme",
    oneLineChallenge:
      "Turn a week of conference activity into months of GTM compounding for 20+ companies.",
    description:
      "Supported 20+ companies with founder visibility, LinkedIn amplification, executive photography, event-led GTM, relationship storytelling, and strategic meeting visibility.",
    context:
      "Web Summit attracts thousands of founders, operators, and buyers — but most companies leave with photos, not pipeline. Outstage operates an on-the-ground GTM activation programme that turns the event into an ecosystem play.",
    audience:
      "Founders and GTM leaders at growth-stage B2B technology companies attending Web Summit.",
    challenge:
      "Conferences are noisy and ephemeral. The default outcome is a few selfies and zero pipeline lift. Companies needed a system that captured strategic meetings, surfaced ecosystem positioning, and compounded into post-event momentum.",
    methodology: [
      "Operated on-site visibility programmes across 20+ companies.",
      "Captured executive photography, strategic meetings, and relationship moments.",
      "Amplified founders and teams via LinkedIn during and after the event.",
      "Built post-event narrative arcs that converted attendance into pipeline.",
    ],
    metrics: [
      { value: "20+", label: "Companies supported" },
      { value: "Multi-day", label: "On-site GTM activation" },
      { value: "Pipeline-linked", label: "Post-event amplification" },
    ],
    focusAreas: [
      "Founder visibility",
      "LinkedIn amplification",
      "Executive photography",
      "Event-led GTM",
      "Relationship storytelling",
      "Strategic meeting visibility",
    ],
    featured: true,
  },
  {
    slug: "mobile-world-congress",
    company: "Mobile World Congress",
    industry: "Telecom & AI Ecosystem Positioning",
    industries: ["Telecom", "AI"],
    workTypes: ["Event-Led GTM", "Employee Advocacy", "Thought Leadership"],
    category: "Event-Led GTM Activations",
    engagementType: "Event-led GTM activation across telecom & AI",
    oneLineChallenge:
      "Turn MWC Barcelona into compounding ecosystem visibility for telecom and AI companies.",
    description:
      "Supported GTM visibility and ecosystem amplification at MWC Barcelona, including founder positioning, executive photography, strategic meeting capture, event-led LinkedIn amplification, and relationship visibility systems.",
    context:
      "MWC is the world's most concentrated telecom and connectivity ecosystem moment. Outstage runs an on-the-ground GTM activation programme that turns the week into a structured ecosystem narrative — for sellers, founders, and partner teams.",
    audience:
      "Telecom buyers, network and AI ecosystem partners, enterprise communications buyers, and operator teams.",
    challenge:
      "MWC compresses an entire ecosystem into a few halls. The risk is high-quality meetings invisible to the rest of the market. The activation needed to make the work visible without making it loud.",
    methodology: [
      "Supported founder positioning and executive narratives across the week.",
      "Captured executive photography and strategic meeting moments on-site.",
      "Amplified key conversations via LinkedIn in real time.",
      "Built relationship-visibility systems linking on-site work to post-event pipeline.",
    ],
    metrics: [
      { value: "Multi-company", label: "Ecosystem activation" },
      { value: "On-site + LinkedIn", label: "Real-time amplification" },
      { value: "Post-event", label: "Pipeline-linked storytelling" },
    ],
    focusAreas: [
      "Founder positioning",
      "Executive photography",
      "Strategic meeting capture",
      "Event-led LinkedIn amplification",
      "Relationship visibility systems",
    ],
    featured: true,
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}

export function getRelatedCaseStudies(
  slug: string,
  limit = 3
): CaseStudy[] {
  const current = getCaseStudy(slug);
  if (!current) return [];

  // Prefer same category, then overlap by industry, then anything else.
  const sameCategory = caseStudies.filter(
    (cs) => cs.slug !== slug && cs.category === current.category
  );
  const sharedIndustry = caseStudies.filter(
    (cs) =>
      cs.slug !== slug &&
      cs.category !== current.category &&
      cs.industries.some((i) => current.industries.includes(i))
  );
  const other = caseStudies.filter(
    (cs) =>
      cs.slug !== slug &&
      cs.category !== current.category &&
      !cs.industries.some((i) => current.industries.includes(i))
  );

  return [...sameCategory, ...sharedIndustry, ...other].slice(0, limit);
}

export function getCaseStudiesByCategory(category: Category): CaseStudy[] {
  return caseStudies.filter((cs) => cs.category === category);
}
