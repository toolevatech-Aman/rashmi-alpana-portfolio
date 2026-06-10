import type { StatItem, ExperienceItem, SkillCard, CaseStudy, CertItem } from "@/types";

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Work" },
  { href: "#cases", label: "Case Studies" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export const STATS: StatItem[] = [
  { num: "6+", label: "Years Experience" },
  { num: "30%", label: "Conversion Uplift" },
  { num: "40%", label: "Bounce Rate Reduction" },
  { num: "3", label: "Global Markets" },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: "04/2025 — 01/2026",
    company: "Trek Bikes",
    location: "Gurugram",
    role: "SEO Manager",
    bullets: [
      "Spearheaded end-to-end SEO across <strong>NA, EU & APAC</strong> — collaborating with product, content and regional marketing teams to drive a <strong>30% uplift in site-wide conversions</strong>",
      "Optimised bike category, component and accessory pages for <strong>AEO</strong> by structuring content into FAQ clusters targeting voice queries and long-tail keywords",
      "Built and scaled <strong>programmatic SEO pages</strong> for long-tail bike-related keywords, generating high-intent landing pages that expanded search coverage and drove incremental organic traffic",
      "Integrated <strong>GEO-targeting strategies</strong> with AI-powered SEO workflows — using LLMs to personalise content, boost search visibility and scale campaigns across diverse markets",
      "Implemented organic FAQ integration and landing-page restructuring to improve search visibility, user navigation and <strong>rich snippet performance</strong>",
      "Directed <strong>local search optimisation</strong> via Google Business Profile and Yext, increasing discoverability and driving a <strong>25% uplift in in-store foot traffic</strong>",
    ],
  },
  {
    period: "03/2023 — 04/2025",
    company: "IB Monotaro",
    location: "New Delhi",
    role: "SEO Specialist",
    bullets: [
      "Led <strong>programmatic SEO initiatives</strong> by launching dynamic, data-driven landing pages at scale — increasing organic traffic by <strong>15%</strong>",
      "Revamped on-page SEO and site architecture, reducing <strong>bounce rates by 40%</strong> and increasing session duration by <strong>50%</strong>",
      "Implemented automated <strong>internal linking frameworks</strong> to strengthen site crawlability, content discoverability and search performance",
      "Built <strong>ChatGPT API content automation workflows</strong> to generate, optimise and scale AEO-ready articles and product descriptions across industrial machinery verticals",
      "Developed SEO and digital product roadmaps including CMS upgrade requirements, lazy-load implementation and structured redirection strategies for long-term scalability",
      "Resolved complex HTML/component issues in the CMS, directly improving <strong>Core Web Vitals</strong> and site performance",
      "Executed outreach campaigns for category-relevant <strong>backlink acquisition</strong> through business listings, partnerships and guest posting",
      "Led <strong>ASO initiatives</strong> — enhancing keyword strategy, app listings, creatives and performance tracking, driving improved organic rankings and higher app conversion rates",
    ],
  },
  {
    period: "05/2022 — 02/2023",
    company: "Thrillophilia",
    location: "Jaipur",
    role: "SEO Content Specialist",
    bullets: [
      "Conducted market and keyword analysis to identify growth opportunities for travel-focused digital campaigns, translating insights into data-driven acquisition strategies",
      "Created SEO-optimised content for travel destinations, improving organic traffic and search visibility across the travel domain",
      "Collaborated with <strong>international tourism boards</strong> on partnership initiatives, aligning promotional activities with stakeholder objectives to expand brand reach",
      "Developed SEO content strategies based on national and international travel trends, achieving a <strong>15% increase in traffic and user interaction</strong>",
      "Managed and coordinated a distributed team of <strong>10+ freelancers</strong>, streamlining workflows for timely delivery and consistent quality",
    ],
  },
  {
    period: "03/2020 — 03/2022",
    company: "Leaf Gift Pvt Ltd",
    location: "India",
    role: "Digital Marketing Executive",
    bullets: [
      "Conducted market and keyword research for gifting-focused campaigns, translating SEO and competitive insights into data-driven recommendations to improve digital visibility",
      "Optimised website content and metadata in alignment with SEO and conversion best practices to enhance search performance and user experience",
      "Evaluated audience behaviour and campaign data to inform <strong>personalisation strategies</strong> and improve marketing funnel effectiveness",
      "Managed social media campaign planning and reporting, developing structured content calendars and performance insights to support brand engagement",
    ],
  },
];

