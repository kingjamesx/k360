// Site content for KOC360, kept separate from presentation so copy can be
// edited (or sourced from a CMS) without touching layout code.

export type ServiceGroup = {
  title: string;
  summary: string;
  items: string[];
};
export type Principle = { title: string; text: string };
export type ApproachStep = { step: string; text: string };
export type ProofPoint = { value: string; label: string };

export const serviceGroups: ServiceGroup[] = [
  {
    title: "Capital Strategy",
    summary:
      "Investment planning, allocation decisions, portfolio review, and wealth continuity.",
    items: [
      "Investment strategy",
      "Capital allocation",
      "Portfolio review",
      "Legacy planning",
    ],
  },
  {
    title: "Transaction Advisory",
    summary:
      "Support for acquisitions, capital raising, restructuring, partnerships, and exit decisions.",
    items: [
      "Business acquisition",
      "M&A guidance",
      "Capital raising",
      "Joint ventures",
    ],
  },
  {
    title: "Due Diligence & Value Review",
    summary:
      "Commercial, operational, financial, and distressed business assessment before commitment.",
    items: ["Business due diligence", "Value review", "Risk assessment", "Distressed evaluation"],
  },
  {
    title: "Real Assets Advisory",
    summary:
      "Hospitality and property advisory where feasibility, positioning, and asset performance matter.",
    items: ["Hospitality investment", "Commercial real estate", "Feasibility review", "Asset optimization"],
  },
];

export const philosophy: Principle[] = [
  {
    title: "Capital Preservation",
    text: "Protecting capital remains the first investment priority.",
  },
  {
    title: "Sustainable Growth",
    text: "We seek businesses and assets capable of generating consistent long-term value.",
  },
  {
    title: "Operational Excellence",
    text: "Strong enterprises rely on effective leadership, efficient systems, and disciplined execution.",
  },
  {
    title: "Strategic Advantage",
    text: "We prioritize defensible positioning, clear market relevance, and scalable business models.",
  },
  {
    title: "Generational Impact",
    text: "Investment decisions are guided by legacy and enduring economic value.",
  },
];

export const approach: ApproachStep[] = [
  {
    step: "Discover",
    text: "Understand objectives, priorities, financial goals, and investment horizon.",
  },
  {
    step: "Evaluate",
    text: "Conduct commercial, operational, strategic, financial, and market assessments.",
  },
  {
    step: "Structure",
    text: "Develop investment structures that balance opportunity, risk, governance, and sustainability.",
  },
  {
    step: "Execute",
    text: "Support transaction planning, negotiations, implementation, and partner coordination.",
  },
  {
    step: "Optimize",
    text: "Guide operational improvement, performance enhancement, and long-term value creation.",
  },
];

export const sectors: string[] = [
  "Hospitality & Tourism",
  "Commercial & Residential Real Estate",
  "Financial Services",
  "Technology & Digital Innovation",
  "Agriculture & Agribusiness",
  "Manufacturing",
  "Healthcare",
  "Logistics & Supply Chain",
  "Consumer Goods",
  "Retail",
  "Education",
  "Infrastructure",
  "Energy",
  "Media & Creative Industries",
];

export const audiences: string[] = [
  "Entrepreneurs",
  "High-Net-Worth Individuals",
  "Family Offices",
  "Corporate Organizations",
  "Institutional Investors",
  "Hospitality Investors",
  "Property Developers",
  "Business Owners",
  "Private Investors",
  "Investment Groups",
  "Development Finance Institutions",
  "Strategic Partners",
];

export const proofPoints: ProofPoint[] = [
  { value: "Capital", label: "preservation first" },
  { value: "Governance", label: "at the center" },
  { value: "Value", label: "built for generations" },
];

// Options offered in the consultation form's "area of interest" field.
export const interestAreas: string[] = [
  "Investment Strategy & Advisory",
  "Business Acquisition / M&A",
  "Due Diligence",
  "Hospitality Investment",
  "Commercial Real Estate",
  "Capital Raising",
  "Strategic Partnerships",
  "Other",
];
