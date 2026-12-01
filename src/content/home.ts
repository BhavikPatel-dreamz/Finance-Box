export type HomeMedia = {
  url: string;
  alt: string;
};

export type HomeLink = {
  label: string;
  url: string;
  target?: string;
};

export type HomeCard = {
  icon: HomeMedia | string | null;
  title: string;
  text: string;
};

export type HomeLogo = {
  image: HomeMedia;
  name: string;
};

export type HomePerson = {
  image: HomeMedia | null;
  name: string;
  role: string;
  slug?: string;
};

export type HomeContent = {
  header: {
    logo: HomeMedia;
    links: Array<HomeLink & { children: HomeLink[] }>;
    cta: HomeLink;
  };
  hero: {
    eyebrow: string;
    title: string;
    highlight: string;
    text: string;
    primary: HomeLink;
    closeLabel: string;
    closeValue: string;
    closeUnit: string;
    closeTrend: string;
    runwayLabel: string;
    runwayValue: string;
    runwayUnit: string;
    runwayTrend: string;
    chartTitle: string;
    chartRange: string;
    call: HomeLink;
  };
  trust: {
    lead: string;
    stat: string;
    detail: string;
  };
  logos: HomeLogo[];
  founders: {
    eyebrow: string;
    title: string;
    highlight: string;
    text: string;
    cta: HomeLink;
    cards: HomeCard[];
  };
  difference: {
    title: string;
    titleBefore?: string;
    highlight?: string;
    titleAfter?: string;
    cards: Array<HomeCard & { tone: "light" | "dark" }>;
    statEyebrow: string;
    statValue: string;
    statLabel: string;
  };
  growth: {
    eyebrow: string;
    title: string;
    text: string;
    image: HomeMedia;
    overlay: string;
    stages: string[];
    cards: Array<HomeCard & { items: string[] }>;
    cta: HomeLink;
  };
  partners: {
    title: string;
    logos: Array<{ image: HomeMedia | null; name: string; caption: string }>;
  };
  decisions: {
    badge: string;
    quote: string;
    name: string;
    role: string;
    portrait: HomeMedia | null;
    eyebrow: string;
    title: string;
    text: string;
    cards: HomeCard[];
    cta: HomeLink;
  };
  leadership: {
    eyebrow: string;
    title: string;
    text: string;
    cta: HomeLink;
    people: HomePerson[];
  };
  pressure: {
    title: string;
    emphasis: string;
    text: string;
    cta: HomeLink;
  };
  footer: {
    logo: HomeMedia;
    text: string;
    email: string;
    columns: { title: string; links: HomeLink[] }[];
    legal: string;
  };
};

const logo: HomeMedia = { url: "/home/finance-logo.svg", alt: "Finance" };
const growth: HomeMedia = {
  url: "/home/growth.jpg",
  alt: "Three people reviewing financial reports at a table",
};

