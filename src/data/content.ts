export const site = {
  name: "SCAELIFY",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://scaelify.com").replace(/\/$/, ""),
  tagline: "SCALE SMARTER",
  description:
    "SCAELIFY is a digital marketing and branding agency in Ahmedabad offering brand strategy, creative design, social media marketing, performance marketing and website development to help businesses grow.",
  // This address is shown for direct contact links; form delivery is configured server-side.
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/scaelify?fqnt=MWhycDB2aDVqbmZtbg%3D%3D&utm_source=qr" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/scaelify" },
    { label: "Behance", href: "https://www.behance.net/Scaelify" },
  ],
};

export type ProjectCategory = "Branding" | "Marketing" | "Creative" | "Web";

export type Still = { src: string; alt: string; shape: "portrait" | "landscape" };

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory | "";
  thumbnail: string;
  description: string;
  status: string;
  format: string;
  disciplines: string[];
  services: string[];
  featured: boolean;
  headline: string;
  idea: string;
  craft: string;
  use: string;
  stills: Still[];
};

/**
 * Project content and media live together here.
 * The copy below is editable sample wording; verify it against each real brief.
 * Put assets in public/assets/projects/<id>/; set `thumbnail` to
 * `/assets/projects/<id>/thumbnail.jpg`. Each project has nine still slots:
 * set `src` to `still-01.jpg` through `still-09.jpg` and add descriptive `alt`.
 */
