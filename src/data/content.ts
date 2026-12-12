/* ------------------------------------------------------------------ */
/*  SCAELIFY — central content file. Edit text, media & links here.    */
/* ------------------------------------------------------------------ */

export const site = {
  name: "SCAELIFY",
  tagline: "SCALE SMARTER",
  description:
    "SCAELIFY is a digital marketing and branding agency in Ahmedabad offering brand strategy, creative design, social media marketing, performance marketing and website development to help businesses grow.",
  // Add your real inbox to enable one-click enquiries, or set
  // NEXT_PUBLIC_CONTACT_ENDPOINT in .env.local — see README.
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/scaelify?fqnt=MWhycDB2aDVqbmZtbg%3D%3D&utm_source=qr" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/scaelify" },
    { label: "Behance", href: "https://www.behance.net/Scaelify" },
  ],
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
  { label: "Careers", href: "#careers" },
];

export type Project = {
  id: string;
  title: string;
  category: "Branding" | "Marketing" | "Creative" | "Web";
  kind: "video" | "image";
  src: string;
  poster?: string;
  description: string;
  ratio: "portrait" | "landscape";
};

/** Selected work — every asset below is a real SCAELIFY Drive asset. */
export const projects: Project[] = [
  {
    id: "seen",
    title: "Seen",
    category: "Creative",
    kind: "video",
    src: "/assets/videos/seen.mp4",
    poster: "/assets/thumbnails/seen.jpg",
    description: "Cinematic vertical edit — a wall of screens, a single silhouette. Attention, framed.",
    ratio: "portrait",
  },
  {
    id: "brand-system",
    title: "Scale Smarter — Editorial System",
    category: "Branding",
    kind: "image",
    src: "/assets/images/brand-2.jpg",
    poster: "/assets/images/brand-2.jpg",
    description: "The SCAELIFY editorial system in print — identity, photography and typography in one spread.",
    ratio: "landscape",
  },
  {
    id: "portrait-series",
    title: "Portrait Series",
    category: "Branding",
    kind: "video",
    src: "/assets/videos/portrait-series.mp4",
    poster: "/assets/thumbnails/portrait-series.jpg",
    description: "Fashion-led portrait creative — layered frames, monochrome grade, editorial pace.",
    ratio: "portrait",
  },
  {
    id: "at-work",
    title: "At Work",
    category: "Marketing",
    kind: "video",
    src: "/assets/videos/at-work.mp4",
    poster: "/assets/thumbnails/at-work.jpg",
    description: "Behind-the-scenes content creative — process, people and craft, made to be watched.",
    ratio: "portrait",
  },
  {
    id: "corridor",
    title: "Into the Corridor",
    category: "Creative",
    kind: "video",
    src: "/assets/videos/corridor.mp4",
    poster: "/assets/thumbnails/corridor.jpg",
    description: "Moody, slow-burn vertical film. Tension and depth built for social feeds.",
    ratio: "portrait",
  },
  {
    id: "digital-presence",
    title: "SCAELIFY Digital Presence",
    category: "Web",
    kind: "image",
    src: "/assets/images/brand-3.jpg",
    poster: "/assets/images/brand-3.jpg",
    description: "The SCAELIFY mark across digital touchpoints — this website is part of the same system.",
    ratio: "landscape",
  },
  {
    id: "street-blur",
    title: "Street Blur",
    category: "Creative",
    kind: "video",
    src: "/assets/videos/street-blur.mp4",
    poster: "/assets/thumbnails/street-blur.jpg",
    description: "Motion-blur street creative — movement as identity, shot for the scroll.",
    ratio: "portrait",
  },
  {
    id: "burning-chair",
    title: "Burning Chair",
    category: "Marketing",
    kind: "video",
    src: "/assets/videos/burning-chair.mp4",
    poster: "/assets/thumbnails/burning-chair.jpg",
    description: "A single striking image, held. Thumb-stopping concept creative for campaigns.",
    ratio: "portrait",
  },
  {
    id: "light-figure",
    title: "Light Figure",
    category: "Marketing",
    kind: "video",
    src: "/assets/videos/light-figure.mp4",
    poster: "/assets/thumbnails/light-figure.jpg",
    description: "Light, glitch and figure — motion-graphics-led short for launches and teasers.",
    ratio: "portrait",
  },
];

export const filters = ["All", "Branding", "Marketing", "Creative", "Web"] as const;

export const serviceGroups = [
  {
    title: "STRATEGY",
    items: ["Brand Strategy", "Brand Positioning", "Market Research", "Growth Planning", "Campaign Strategy"],
  },
  {
    title: "BRANDING",
    items: ["Brand Identity", "Logo & Visual Systems", "Creative Direction", "Graphic Design", "Digital Branding"],
  },
  {
    title: "MARKETING",
    items: ["Social Media Marketing", "Performance Marketing", "Paid Advertising", "Content Strategy", "Campaign Management"],
  },
  {
    title: "WEB SOLUTIONS",
    items: ["Website Design & Development", "Landing Page Design", "Digital Experiences", "SEO & Search Visibility", "Conversion Optimisation"],
  },
];

export const approach = [
  {
    n: "01",
    title: "STRATEGY",
    a: "The foundation of every great brand.",
    b: "",
    text: "Brand strategy, market research, audience insights, positioning and growth planning to build a clear path forward.",
    poster: "/assets/thumbnails/at-work.jpg",
    video: "/assets/videos/at-work.mp4",
  },
  {
    n: "02",
    title: " CREATIVE",
    a: "Creativity with a distinct point of view.",
    b: "",
    text: "Creative direction, brand identity, graphic design, content production, video editing and campaign visuals.",
    poster: "/assets/thumbnails/seen.jpg",
    video: "/assets/videos/seen.mp4",
  },
  {
    n: "03",
    title: " EXECUTION",
    a: "Ideas into action. Results into growth.",
    b: "",
    text: "Social media management, performance marketing, paid advertising, campaign execution and analytics.",
    poster: "/assets/thumbnails/light-figure.jpg",
    video: "/assets/videos/light-figure.mp4",
  },
  {
    n: "04",
    title: "GROWTH",
    a: "Growth by design.",
    b: "",
    text: "SEO, lead generation, conversion strategy and performance analytics to strengthen digital presence and maximise business potential.",
    poster: "/assets/thumbnails/burning-chair.jpg",
    video: "/assets/videos/burning-chair.mp4",
  },
];

/** Content themes visible across the SCAELIFY studio library.
    Shown as focus areas — not as a client list. */
export const focusAreas = [
  { label: "FASHION & LIFESTYLE", count: 4 },
  { label: "FOOD & HOSPITALITY", count: 3 },
  { label: "BEAUTY & WELLNESS", count: 2 },
  { label: "HOME & INTERIORS", count: 2 },
  { label: "HEALTH & NUTRITION", count: 3 },
  { label: "REAL ESTATE & DEVELOPMENTS", count: 4 },
  { label: "BUSINESS & PROFESSIONAL SERVICES", count: 3 },
];