export const SKILLS: SkillCard[] = [
  {
    label: "01 · Core",
    title: "Technical & On-Page SEO",
    tags: ["Site Architecture", "Core Web Vitals", "Schema & Structured Data", "Internal Linking", "Crawlability", "Redirects", "AEO"],
  },
  {
    label: "02 · Growth",
    title: "Programmatic & AI SEO",
    tags: ["Programmatic Pages", "LLM Content Pipelines", "ChatGPT API", "GEO Targeting", "Keyword Clustering", "FAQ SEO"],
  },
  {
    label: "03 · Local",
    title: "Local & App SEO",
    tags: ["Google Business Profile", "Yext", "Local Citations", "ASO", "App Store Rankings"],
  },
  {
    label: "04 · Content",
    title: "Content Strategy & Outreach",
    tags: ["Travel SEO", "B2B Industrial Content", "Link Building", "Guest Posting", "Freelancer Management"],
  },
  {
    label: "05 · Analytics",
    title: "Data & Reporting",
    tags: ["GA4", "Google Search Console", "Looker Studio", "MS Clarity", "SEMrush", "Ahrefs"],
  },
  {
    label: "06 · Social",
    title: "Social & Campaign",
    tags: ["Social Media Strategy", "Content Calendars", "Campaign Reporting", "Brand Engagement", "Adobe Workfront"],
  },
];