export const projects: Project[] = [
  {
    id: "maon",
    title: "Maon",
    category: "Branding",
    thumbnail: "/assets/thumbnails/maon.png",
    description: "A warm visual direction for Maon, shaped around the idea that interiors should feel personal and lived in.",
    status: "Client work",
    format: "Brand identity and campaign imagery",
    disciplines: ["Brand Identity", "Art Direction", "Campaign Visuals"],
    services: ["brand-strategy", "branding-creative"],
    featured: true,
    headline: "Spaces that feel like they already belong to you.",
    idea: "This sample case study frames Maon around a simple idea: a room should feel personal, considered and genuinely lived in.",
    craft: "Warm wood, soft neutrals and generous composition give the imagery a tactile, welcoming character.",
    use: "The visual language can carry across digital storytelling, social content and printed brand touchpoints.",
    stills: [
      { src: "/assets/images/maon1.png", alt: "", shape: "landscape" },
      { src: "/assets/images/maon2.png", alt: "", shape: "landscape" },
      { src: "/assets/images/maon3.png", alt: "", shape: "landscape" },
      { src: "/assets/images/maon4.png", alt: "", shape: "landscape" },
      { src: "/assets/images/maon5.png", alt: "", shape: "landscape" },
      { src: "/assets/images/maon6.png", alt: "", shape: "landscape" },
      { src: "/assets/images/maon7.png", alt: "", shape: "landscape" },
      { src: "/assets/images/maon8.png", alt: "", shape: "landscape" },
      { src: "/assets/images/maon9.png", alt: "", shape: "landscape" },
    ],
  },
  {
    id: "luggify",
    title: "Luggify",
    category: "Creative",
    thumbnail: "/assets/thumbnails/luggify.png",
    description: "A product-led visual direction for Luggify, bringing everyday utility and a distinct brand personality together.",
    status: "Client work",
    format: "Brand identity and product campaign",
    disciplines: ["Creative Direction", "Product Imagery", "Graphic Design"],
    services: ["branding-creative", "digital-marketing"],
    featured: true,
    headline: "A carry-everywhere essential, with a look of its own.",
    idea: "This sample story treats the tote as more than a bag: a practical everyday piece with room for personal style.",
    craft: "Clear product framing, confident typography and a flexible color system keep attention on the bag and its details.",
    use: "The campaign direction can adapt to product pages, social posts and launch announcements.",
    stills: [
      { src: "/assets/images/luggify1.png", alt: "", shape: "landscape" },
      { src: "/assets/images/luggify2.png", alt: "", shape: "landscape" },
      { src: "/assets/images/luggify3.png", alt: "", shape: "landscape" },
      { src: "/assets/images/luggify4.png", alt: "", shape: "landscape" },
      { src: "/assets/images/luggify5.png", alt: "", shape: "landscape" },
      { src: "/assets/images/luggify6.png", alt: "", shape: "landscape" },
      { src: "/assets/images/luggify7.png", alt: "", shape: "landscape" },
      { src: "/assets/images/luggify8.png", alt: "", shape: "landscape" },
      { src: "/assets/images/luggify9.png", alt: "", shape: "landscape" },
    ],
  },
  {
    id: "mistymug",
    title: "Mistymug",
    category: "Marketing",
    thumbnail: "/assets/thumbnails/mistymug.png",
    description: "A friendly campaign direction for Mistymug, pairing coffee culture with an easygoing everyday feel.",
    status: "Client work",
    format: "Brand campaign and social content",
    disciplines: ["Campaign Concept", "Content Direction", "Graphic Design"],
    services: ["branding-creative", "digital-marketing"],
    featured: false,
    headline: "Good coffee, good company, and room for more.",
    idea: "This sample direction presents Mistymug as a welcoming coffee brand with a broader everyday offer.",
    craft: "Warm tones, expressive type and product-focused compositions create a relaxed, recognizable visual rhythm.",
    use: "The system can carry across menus, packaging, in-store moments and social content.",
    stills: [
      { src: "/assets/images/mistymug1.png", alt: "", shape: "landscape" },
      { src: "/assets/images/mistymug2.png", alt: "", shape: "landscape" },
      { src: "/assets/images/mistymug3.png", alt: "", shape: "landscape" },
      { src: "/assets/images/mistymug4.png", alt: "", shape: "landscape" },
      { src: "/assets/images/mistymug5.png", alt: "", shape: "landscape" },
      { src: "/assets/images/mistymug6.png", alt: "", shape: "landscape" },
      { src: "/assets/images/mistymug7.png", alt: "", shape: "landscape" },
      { src: "/assets/images/mistymug8.png", alt: "", shape: "landscape" },
      { src: "/assets/images/mistymug9.png", alt: "", shape: "landscape" },
    ],
  },
  {
    id: "weir-wave",
    title: "Weir Wave",
    category: "Creative",
    thumbnail: "/assets/thumbnails/wierwave.png",
    description: "A confident, sunlit visual direction for Weir Wave swimwear, built around movement and color.",
    status: "Client work",
    format: "Brand identity and product campaign",
    disciplines: ["Art Direction", "Product Imagery", "Campaign Design"],
    services: ["branding-creative", "digital-marketing"],
    featured: false,
    headline: "A fresh point of view for days by the water.",
    idea: "This sample case study explores a bright, energetic world for swimwear that feels relaxed, modern and self-assured.",
    craft: "Fluid shapes, vibrant accents and movement-led imagery give the campaign a sense of momentum.",
    use: "The visual direction is suited to seasonal launches, product stories and social-first campaign assets.",
    stills: [
      { src: "/assets/images/wierwave1.png", alt: "", shape: "landscape" },
      { src: "/assets/images/wierwave2.png", alt: "", shape: "landscape" },
      { src: "/assets/images/wierwave3.png", alt: "", shape: "landscape" },
      { src: "/assets/images/wierwave4.png", alt: "", shape: "landscape" },
      { src: "/assets/images/wierwave5.png", alt: "", shape: "landscape" },
      { src: "/assets/images/wierwave6.png", alt: "", shape: "landscape" },
      { src: "/assets/images/wierwave7.png", alt: "", shape: "landscape" },
      { src: "/assets/images/wierwave8.png", alt: "", shape: "landscape" },
      { src: "/assets/images/wierwave9.png", alt: "", shape: "landscape" },
    ],
  },
  {
    id: "vine-and-veil",
    title: "Vine & Veil",
    category: "Branding",
    thumbnail: "/assets/thumbnails/vineveil.png",
    description: "A refined, expressive identity direction for Vine & Veil, balancing a natural feel with clear brand presence.",
    status: "Client work",
    format: "Brand identity and visual direction",
    disciplines: ["Brand Strategy", "Visual Identity", "Art Direction"],
    services: ["brand-strategy", "branding-creative"],
    featured: false,
    headline: "A distinctive identity with a softer side.",
    idea: "This sample direction brings together expressive character and a calm, considered presentation.",
    craft: "Thoughtful typography, natural tones and spacious layouts give the identity room to breathe.",
    use: "The identity can extend across digital touchpoints, printed pieces and campaign materials.",
    stills: [
      { src: "/assets/images/vineveil1.png", alt: "", shape: "landscape" },
      { src: "/assets/images/vineveil2.png", alt: "", shape: "landscape" },
      { src: "/assets/images/vineveil3.png", alt: "", shape: "landscape" },
      { src: "/assets/images/vineveil4.png", alt: "", shape: "landscape" },
      { src: "/assets/images/vineveil5.png", alt: "", shape: "landscape" },
      { src: "/assets/images/vineveil6.png", alt: "", shape: "landscape" },
      { src: "/assets/images/vineveil7.png", alt: "", shape: "landscape" },
      { src: "/assets/images/vineveil8.png", alt: "", shape: "landscape" },
      { src: "/assets/images/vineveil9.png", alt: "", shape: "landscape" },
    ],
  },

  {
    id: "the-decortown",
    title: "The Decortown",
    category: "Branding",
    thumbnail: "/assets/thumbnails/decortown.png",
    description: "A clear, contemporary visual direction for The Decortown and its world of decor and interiors.",
    status: "Client work",
    format: "Brand identity and digital visuals",
    disciplines: ["Brand Identity", "Graphic Design", "Digital Branding"],
    services: ["branding-creative", "web-design-development"],
    featured: false,
    headline: "Make the details of a space feel unmistakably yours.",
    idea: "This sample concept gives The Decortown a visual language that feels approachable while keeping the products in focus.",
    craft: "A clean layout system, tactile imagery and considered typography help different collections sit together.",
    use: "The direction can support a consistent experience across the website, product stories and social channels.",
    stills: [
      { src: "/assets/images/decortown1.png", alt: "", shape: "landscape" },
      { src: "/assets/images/decortown2.png", alt: "", shape: "landscape" },
      { src: "/assets/images/decortown3.png", alt: "", shape: "landscape" },
      { src: "/assets/images/decortown4.png", alt: "", shape: "landscape" },
      { src: "/assets/images/decortown5.png", alt: "", shape: "landscape" },
      { src: "/assets/images/decortown6.png", alt: "", shape: "landscape" },
      { src: "/assets/images/decortown7.png", alt: "", shape: "landscape" },
      { src: "/assets/images/decortown8.png", alt: "", shape: "landscape" },
      { src: "/assets/images/decortown9.png", alt: "", shape: "landscape" },
    ],
  },
  {
    id: "reverie-developments",
    title: "Reverie Developments",
    category: "Web",
    thumbnail: "/assets/thumbnails/reverie.png",
    description: "A considered brand and digital direction for Reverie Developments, presenting places with clarity and confidence.",
    status: "Client work",
    format: "Brand identity and digital experience",
    disciplines: ["Brand Strategy", "Digital Branding", "Website Design"],
    services: ["brand-strategy", "web-design-development"],
    featured: false,
    headline: "A thoughtful first impression for places taking shape.",
    idea: "This sample story positions Reverie Developments around the promise and possibility behind each new place.",
    craft: "A restrained palette, clear typography and location-led imagery help information feel confident and easy to navigate.",
    use: "The visual system can bring project pages, digital presentations and brand communications together.",
    stills: [
      { src: "/assets/images/reverie1.png", alt: "", shape: "landscape" },
      { src: "/assets/images/reverie2.png", alt: "", shape: "landscape" },
      { src: "/assets/images/reverie3.png", alt: "", shape: "landscape" },
      { src: "/assets/images/reverie4.png", alt: "", shape: "landscape" },
      { src: "/assets/images/reverie5.png", alt: "", shape: "landscape" },
      { src: "/assets/images/reverie6.png", alt: "", shape: "landscape" },
      { src: "/assets/images/reverie7.png", alt: "", shape: "landscape" },
      { src: "/assets/images/reverie8.png", alt: "", shape: "landscape" },
      { src: "/assets/images/reverie9.png", alt: "", shape: "landscape" },
    ],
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
  { label: "FASHION & LIFESTYLE",  },
  { label: "FOOD & HOSPITALITY"},
  { label: "BEAUTY & WELLNESS"},
  { label: "HOME & INTERIORS"},
  { label: "HEALTH & NUTRITION"},
  { label: "REAL ESTATE & DEVELOPMENTS" },
  { label: "BUSINESS & PROFESSIONAL SERVICES" },
];
