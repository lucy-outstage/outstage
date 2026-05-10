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
  parentCompany?: string;
  affiliation?: string;
  location?: string;
  founded?: string;
  teamSize?: string;
  marketPosition?: string;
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
    location: "Manchester, UK",
    teamSize: "~40 → 250+ during tenure",
    engagementType: "Enterprise ecosystem GTM",
    oneLineChallenge:
      "Commercialise an invisible infrastructure product across a fragmented banking and travel ecosystem.",
    description:
      "Scaled virtual card infrastructure across banks, TMCs, and global travel ecosystems through repeatable white-label GTM systems — supporting growth from ~40 to 250+ employees and the lead-up to acquisition by Mastercard.",
    context:
      "At a time when corporate travel payments were rapidly digitising, Conferma was scaling virtual card infrastructure across banks, TMCs, and global travel ecosystems.",
    audience:
      "Global banks, card issuers, payment schemes, TMCs, CFOs, enterprise finance teams, and corporate travel leaders.",
    challenge:
      "The business needed to commercialise an invisible infrastructure product inside a highly fragmented B2B2B ecosystem where banks, travel companies, and enterprise buyers all needed different positioning, education, and activation strategies.",
    methodology: [
      "Built repeatable ecosystem GTM systems across partner launches and white-label product activation.",
      "Designed sales enablement, co-branded GTM, and banking enablement playbooks.",
      "Led thought leadership, PR, and event programmes targeting issuer and TMC audiences.",
      "Created reusable launch structures later deployed across major global banking partnerships.",
      "Operationalised partner onboarding and ecosystem education at scale.",
    ],
    metrics: [
      { value: "30 → 60", label: "Banking partners scaled" },
      { value: "100 → 400", label: "TMC relationships" },
      { value: "$3M", label: "GTM ecosystem activation" },
      { value: "Acquired", label: "By Mastercard" },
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
    industry: "Global Payments Infrastructure",
    industries: ["Payments", "Fintech"],
    workTypes: [
      "GTM Foundations",
      "Ecosystem GTM",
      "Thought Leadership",
    ],
    category: "Infrastructure & Payments GTM",
    location: "San Francisco, USA",
    teamSize: "34,000+ globally",
    marketPosition: "One of the world's largest payment networks",
    affiliation: "Embedded GTM leadership via Conferma infrastructure",
    engagementType: "Embedded GTM leadership",
    oneLineChallenge:
      "Operationalise and commercialise a new virtual payments category across a global issuer-bank ecosystem.",
    description:
      "Embedded GTM leadership for the launch of Visa Commercial Pay — Visa's global virtual payments suite (Travel, Mobile, B2B), powered operationally by Conferma technology.",
    context:
      "Through the strategic partnership between Visa and Conferma, Visa launched the Visa Commercial Pay portfolio — a global virtual payments infrastructure suite spanning Visa Commercial Pay Travel, Mobile, and B2B. The initiative became one of Visa's major pushes into modern virtual commercial payments.",
    audience:
      "Issuer banks, enterprise finance teams, CFO organisations, corporate travel programmes, procurement teams, payment product leaders, and commercial banking divisions.",
    challenge:
      "Visa needed to operationalise an entirely new virtual payments category across a complex issuer-bank ecosystem where most institutions still lacked positioning clarity, product education, GTM readiness, sales enablement, and virtual card adoption frameworks. The challenge was not only launching the technology — but enabling issuer banks globally to understand, position, sell, and operationalise virtual commercial payments inside their own ecosystems.",
    methodology: [
      "Acted as embedded GTM and launch resource across positioning, messaging, and issuer-bank enablement.",
      "Built partner launch structures, segmentation, sales enablement, and co-branded GTM assets.",
      "Created launch playbooks, product education, and enterprise commercial narratives.",
      "Transformed Conferma's infrastructure positioning into Visa-branded enterprise products deployable across issuer-bank ecosystems globally.",
      "Trained sales organisations, supported bank activation, and structured ecosystem rollout strategies.",
    ],
    metrics: [
      { value: "Global", label: "Issuer-bank rollout" },
      { value: "$3M", label: "Ecosystem activation managed" },
      { value: "20 → 90+", label: "Conferma issuer relationships" },
      { value: "Multi-product", label: "Travel · Mobile · B2B" },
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
    location: "Vienna, Austria",
    teamSize: "~700 → 1,400 → 700 during period",
    marketPosition: "Multi-billion euro fintech",
    affiliation: "Bitpanda Technology Solutions (BTS)",
    engagementType: "Fractional / strategic GTM support",
    oneLineChallenge:
      "Reposition crypto narratives into regulated digital assets infrastructure for banks and fintechs.",
    description:
      "Fractional GTM support during one of the most volatile periods in crypto markets — repositioning Bitpanda Technology Solutions as regulated white-label digital assets infrastructure for banks, neobanks, and fintechs.",
    context:
      "During one of the most volatile periods in crypto markets, Bitpanda Technology Solutions was positioning itself as regulated digital assets infrastructure for banks and fintechs.",
    audience:
      "Banks, neobanks, fintechs, wealth platforms, product teams, innovation leaders, and regulated financial institutions.",
    challenge:
      "The company needed to move away from speculative crypto narratives and convince regulated financial institutions that digital assets infrastructure could become a credible long-term banking product category.",
    methodology: [
      "Applied ecosystem GTM frameworks across white-label banking enablement and partner activation.",
      "Built executive positioning and thought leadership programmes for institutional audiences.",
      "Developed LinkedIn-led GTM and fintech ecosystem storytelling.",
      "Reframed 'crypto' into broader digital assets infrastructure for regulated buyers.",
      "Supported enterprise sales with market education and category-level narratives.",
    ],
    metrics: [
      { value: "Repositioned", label: "Crypto → regulated infra" },
      { value: "N26 · Lydia · Plum", label: "Partner enablement supported" },
      { value: "Executive-led", label: "Thought leadership programme" },
      { value: "Multi-asset", label: "Narrative expansion" },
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
    industry: "CPaaS, Telecom APIs & AI Infrastructure",
    industries: ["Telecom", "AI"],
    workTypes: [
      "AI Enablement",
      "Outbound Systems",
      "Employee Advocacy",
      "Event-Led GTM",
    ],
    category: "Enterprise & AI Enablement",
    parentCompany: "Ericsson",
    teamSize: "300+ sellers supported",
    marketPosition: "Acquired by Ericsson for ~$6.2B",
    engagementType: "Fractional GTM & enablement advisory",
    oneLineChallenge:
      "Modernise enterprise outbound, AI workflows, and seller visibility across a 300+ seller organisation.",
    description:
      "Fractional GTM and enablement advisory across Vonage's enterprise sales organisation following its acquisition by Ericsson — repositioning beyond commoditised CPaaS into Network APIs, AI enablement, and telecom-powered enterprise infrastructure.",
    context:
      "Following its acquisition by Ericsson, Vonage began repositioning itself beyond commoditised CPaaS into Network APIs, AI enablement, verification, and telecom-powered enterprise infrastructure.",
    audience:
      "Enterprise IT leaders, CX leaders, telecom operators, security teams, product leaders, developers, customer engagement teams, and digital transformation buyers.",
    challenge:
      "The organisation needed to simplify an increasingly broad and technically complex solution set across a large enterprise sales environment where sellers struggled with positioning consistency, segmentation discipline, and modern outbound execution.",
    methodology: [
      "Built and coached enterprise outbound systems and segmentation frameworks.",
      "Activated LinkedIn-led GTM and seller positioning across enterprise verticals.",
      "Implemented AI-assisted sales enablement using Glean integrated across Salesforce, Gong, Snowflake, and BI systems.",
      "Ran workshop facilitation, account-based targeting playbooks, and sales research routines.",
      "Operationalised AI workflows across daily seller habits.",
    ],
    metrics: [
      { value: "300+", label: "Sellers supported" },
      { value: "AI-assisted", label: "Outbound + research workflows" },
      { value: "Glean", label: "Integrated across SFDC · Gong · Snowflake" },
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
    industry: "Corporate Hotel Distribution Infrastructure",
    industries: ["Travel Tech", "SaaS"],
    workTypes: [
      "GTM Foundations",
      "Ecosystem GTM",
      "Outbound Systems",
      "Thought Leadership",
    ],
    category: "Startup GTM Foundations",
    acquiredBy: "S4BT",
    location: "London, UK",
    engagementType: "Fractional GTM & PR advisory",
    oneLineChallenge:
      "Make a hotel distribution infrastructure commercially understandable to TMCs and corporate travel buyers.",
    description:
      "Fractional GTM and PR advisory inside the corporate hotel booking and distribution ecosystem — connecting hotel content providers, TMCs, OBTs, and business travellers in the lead-up to acquisition by S4BT.",
    context:
      "HotelHub operates within the corporate hotel booking and distribution ecosystem, connecting hotel content providers, TMCs, OBTs, and business travellers.",
    audience:
      "TMCs, corporate travel leaders, OBT providers, hotel distribution teams, procurement teams, and travel operations leaders.",
    challenge:
      "The business needed stronger market visibility and clearer positioning inside a fragmented hotel distribution ecosystem where many buyers still did not fully understand the operational and commercial value of modern hotel aggregation infrastructure.",
    methodology: [
      "Built outbound strategy and TMC ecosystem mapping.",
      "Ran PR distribution and industry positioning across business travel and trade media.",
      "Designed relationship-led GTM and content strategy for corporate travel audiences.",
      "Structured sales enablement and market education materials.",
      "Helped the business become commercially understandable inside the travel ecosystem.",
    ],
    metrics: [
      { value: "12+", label: "Strategic meetings / month" },
      { value: "50+", label: "Trade & travel media placements" },
      { value: "Acquired", label: "By S4BT" },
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
      "Supported outbound structure, employee advocacy, and operational GTM systems for a Körber-linked workforce engagement venture.",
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
    industry: "LinkedIn Ads & B2B GTM Systems",
    industries: ["SaaS"],
    workTypes: ["Employee Advocacy", "GTM Foundations", "Thought Leadership"],
    category: "LinkedIn & Employee Advocacy",
    location: "Portugal",
    engagementType: "Team-wide LinkedIn GTM system",
    oneLineChallenge:
      "Convert founder-led visibility into team-wide inbound demand generation.",
    description:
      "A specialist GTM agency combining LinkedIn ads, founder content, and signal-based outbound. We helped Kiin operationalise founder-led visibility into a scalable, team-wide LinkedIn GTM system.",
    context:
      "Kiin rapidly established itself as a modern LinkedIn-led GTM agency focused on helping sales-led B2B SaaS companies generate pipeline through founder visibility, signal-based outbound, and full-funnel LinkedIn advertising systems.",
    audience:
      "B2B SaaS founders, demand generation leaders, growth and revenue teams, and venture-backed sales-led SaaS companies.",
    challenge:
      "The agency wanted to evolve beyond founder-led visibility and operationalise a scalable GTM system where the entire team could become visible LinkedIn operators capable of generating inbound demand individually rather than relying on a single personal brand.",
    methodology: [
      "Structured personal positioning systems across the full agency team.",
      "Built ICP-focused thought leadership and LinkedIn content systems per profile.",
      "Optimised profiles for inbound conversion and ran founder-to-team positioning transfer.",
      "Designed inbound/outbound signal generation routines and network expansion playbooks.",
      "Codified relationship-led GTM as a repeatable team-wide system.",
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
    location: "Switzerland",
    engagementType: "Advisory & thought leadership support",
    oneLineChallenge:
      "Build category education for institutional stablecoins and digital asset custody ahead of acquisition.",
    description:
      "Built institutional thought leadership and category education around stablecoins, custody, and digital asset infrastructure during the period leading up to acquisition by Ripple.",
    context:
      "As institutional adoption of digital assets accelerated, Metaco was positioning itself as one of the leading institutional custody infrastructure providers globally, during the period leading up to its acquisition by Ripple.",
    audience:
      "Banks, institutional investors, custody providers, digital asset infrastructure teams, enterprise finance leaders, and crypto-native financial institutions.",
    challenge:
      "The business needed stronger executive positioning and category education around stablecoins, institutional custody, and enterprise-grade digital asset infrastructure for banking and institutional audiences.",
    methodology: [
      "Built a stablecoin-focused executive thought leadership library.",
      "Ghostwrote 15+ long-form institutional infrastructure articles.",
      "Translated highly technical blockchain infrastructure into commercially understandable narratives.",
      "Supported executive positioning and category education through the Ripple acquisition.",
    ],
    metrics: [
      { value: "15+", label: "Institutional articles ghostwritten" },
      { value: "Acquired", label: "By Ripple" },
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
    slug: "credissimo",
    company: "Credissimo",
    industry: "Consumer Lending Fintech",
    industries: ["Fintech"],
    workTypes: ["GTM Foundations", "Outbound Systems"],
    category: "Startup GTM Foundations",
    location: "Sofia, Bulgaria",
    founded: "2007",
    teamSize: "~5 employees at time",
    engagementType: "Advisory / early-stage GTM support",
    oneLineChallenge:
      "Prove that consumers would adopt online-first lending in a market still dominated by physical branches.",
    description:
      "Early-stage GTM support for one of Bulgaria's first fully digital consumer lending platforms — building the foundational marketing systems that scaled the business toward 100,000+ loan applications.",
    context:
      "At a time when digital lending was still emerging in Eastern Europe, Credissimo was building one of Bulgaria's earliest fully digital lending platforms.",
    audience:
      "Underbanked consumers, digitally native borrowers, and consumers rejected by traditional banks.",
    challenge:
      "The company needed to prove that consumers would trust and adopt online-first lending in a market still heavily reliant on physical branches and offline financial services.",
    methodology: [
      "Built foundational experimentation systems across landing pages, paid acquisition, and SEO.",
      "Designed conversion-focused messaging and digital-first positioning.",
      "Partnered closely with leadership to establish the company's first scalable marketing framework.",
      "Created repeatable patterns later inherited by the growing internal team.",
    ],
    metrics: [
      { value: "100,000+", label: "Loan applications scaled toward" },
      { value: "~60% YoY", label: "Growth supported" },
      { value: "Foundational", label: "Marketing frameworks built" },
    ],
    focusAreas: [
      "Digital-first positioning",
      "Paid acquisition",
      "SEO",
      "Conversion messaging",
      "Marketing experimentation",
      "Early-stage GTM frameworks",
    ],
  },
  {
    slug: "kintec",
    company: "Kintec",
    industry: "Cloud Accounting & Payroll SaaS",
    industries: ["SaaS"],
    workTypes: [
      "GTM Foundations",
      "Outbound Systems",
      "Thought Leadership",
    ],
    category: "Startup GTM Foundations",
    location: "Manchester, UK",
    teamSize: "~10 employees at time",
    marketPosition: "Founded by former Sage employees",
    engagementType: "Hands-on GTM build",
    oneLineChallenge:
      "Translate a technical payroll product into a trusted, commercially understandable solution.",
    description:
      "Built end-to-end GTM foundations for a UK contractor payroll SaaS — taking the business from ~£300K to £1M+ ARR through positioning, CRM, sales enablement, and customer retention systems.",
    context:
      "As UK contractor payroll software was shifting from legacy systems toward cloud infrastructure, Kintec was modernising payroll and accounting operations for umbrella companies and accountants.",
    audience:
      "Umbrella companies, payroll operators, contractor accountants, and SME finance teams.",
    challenge:
      "The business needed its first structured GTM and marketing infrastructure capable of translating a highly technical product into a trusted, commercially understandable solution for a relationship-driven B2B market.",
    methodology: [
      "Built positioning and messaging frameworks across the full product line.",
      "Implemented HubSpot CRM and rebuilt the website around the new narrative.",
      "Designed sales enablement systems and customer focus group routines.",
      "Layered in outbound support, event-led growth, and retention feedback loops.",
      "Translated technical product features into commercially understandable customer value.",
      "Supported board-level fundraising preparation.",
    ],
    metrics: [
      { value: "£300K → £1M+", label: "ARR growth supported" },
      { value: "First", label: "Repeatable GTM systems built" },
      { value: "End-to-end", label: "Sales + retention frameworks" },
    ],
    focusAreas: [
      "Positioning and messaging",
      "HubSpot CRM",
      "Website rebuild",
      "Sales enablement",
      "Customer retention",
      "Event-led growth",
      "Fundraising support",
    ],
  },
  {
    slug: "iwoca",
    company: "iwoca",
    industry: "SME Lending Fintech",
    industries: ["Fintech"],
    workTypes: ["Outbound Systems"],
    category: "Startup GTM Foundations",
    location: "London, UK",
    engagementType: "Project-based outbound support",
    oneLineChallenge:
      "Generate qualified lending conversations in a competitive SME finance market.",
    description:
      "Project-based outbound support for one of Europe's leading SME lending fintechs — generating ~40 qualified meetings per month through trust-based, contextually relevant prospecting.",
    context:
      "iwoca became one of Europe's leading SME lending fintechs by providing faster and more flexible financing solutions for small businesses underserved by traditional banks.",
    audience:
      "SMB founders, SME operators, small business finance teams, retail and service businesses, and fast-growing SMEs.",
    challenge:
      "The business needed more consistent outbound acquisition systems capable of generating qualified lending conversations in a highly competitive SME finance market.",
    methodology: [
      "Built outbound systems around segmentation and trust-based messaging.",
      "Designed financing pain-point targeting and cold outbound sequencing.",
      "Layered in relationship-led prospecting and contextual outreach.",
      "Prioritised timing, relevance, and commercial context over volume-led prospecting.",
    ],
    metrics: [
      { value: "~40", label: "Qualified meetings / month" },
      { value: "Trust-based", label: "Outbound framework" },
      { value: "Refined", label: "From infrastructure markets" },
    ],
    focusAreas: [
      "SME outbound",
      "Segmentation",
      "Trust-based messaging",
      "Pain-point targeting",
      "Relationship-led prospecting",
    ],
  },
  {
    slug: "mailchimp-intuit",
    company: "Mailchimp / Intuit",
    industry: "SMB Marketing Automation SaaS",
    industries: ["SaaS"],
    workTypes: ["GTM Foundations"],
    category: "Startup GTM Foundations",
    parentCompany: "Intuit",
    engagementType: "Customer activation project support",
    oneLineChallenge:
      "Improve post-signup engagement and product activation across SMB customer cohorts.",
    description:
      "Customer activation and health workflow project for Mailchimp following its acquisition by Intuit — increasing active platform usage by ~50% across a managed cohort of 50+ SMB accounts.",
    context:
      "Following acquisition by Intuit, Mailchimp focused heavily on improving activation and long-term product usage across SMB customer cohorts.",
    audience:
      "SMB owners, ecommerce businesses, marketing teams, small business operators, and digital-first brands.",
    challenge:
      "The business needed stronger post-signup engagement and customer activation systems to improve retention and product adoption among SMB customers.",
    methodology: [
      "Built customer health checks and behavioural adoption tracking.",
      "Ran activation analysis across SMB customer cohorts.",
      "Designed retention support and structured onboarding workflows.",
      "Identified adoption blockers impacting long-term platform usage.",
    ],
    metrics: [
      { value: "50+", label: "SMB accounts managed" },
      { value: "+50%", label: "Active platform usage" },
      { value: "Behavioural", label: "Adoption tracking installed" },
    ],
    focusAreas: [
      "Customer activation",
      "Onboarding",
      "Health workflows",
      "Behavioural adoption",
      "SMB retention",
    ],
  },
  {
    slug: "grapevine",
    company: "Grapevine",
    industry: "Conversational AI for Corporate Travel",
    industries: ["AI", "Travel Tech"],
    workTypes: [
      "Outbound Systems",
      "Thought Leadership",
      "GTM Foundations",
    ],
    category: "Startup GTM Foundations",
    engagementType: "Advisory support",
    oneLineChallenge:
      "Build founder-led, conversation-first outreach in a relationship-driven travel ecosystem.",
    description:
      "Advisory support for a conversational AI startup in corporate travel — turning podcast-style outreach and founder-led storytelling into a meeting engine that produced 10 strategic meetings in a single week.",
    context:
      "Grapevine operates within the corporate travel ecosystem, building conversational AI systems focused on improving hotel attachment and traveller engagement for TMCs.",
    audience:
      "TMCs, corporate travel leaders, hotel programme managers, business travellers, travel operations teams, and corporate booking teams.",
    challenge:
      "The business needed stronger founder-led outreach and relationship-building systems inside a conservative travel industry where trust and relationships still drive adoption.",
    methodology: [
      "Built podcast-style outreach systems anchored on founder positioning.",
      "Designed conversation-led GTM and thought leadership routines.",
      "Layered relationship-based prospecting into the outbound motion.",
      "Shaped AI and hotel-attachment messaging for the TMC ecosystem.",
    ],
    metrics: [
      { value: "10", label: "Meetings in a single week" },
      { value: "Founder-led", label: "GTM positioning" },
      { value: "Conversation-first", label: "Outreach system" },
    ],
    focusAreas: [
      "Founder positioning",
      "Podcast-style outreach",
      "Conversation-led GTM",
      "Relationship prospecting",
      "AI ecosystem narratives",
    ],
  },
  {
    slug: "outrun",
    company: "Outrun",
    industry: "Stablecoin & Financial Infrastructure Advisory",
    industries: ["Fintech", "Digital Assets"],
    workTypes: ["GTM Foundations", "Thought Leadership"],
    category: "Startup GTM Foundations",
    engagementType: "Advisory support",
    oneLineChallenge:
      "Make stablecoin and digital payments narratives commercially understandable to enterprise buyers.",
    description:
      "Advisory support for a stablecoin and digital infrastructure firm — applying proven fintech ecosystem GTM systems to early-stage digital asset advisory.",
    context:
      "Outrun focuses on strategic advisory around stablecoins, digital payments infrastructure, and the evolution of modern financial systems.",
    audience:
      "Fintech founders, payments leaders, digital asset operators, financial infrastructure startups, stablecoin ecosystem participants, and banking innovation teams.",
    challenge:
      "The business needed clearer positioning, stronger market education, and more commercially understandable narratives within a rapidly evolving infrastructure category.",
    methodology: [
      "Applied infrastructure GTM systems across positioning and market education.",
      "Built fintech storytelling and commercial narrative frameworks.",
      "Translated complex stablecoin and digital payments infrastructure into enterprise-ready language.",
      "Codified strategic GTM frameworks for an early-stage advisory motion.",
    ],
    metrics: [
      { value: "Early-stage", label: "Positioning frameworks shaped" },
      { value: "Stablecoin-led", label: "Commercial narratives" },
      { value: "Cross-applied", label: "From fintech ecosystem GTM" },
    ],
    focusAreas: [
      "Positioning",
      "Market education",
      "Fintech storytelling",
      "Commercial narratives",
      "Strategic GTM frameworks",
    ],
  },
  {
    slug: "untile",
    company: "Untile",
    industry: "Technology & AI",
    industries: ["AI", "Telecom"],
    workTypes: ["Event-Led GTM", "Employee Advocacy"],
    category: "Event-Led GTM Activations",
    engagementType: "Event-led LinkedIn positioning at MWC Barcelona",
    oneLineChallenge:
      "Capture business development activity at MWC into long-tail visibility assets.",
    description:
      "Event-led LinkedIn visibility programme during Mobile World Congress — capturing strategic meetings, executive moments, and ecosystem presence in real time for the business development team.",
    context:
      "Untile attended Mobile World Congress with a busy meetings schedule across enterprise buyers and telecom leaders, but needed a structured way to convert that activity into ongoing visibility.",
    audience:
      "Enterprise buyers, telecom leaders, innovation teams, product leaders, and strategic partners.",
    challenge:
      "Untile wanted to maximise visibility and relationship-building opportunities during MWC by capturing its business development activity, key meetings, and ecosystem presence in real time — without disrupting the team's actual sales schedule.",
    methodology: [
      "Captured live content, executive photography, and real-time meeting moments.",
      "Produced LinkedIn-ready event content and relationship-focused storytelling.",
      "Built account-based visibility around strategic conversations.",
      "Helped the team appear active, credible, and commercially relevant within the MWC ecosystem.",
    ],
    metrics: [
      { value: "MWC", label: "On-site activation" },
      { value: "Real-time", label: "Strategic meeting capture" },
      { value: "Account-based", label: "Visibility coverage" },
    ],
    focusAreas: [
      "Event-led visibility",
      "Live content capture",
      "Executive photography",
      "LinkedIn amplification",
      "Account-based storytelling",
    ],
  },
  {
    slug: "getvocal-ai",
    company: "GetVocal AI",
    industry: "AI & Voice Technology",
    industries: ["AI", "Telecom"],
    workTypes: ["Event-Led GTM", "Employee Advocacy", "Thought Leadership"],
    category: "Event-Led GTM Activations",
    engagementType: "Event-led founder & GTM visibility at MWC Barcelona",
    oneLineChallenge:
      "Turn MWC activity into long-tail founder visibility and enterprise credibility.",
    description:
      "Event-led visibility programme at Mobile World Congress — amplifying founders, GTM team, and strategic enterprise meetings into reusable LinkedIn content and relationship-building assets.",
    context:
      "GetVocal AI attended MWC with an enterprise sales motion focused on telecom operators and AI decision-makers, and wanted to compound that on-site activity into ongoing GTM visibility.",
    audience:
      "Enterprise buyers, telecom operators, AI decision-makers, product teams, and strategic partners.",
    challenge:
      "GetVocal AI wanted to strengthen visibility and commercial credibility during MWC by showcasing its founders, GTM team, and strategic meetings with enterprise accounts.",
    methodology: [
      "Ran executive photography and live content capture across the week.",
      "Produced LinkedIn-ready storytelling around key account visibility.",
      "Built relationship-led event positioning and founder-led GTM amplification.",
      "Turned conference activity into long-tail LinkedIn visibility and outbound content.",
    ],
    metrics: [
      { value: "Multi-day", label: "On-site amplification" },
      { value: "Founder + GTM", label: "Visibility coverage" },
      { value: "Reusable", label: "Event-led content assets" },
    ],
    focusAreas: [
      "Founder-led GTM",
      "Executive photography",
      "Live content capture",
      "Account visibility",
      "Event-led LinkedIn",
    ],
  },
  {
    slug: "web-summit",
    company: "Web Summit",
    industry: "Founder Visibility & Ecosystem Amplification",
    industries: ["SaaS", "AI", "Fintech"],
    workTypes: ["Event-Led GTM", "Employee Advocacy", "Thought Leadership"],
    category: "Event-Led GTM Activations",
    location: "Lisbon, Portugal",
    engagementType: "Multi-company event-led GTM activation",
    oneLineChallenge:
      "Turn a week of conference activity into months of GTM compounding for 20+ companies.",
    description:
      "Multi-company event-led GTM activation across Web Summit — turning event attendance into long-tail visibility, relationship acceleration, ecosystem positioning, and post-event pipeline momentum for 20+ companies including Oracle, Vercel, Atlassian, Amplemarket, SendPulse, Make, and others.",
    context:
      "During Web Summit, many startups and scaleups struggled to fully capitalise on the enormous concentration of founders, investors, buyers, and ecosystem partners attending. Most companies were present physically — but lacked a structured visibility and amplification strategy capable of extending conversations beyond the conference floor.",
    audience:
      "Founders, investors, enterprise buyers, strategic partners, media, GTM leaders, and product leaders. Participating companies included Oracle, Vercel, Atlassian, Amplemarket, SendPulse, Make, SoftBees, Orchestr, Delancia, Social.plus, Epidemic Sound, and Yatta.",
    challenge:
      "Transform event attendance into long-tail visibility, relationship acceleration, inbound trust, ecosystem positioning, and post-event pipeline momentum. Not 'event content' — but helping founders and GTM teams appear active, credible, connected, and commercially relevant during one of Europe's highest-signal technology events.",
    methodology: [
      "Built event-led GTM activation systems across founder visibility, employee advocacy, and ecosystem storytelling.",
      "Operated live content creation and executive photography on-site across the full event.",
      "Ran LinkedIn amplification and strategic meeting capture in real time.",
      "Coached founders and GTM teams on visibility and positioning throughout the week.",
      "Converted event participation into reusable post-event GTM assets and outbound material.",
    ],
    metrics: [
      { value: "20+", label: "Companies supported" },
      { value: "Multi-day", label: "On-site activation" },
      { value: "Pipeline-linked", label: "Post-event amplification" },
      { value: "Reusable", label: "GTM assets created" },
    ],
    focusAreas: [
      "Founder visibility",
      "Employee advocacy",
      "LinkedIn amplification",
      "Executive photography",
      "Strategic meeting capture",
      "Account-based visibility",
      "Conference-led outbound",
      "Post-event nurture",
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
    location: "Barcelona, Spain",
    engagementType: "Multi-company event-led GTM activation",
    oneLineChallenge:
      "Turn MWC Barcelona into compounding ecosystem visibility for telecom and AI companies.",
    description:
      "Multi-company GTM and visibility activation at Mobile World Congress — turning conference participation into strategic visibility, enterprise credibility, and account-based relationship amplification across companies including Stripe, Spendbase, GetVocal AI, Untile, and Teknasyon.",
    context:
      "During Mobile World Congress, founders, enterprise sales teams, and GTM leaders were operating inside one of the world's highest-density telecom and enterprise technology ecosystems. Most companies were attending — but lacked structured systems for turning strategic meetings, ecosystem interactions, and live conversations into long-tail visibility and relationship momentum.",
    audience:
      "Telecom operators, enterprise buyers, product leaders, innovation teams, strategic partners, investors, and GTM leaders. Participating companies included Stripe, Spendbase, GetVocal AI, Untile, Teknasyon, and Outstage.",
    challenge:
      "Transform conference participation into strategic visibility, enterprise credibility, account-based relationship amplification, founder positioning, and post-event pipeline momentum. Not documenting the event — but helping companies appear active, connected, commercially relevant, and deeply integrated into the enterprise ecosystem surrounding MWC.",
    methodology: [
      "Built event-led GTM activation systems across founder visibility, executive photography, and live content capture.",
      "Documented key account meetings and produced LinkedIn-ready visibility assets.",
      "Ran real-time LinkedIn amplification anchored on strategic meetings and ecosystem moments.",
      "Supported outbound trust-building through event-led positioning.",
      "Turned conference participation into reusable GTM and relationship-building content.",
    ],
    metrics: [
      { value: "Multi-company", label: "Ecosystem activation" },
      { value: "On-site + LinkedIn", label: "Real-time amplification" },
      { value: "Account-based", label: "Storytelling coverage" },
      { value: "Post-event", label: "Pipeline-linked content" },
    ],
    focusAreas: [
      "Founder visibility",
      "Executive photography",
      "Live content capture",
      "Strategic meeting capture",
      "Account-based storytelling",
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