export const TOOLS = [
  "SEMrush", "Ahrefs", "Google Search Console", "Screaming Frog", "GA4",
  "Looker Studio", "MS Clarity", "Yext", "Google Business Profile",
  "ChatGPT API", "Claude AI", "Google Keyword Planner", "Adobe Workfront", "Google Trends",
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    num: "Case Study 01",
    company: "IB Monotaro",
    year: "2023–2025",
    title: "Website Migration & Technical SEO:",
    titleEm: "Rebuilding the Foundation",
    pills: [
      { text: "Technical SEO" },
      { text: "CMS Upgrade" },
      { text: "Core Web Vitals", highlight: true },
    ],
    cols: [
      {
        label: "The Challenge",
        paragraphs: [
          "IB Monotaro's platform was carrying years of accumulated technical debt — a bloated CMS that made page creation slow and error-prone, unresolved HTML/component issues dragging down Core Web Vitals scores, and an on-page architecture that wasn't built to scale across thousands of industrial product categories.",
          "A full website migration was on the cards. The risk: rankings and user experience could deteriorate significantly if the technical SEO layer wasn't handled with precision.",
        ],
      },
      {
        label: "My Role & Approach",
        paragraphs: [
          "I was embedded in the core technical team driving the migration. My responsibilities spanned the full SEO infrastructure of the transition — auditing on-page requirements, defining redirect strategies, and setting CMS upgrade specifications that would allow content and engineering teams to build and modify pages at scale without SEO regressions.",
          "I identified and resolved complex HTML and component-level issues directly in the CMS, systematically working through the fixes that had the highest impact on LCP, CLS, and FID. I also implemented a structured lazy-load strategy and ensured all redirection logic was mapped and validated before go-live.",
        ],
      },
      {
        label: "What We Shipped",
        paragraphs: [
          "The upgraded CMS became a force-multiplier — pages that previously took days to build and required developer involvement could now be created and modified by the content team in hours, enabling the programmatic landing page initiative to operate at the pace it needed.",
          "Core Web Vitals improved measurably across key category pages. The migration completed without a significant ranking dip — a signal that the technical groundwork held. The site architecture built during this phase became the structural backbone for everything that followed.",
        ],
      },
    ],
    results: [
      { num: "40%", label: "Bounce Rate Reduction" },
      { num: "50%", label: "Session Duration Increase" },
      { num: "✓", label: "Zero Ranking Drop Post-Migration" },
      { num: "↑", label: "Core Web Vitals Improved" },
    ],
  },
  {
    num: "Case Study 02",
    company: "IB Monotaro",
    year: "2023–2025",
    title: "Programmatic SEO at Scale:",
    titleEm: "1K to 24K Keywords Ranked in One Year",
    pills: [
      { text: "Programmatic SEO" },
      { text: "Dynamic Landing Pages" },
      { text: "1K → 24K Keywords", highlight: true },
    ],
    cols: [
      {
        label: "The Opportunity",
        paragraphs: [
          "The industrial B2B space is a keyword goldmine — thousands of long-tail, high-intent queries around product categories, specifications, and use cases that competitors were either ignoring or serving with thin, generic pages. The gap was clear: if you could build targeted, data-rich landing pages at scale, you could dominate a huge swathe of uncontested organic search real estate.",
          "The concept of a dynamic, programmatically generated landing page system didn't exist at the company yet. It needed to be conceived, validated, and built from the ground up.",
        ],
      },
      {
        label: "My Role & Approach",
        paragraphs: [
          "I was a core team member in conceptualising and executing the dynamic landing page initiative from zero. This meant working across the keyword strategy, page template architecture, content framework, and internal linking model simultaneously.",
          "We identified keyword clusters around product categories, materials, industries, and buying intent signals, then mapped them to a scalable template logic that could generate unique, indexable pages automatically — each pulling structured product data and enriched with contextual content to meet search intent. I led the on-page SEO specifications and ensured the internal linking structure passed equity correctly across the new pages.",
        ],
      },
      {
        label: "The Outcome",
        paragraphs: [
          "Within 12 months of the pages going live, rankings grew from approximately 1,000 keywords to over 24,000. The pages indexed quickly, climbed steadily, and began converting — demonstrating that programmatic SEO, when built with genuine content depth and proper technical foundations, can generate compounding organic returns that paid content simply can't match at this scale.",
          "This initiative also became the proof-of-concept that shaped how the company thought about organic growth going forward — shifting it from a content-first operation to a systems-first one.",
        ],
      },
    ],
    results: [
      { num: "24K", label: "Keywords Ranked (from 1K)" },
      { num: "12mo", label: "Time to Results" },
      { num: "15%", label: "Organic Traffic Growth" },
      { num: "0→∞", label: "Pages Built from Scratch" },
    ],
  },
  {
    num: "Case Study 03",
    company: "Trek Bikes",
    year: "2025–2026",
    title: "FAQ SEO Across Every Category Page:",
    titleEm: "Owning the Answer Engine",
    pills: [
      { text: "AEO" },
      { text: "Rich Snippets" },
      { text: "FAQ Schema", highlight: true },
    ],
    cols: [
      {
        label: "The Problem",
        paragraphs: [
          "Trek's category pages — bikes, components, accessories — were strong on product content but were leaving significant SERP real estate on the table. Buyers in the research phase ask highly specific questions: \"What's the difference between hardtail and full suspension?\", \"Which Trek bike is best for commuting?\", \"What size bike do I need?\" — queries that sit in a growing AEO and voice search ecosystem that standard product pages aren't built to capture.",
          "Competitors were beginning to claim FAQ-driven rich snippets across these query types. Trek needed a structured response.",
        ],
      },
      {
        label: "My Role & Approach",
        paragraphs: [
          "I led the end-to-end implementation of FAQ clusters across Trek's category pages globally. This involved three parallel workstreams: keyword research to identify the highest-volume question queries tied to each category; content structuring to write and format FAQ entries that genuinely answered intent rather than just targeting keywords; and technical implementation of FAQ schema markup to qualify pages for rich snippet display.",
          "I also developed an internal framework for FAQ prioritisation — rating question value by search volume, conversion proximity, and competitive snippet opportunity — so the rollout could be sequenced for maximum early impact rather than applied uniformly across all pages at once.",
        ],
      },
      {
        label: "What It Delivered",
        paragraphs: [
          "The FAQ rollout strengthened category page presence in the SERP beyond the standard blue link — rich snippets began appearing for high-volume question queries, increasing click-through visibility in the research phase of the buyer journey. Pages with FAQ content also showed improved dwell time and lower exit rates, as users found answers to their comparative questions without leaving the site.",
          "The initiative directly supported the broader conversion uplift across the site, by better aligning page content with the actual questions buyers were asking before they made a purchase decision — across NA, EU and APAC markets simultaneously.",
        ],
      },
    ],
    results: [
      { num: "30%", label: "Site-Wide Conversion Uplift" },
      { num: "3", label: "Global Markets Covered" },
      { num: "↑", label: "Rich Snippet Appearances" },
      { num: "↓", label: "Exit Rate on Category Pages" },
    ],
  },
];

export const CERTS: CertItem[] = [
  { name: "SEMrush SEO Crash Course", sub: "Certification · SEMrush Academy" },
  { name: "Bachelor of Computer Applications", sub: "76.33% · 2016 – 2019" },
  { name: "AI-Powered SEO Workflows", sub: "Hands-on · ChatGPT API & LLMs" },
];
