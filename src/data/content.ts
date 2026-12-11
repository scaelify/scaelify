/* ------------------------------------------------------------------ */
/*  SCAELIFY — central content file. Edit text, media & links here.    */
/* ------------------------------------------------------------------ */

export const site = {
  name: "SCAELIFY",
  tagline: "SCALE SMARTER",
  description:
    "SCAELIFY is a digital marketing & creative growth agency. We help brands grow through creative digital marketing, strategic execution, powerful content and digital experiences.",
  // Add your real inbox to enable one-click enquiries, or set
  // NEXT_PUBLIC_CONTACT_ENDPOINT in .env.local — see README.
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "YouTube", href: "https://youtube.com" },
    { label: "X", href: "https://x.com" },
  ],
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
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
    title: "Strategy",
    items: ["Brand Strategy", "Growth Strategy", "Positioning & Messaging", "Campaign Planning", "Market Insight"],
  },
  {
    title: "Creative",
    items: ["Creative Content Production", "Video Editing & Motion Graphics", "Social Media Content", "Digital Branding", "Art Direction"],
  },
  {
    title: "Growth",
    items: ["Social Media Marketing", "Performance Marketing", "Content Distribution", "Optimisation & Testing", "Analytics & Reporting"],
  },
  {
    title: "Digital",
    items: ["Website Development", "Landing Pages", "Digital Experiences", "Content Systems", "Creative Technology"],
  },
];

export const approach = [
  {
    n: "01",
    title: "Strategy",
    a: "insight",
    b: "positioning",
    text: "We start with the business goal — audience, offer and the sharpest possible position in the market.",
    poster: "/assets/thumbnails/at-work.jpg",
    video: "/assets/videos/at-work.mp4",
  },
  {
    n: "02",
    title: "Creative",
    a: "content",
    b: "design",
    text: "Ideas become films, visuals and campaigns built to be noticed, remembered and shared.",
    poster: "/assets/thumbnails/seen.jpg",
    video: "/assets/videos/seen.mp4",
  },
  {
    n: "03",
    title: "Execution",
    a: "performance",
    b: "precision",
    text: "Campaigns ship across channels with performance marketing discipline behind every post and placement.",
    poster: "/assets/thumbnails/light-figure.jpg",
    video: "/assets/videos/light-figure.mp4",
  },
  {
    n: "04",
    title: "Growth",
    a: "optimise",
    b: "scale",
    text: "We read the data, double down on what works and scale it — smarter, every single cycle.",
    poster: "/assets/thumbnails/burning-chair.jpg",
    video: "/assets/videos/burning-chair.mp4",
  },
];

/** Content themes visible across the SCAELIFY studio library.
    Shown as focus areas — not as a client list. */
export const focusAreas = [
  { label: "Fashion & Style", count: 4 },
  { label: "Food & Lifestyle", count: 3 },
  { label: "Interiors & DIY", count: 2 },
  { label: "Beauty & Routine", count: 2 },
  { label: "Editorial & Print", count: 3 },
];
