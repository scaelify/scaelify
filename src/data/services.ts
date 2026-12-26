/* ------------------------------------------------------------------ */
/*  Services — drives /services, the footer links, the homepage links  */
/*  and the "service" options on the contact form.                     */
/* ------------------------------------------------------------------ */

export type ServiceVisual = "positioning" | "system" | "reel" | "viewport" | "search";

export type Service = {
  slug: string;
  n: string;
  title: string;
  headline: string;
  intro: string;
  items: { title: string; text: string }[];
  visual: ServiceVisual;
  /** Image that follows the cursor in the services index. */
  preview: { src: string; alt: string };
};

export const services: Service[] = [
  {
    slug: "brand-strategy",
    n: "01",
    title: "Brand Strategy",
    headline: "Decide what you stand for before you decide what you post.",
    intro:
      "Strategy comes first. We work out who the brand is for, what it can credibly own and where growth will come from, then write it down so every design and media decision has something to answer to.",
    items: [
      { title: "Brand Positioning", text: "The space you can own in a customer’s mind, stated in one line your whole team can repeat." },
      { title: "Market Research", text: "Customers, competitors and category habits, studied before anything gets designed." },
      { title: "Brand Development", text: "Name, narrative, messaging and tone of voice, built up from the positioning." },
      { title: "Growth Planning", text: "Which channels, in which order, with what budget. A plan you can hold us to." },
      { title: "Campaign Strategy", text: "One idea mapped across audience, format and timing, so a launch lands as a whole." },
    ],
    visual: "positioning",
    preview: { src: "/assets/images/studio-cards.jpg", alt: "Blank cards in a grid with one lit amber" },
  },
  {
    slug: "branding-creative",
    n: "02",
    title: "Branding & Creative",
    headline: "An identity that holds up outside the presentation.",
    intro:
      "A brand has to work on a shopfront, in a story and in a five-word ad. We design the full system, test it in use, and hand over files and rules your team can actually work with.",
    items: [
      { title: "Brand Identity", text: "Colour, type, image and layout, designed together as one system." },
      { title: "Logo & Visual Systems", text: "A mark that reads from favicon to billboard, with every lockup it needs." },
      { title: "Creative Direction", text: "One point of view across shoots, films, campaigns and feeds." },
      { title: "Graphic Design", text: "Print, decks, packaging and social, all made to the same standard." },
      { title: "Digital Branding", text: "How the brand moves, sounds and behaves on a screen." },
    ],
    visual: "system",
    preview: { src: "/assets/images/brand-5.jpg", alt: "The SCAELIFY S mark on a tablet" },
  },
  {
    slug: "digital-marketing",
    n: "03",
    title: "Digital Marketing",
    headline: "Made to be watched. Planned to perform.",
    intro:
      "Creative and media sit at the same table here. The people planning the spend talk to the people cutting the film, so what runs is worth watching and what works gets more budget.",
    items: [
      { title: "Social Media Marketing", text: "Calendars, content and community, run month after month." },
      { title: "Performance Marketing", text: "Campaigns built around what a new customer is worth to you." },
      { title: "Paid Advertising", text: "Meta and Google, from account structure to the creative itself." },
      { title: "Content Strategy", text: "What to say, where to say it, and why anyone should stop scrolling for it." },
      { title: "Campaign Management", text: "Briefing, production, launch and reporting, with one team accountable." },
    ],
    visual: "reel",
    preview: { src: "/assets/thumbnails/seen.jpg", alt: "Still from the SCAELIFY film Seen" },
  },
  {
    slug: "web-design-development",
    n: "04",
    title: "Web Design & Development",
    headline: "The one channel you own. Make it work.",
    intro:
      "Every campaign, post and search ends up on your website. We design and build sites that load fast, read clearly on any screen and make the next step obvious.",
    items: [
      { title: "Website Design", text: "Layouts drawn around your content and your customer’s questions." },
      { title: "Website Development", text: "Clean, fast, accessible builds that are easy to maintain." },
      { title: "Landing Pages", text: "One offer, one page, one action. Ready when the campaign is." },
      { title: "User Experience Design", text: "Journeys mapped and tested before they are styled." },
      { title: "Conversion Optimisation", text: "Small, measured changes to pages that already have traffic." },
    ],
    visual: "viewport",
    preview: { src: "/assets/images/site-desktop.jpg", alt: "The SCAELIFY website on a desktop screen" },
  },
  {
    slug: "seo-growth",
    n: "05",
    title: "SEO & Growth",
    headline: "Be there when they go looking.",
    intro:
      "Ads stop when the budget does. Search keeps working. We make your site easy to find, turn visits into enquiries, and read the numbers closely enough to know what to do next.",
    items: [
      { title: "Search Engine Optimisation", text: "Technical fixes, page structure and content that earns its place." },
      { title: "Lead Generation", text: "Search, landing pages and follow-up joined into one pipeline." },
      { title: "Search Visibility", text: "Maps, local listings and results pages, so nearby customers can find you." },
      { title: "Growth Strategy", text: "Where the next customers will come from, and what it takes to reach them." },
      { title: "Performance Analytics", text: "Tracking set up properly, and reports that end in a decision." },
    ],
    visual: "search",
    preview: { src: "/assets/thumbnails/light-figure.jpg", alt: "Still from the SCAELIFY film Light Figure" },
  },
];

/** Where each homepage service group should lead. */
export const serviceGroupLinks: Record<string, string> = {
  STRATEGY: "/services#brand-strategy",
  BRANDING: "/services#branding-creative",
  MARKETING: "/services#digital-marketing",
  "WEB SOLUTIONS": "/services#web-design-development",
};