export const homeContent: HomeContent = {
  header: {
    logo,
    links: [
      {
        label: "Services",
        url: "/services/",
        children: [
          { label: "Foundation", url: "/services/#foundation" },
          { label: "Momentum", url: "/services/#momentum" },
          { label: "Foresight", url: "/services/#foresight" },
          { label: "Partner With Us", url: "/contact-us/" },
          { label: "People Operations", url: "/people-operations/" },
        ],
      },
      {
        label: "Clients",
        url: "/clients/",
        children: [
          { label: "Client stories", url: "/clients/" },
          { label: "Technology partners", url: "/clients/#partners" },
        ],
      },
      {
        label: "About Us",
        url: "/#about",
        children: [
          { label: "Why FIAB", url: "/why-fiab/" },
          { label: "Team", url: "/team-members/" },
          { label: "Careers", url: "/careers/" },
          { label: "Knowledge Hub", url: "/knowledge-hub/" },
        ],
      },
      { label: "Agentic AI", url: "/agentic-ai/", children: [] },
    ],
    cta: { label: "Contact Us", url: "/contact-us/" },
  },
  hero: {
    eyebrow: "Embedded finance for founder-led companies",
    title: "Your Finance Function,",
    highlight: "Built and Run For You",
    text: "Finance in a Box works as your embedded finance team. One engagement covers CFO strategy, accounting, payroll, compliance, and the systems that connect them, with coverage that grows as you do.",
    primary: { label: "Book a Discovery Call", url: "/contact-us/" },
    closeLabel: "Month-end close",
    closeValue: "6",
    closeUnit: "days",
    closeTrend: "42% cycle time",
    runwayLabel: "Runway",
    runwayValue: "24.6",
    runwayUnit: "months",
    runwayTrend: "+3.2 this quarter",
    chartTitle: "Cash visibility",
    chartRange: "12 month view",
    call: { label: "Book a Call", url: "/contact-us/" },
  },
  trust: {
    lead: "Trusted by",
    stat: "40+",
    detail: "growing companies in the USA and globally",
  },
  logos: [
    { image: { url: "/home/american-logo.svg", alt: "American Robotics" }, name: "American Robotics" },
    { image: { url: "/home/ondas-logo.svg", alt: "Ondas" }, name: "Ondas" },
    { image: logo, name: "Finance" },
    { image: { url: "/home/american-logo.svg", alt: "American Robotics" }, name: "American Robotics mark" },
    { image: { url: "/home/ondas-logo.svg", alt: "Ondas" }, name: "Ondas mark" },
    { image: logo, name: "Finance mark" },
  ],
  founders: {
    eyebrow: "When finance matters",
    title: "Founders Call Us At",
    highlight: "Moments Like These",
    text: "FIAB steps in when finance becomes too complex, or too important, to manage on the side.",
    cta: { label: "Explore All", url: "#about" },
    cards: [
      {
        icon: null,
        title: "A fundraise is coming.",
        text: "Your data room needs clean books and defensible numbers before investors start asking for them.",
      },
      {
        icon: null,
        title: "The board wants reporting you don't have.",
        text: "The pack has to be ready before the meeting, in language the board can read.",
      },
      {
        icon: null,
        title: "Month-end close keeps slipping.",
        text: "The books stay open when the close still depends on the founder.",
      },
      {
        icon: null,
        title: "You need finance leadership, but a $200K hire doesn't add up.",
        text: "A senior finance lead for the close and the board, without a full-time hire.",
      },
    ],
  },
  difference: {
    title: "What Makes FIAB Different",
    titleBefore: "What Makes ",
    highlight: "FIAB",
    titleAfter: " Different",
    cards: [
      {
        icon: "/icons/one-finace-team.svg",
        tone: "light",
        title: "One finance team, every function",
        text: "Strategy and execution come from the same team. Your forecast, close, payroll, and compliance stay connected rather than split across vendors.",
      },
      {
        icon: "/icons/build-for-growing.svg",
        tone: "dark",
        title: "Built for growing companies",
        text: "From funded startups to mid-size businesses, we work in the tools and reporting rhythms your stage demands, and we have sat through the fundraises, board meetings, and audits you are heading into.",
      },
      {
        icon: "/icons/scale-with-company.svg",
        tone: "dark",
        title: "Scales with the company",
        text: "Coverage adjusts with your stage on a subscription model. Building the same capability in-house means a VP of Finance plus a controller plus support, which typically costs three times more.",
      },
      {
        icon: "/icons/cost-intelligence.svg",
        tone: "dark",
        title: "Cost intelligence as a practice",
        text: "Every month we look for where you are losing money, from vendor spend to process waste, and bring it to you before you ask. (reduced monthly burn by 40% within 90 days)",
      },
      {
        icon: "/icons/automation.svg",
        tone: "dark",
        title: "Automation and AI-powered FinOps Platform",
        text: "Workflow automation already runs through our engagements, speeding up reporting, close, and routine operations. FinOps, our AI product for finance operations, is in development, and FIAB clients will be the first to get access when it launches. Senior operators stay behind every decision either way.",
      },
    ],
    statEyebrow: "Client outcome",
    statValue: "42%",
    statLabel: "faster month-end close",
  },
  growth: {
    eyebrow: "One partner. Every stage.",
    title: "Finance that grows with the company.",
    text: "Start where the pressure is highest and add coverage as the business evolves. Clients move between tiers without changing partners.",
    image: growth,
    overlay: "Clarity is Built Together.",
    stages: ["Align", "Build", "Evolve"],
    cards: [
      {
        icon: null,
        title: "Set up and standardize.",
        text: "Build an accurate, compliant finance core for the company you are becoming.",
        items: ["Accounting operations", "Compliance & tax", "Payroll & people operations", "ERP / HRIS setup & migration"],
      },
      {
        icon: null,
        title: "Scale and automate.",
        text: "Remove manual friction and create a reliable operating cadence.",
        items: ["Financial reporting automation", "Revenue operations", "Process automation", "Risk & governance"],
      },
      {
        icon: null,
        title: "Plan and lead.",
        text: "Turn financial data into forward-looking decisions and senior finance leadership.",
        items: ["FP&A & forecasting", "Fractional CFO", "BI dashboards & KPIs", "Strategy & operating model"],
      },
    ],
    cta: { label: "Explore Services", url: "#product" },
  },
  partners: {
    title: "Our Technology Partners",
    logos: [
      { image: { url: "/home/logos/keka.png", alt: "Keka" }, name: "keka", caption: "Human Resources Management Systems" },
      { image: { url: "/home/logos/gusto.png", alt: "Gusto" }, name: "Gusto", caption: "Software Development" },
      { image: { url: "/home/logos/power-bi.png", alt: "Power BI" }, name: "Power BI", caption: "Executive analytics" },
      { image: { url: "/home/logos/zoho.png", alt: "Zoho" }, name: "Zoho", caption: "Integrated SMB suite" },
      { image: { url: "/home/logos/oracle.png", alt: "Oracle NetSuite" }, name: "Oracle NetSuite", caption: "Enterprise Resource Planning Software" },
      { image: { url: "/home/logos/recurly.png", alt: "Recurly" }, name: "Recurly", caption: "Software Development" },
      { image: { url: "/home/logos/salesforce.png", alt: "Salesforce" }, name: "Salesforce", caption: "AI Customer Relationship" },
    ],
  },
  decisions: {
    badge: "Client perspective",
    quote: "They offer more customized services than the bigger firms, which is great when you're in the early stage and figuring things out.",
    name: "Curran Hughes",
    role: "Founder & CEO, Renegade Plastics",
    portrait: { url: "/home/founder-ceo.png", alt: "Curran Hughes" },
    eyebrow: "What clients say",
    title: "Built for Better Business Decisions.",
    text: "FIAB steps in at the moments when finance becomes too complex or too important to manage casually.",
    cards: [
      {
        icon: null,
        title: "6 days",
        text: "Month-end close through standardized workflows and clear ownership",
      },
      {
        icon: null,
        title: "Real time",
        text: "Cash and KPI visibility across one connected operating model.",
      },
    ],
    cta: { label: "View Client Stories", url: "#insights" },
  },
  leadership: {
    eyebrow: "Experience meets action",
    title: "Finance Leadership Without the Overhead.",
    text: "Finance in a Box was founded by Amit Mulchandani to give growing businesses direct access to senior finance operators, practical systems expertise and decision-ready insight.\n\nOur teams combine hands-on execution with the judgment to know what matters next.",
    cta: { label: "Book a call", url: "/contact-us/" },
    people: [
      { image: { url: "/home/amit-mulchandani.png", alt: "Amit Mulchandani" }, name: "Amit Mulchandani", role: "FOUNDER & CEO, FINANCE IN A BOX", slug: "amit-mulchandani" },
      { image: { url: "/home/Berena-Reynoso.png", alt: "Berena Reynoso" }, name: "Berena Reynoso", role: "HEAD OF OPERATIONS", slug: "berena-reynoso" },
      { image: { url: "/home/Galina-Puzankova.png", alt: "Galina Puzankova" }, name: "Galina Puzankova", role: "VICE PRESIDENT, DELIVERY", slug: "galina-puzankova" },
      { image: { url: "/home/Aswathy-Vijayakumar.png", alt: "Aswathy Vijayakumar" }, name: "Aswathy Vijayakumar", role: "DIRECTOR FP&A", slug: "aswathy-vijayakumar" },
      { image: { url: "/home/Neeti-Chauhan.png", alt: "Neeti Chauhan" }, name: "Neeti Chauhan", role: "FINANCE CONTROLLER", slug: "neeti-chauhan" },
      { image: { url: "/home/Jitheesh.png", alt: "Jitheesh" }, name: "Jitheesh", role: "HEAD OF OTC REVOPS", slug: "jitheesh" },
      { image: { url: "/home/Denise-Uniacke.png", alt: "Denise Uniacke" }, name: "Denise Uniacke", role: "BUSINESS DEVELOPMENT & CLIENT SUCCESS MANAGER", slug: "denise-uniacke" },
      { image: { url: "/home/Siddharth-Nagrath.png", alt: "Siddharth Nagrath" }, name: "Siddharth Nagrath", role: "TRAINING MANAGER - L&D OPERATIONS", slug: "siddharth-nagrath" },
    ],
  },
  pressure: {
    title: "Tell Us Where The Pressure Is",
    emphasis: "The Pressure Is",
    text: "A 30-minute discovery call is enough to map where your finance function is leaking time or cash, and what to fix first.",
    cta: { label: "Join the Talent Network", url: "/contact-us/" },
  },
  footer: {
    logo,
    text: "Embedded finance operations for companies built to scale.",
    email: "info@financeinabox.com",
    columns: [
      {
        title: "Company",
        links: [
          { label: "Why FIAB", url: "/why-fiab/" },
          { label: "Team", url: "/team-members/" },
          { label: "Careers", url: "/careers/" },
          { label: "Contact", url: "/contact-us/" },
        ],
      },
      {
        title: "Services",
        links: [
          { label: "Foundation", url: "/services/#foundation" },
          { label: "Momentum", url: "/services/#momentum" },
          { label: "Foresight", url: "/services/#foresight" },
          { label: "Partner With Us", url: "/contact-us/" },
          { label: "People Operations", url: "/people-operations/" },
        ],
      },
      {
        title: "Resources",
        links: [
          { label: "Clients", url: "/clients/" },
          { label: "Agentic AI", url: "/agentic-ai/" },
          { label: "Knowledge Hub", url: "/knowledge-hub/" },
          { label: "For VCs & Advisors", url: "/contact-us/" },
        ],
      },
      {
        title: "Support",
        links: [
          { label: "Privacy Policy", url: "/privacy-policy/" },
          { label: "Terms & Conditions", url: "/terms-conditions/" },
        ],
      },
      {
        title: "Connect With Us",
        links: [{ label: "LinkedIn", url: "https://www.linkedin.com/" }],
      },
    ],
    legal: "© {year} Finance in a Box. All rights reserved.",
  },
};