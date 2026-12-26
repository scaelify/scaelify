import { projects, type Project } from "./content";

/* ------------------------------------------------------------------ */
/*  Portfolio — extends the homepage `projects` with the longer copy   */
/*  and stills used on /work and /work/[slug].                         */
/*                                                                     */
/*  To add a project: add it to `projects` in content.ts, then add an  */
/*  entry with the same id here. No entry = not listed on /work.       */
/*                                                                     */
/*  "portrait-series" and "at-work" are deliberately not listed: the   */
/*  films carry other companies' credits (Studio Gray Lab; M-KAE       */
/*  Copenhagen). Add entries once usage and credit are confirmed.      */
/* ------------------------------------------------------------------ */

export type Still = { src: string; alt: string; shape: "portrait" | "landscape" };

export type WorkDetails = {
  /** How the piece should be read. Never label concept work as client work. */
  status: "Studio concept" | "SCAELIFY brand";
  format: string;
  disciplines: string[];
  /** Service slugs from services.ts this piece relates to. */
  services: string[];
  featured?: boolean;
  /** Cover image for /work when it should differ from the homepage poster. */
  cover?: string;
  headline: string;
  idea: string;
  craft: string;
  use: string;
  stills: Still[];
};

export type WorkItem = Project & WorkDetails;

const still = (name: string, alt: string, shape: Still["shape"] = "portrait"): Still => ({ src: `/assets/stills/${name}.jpg`, alt, shape });

const details: Record<string, WorkDetails> = {
  "brand-system": {
    status: "SCAELIFY brand",
    format: "Print and brand film",
    disciplines: ["Brand Identity", "Graphic Design", "Creative Direction"],
    services: ["branding-creative", "brand-strategy"],
    featured: true,
    headline: "Our own identity, set as front-page news.",
    idea:
      "Agencies tend to introduce themselves with a deck. We printed a newspaper. The masthead carries the name, the strapline sits where the date would, and the grid does the rest.",
    craft:
      "A high-contrast serif masthead over tight, justified columns. Monochrome portraits hold the page together, and the wood table under it brings in the warmth that runs through the rest of the brand.",
    use: "The spread is the source for the brand film and for the still images across this website.",
    stills: [
      { src: "/assets/images/brand-2.jpg", alt: "SCAELIFY newspaper front page on a wooden table", shape: "landscape" },
      { src: "/assets/images/brand-3.jpg", alt: "The newspaper from above with a small red model car", shape: "portrait" },
      { src: "/assets/images/brand-1.jpg", alt: "The newspaper turned on its side, masthead reading upwards", shape: "portrait" },
      still("brand-film-1", "Close crop of the printed masthead and portraits", "landscape"),
    ],
  },
  seen: {
    status: "Studio concept",
    format: "Vertical film, 5 seconds",
    disciplines: ["Creative Direction", "Video Editing", "Colour"],
    services: ["digital-marketing", "branding-creative"],
    featured: true,
    headline: "A wall of screens, all of them looking back.",
    idea:
      "Someone stands in front of a stack of old televisions. Every screen shows an eye. It is a short film about attention: how much of it is out there, and how it feels to have it pointed at you.",
    craft:
      "The palette sets one red eye against a wall of teal, so the frame has a single hot spot. The figure stays in silhouette, which means you read the screens first and the person second.",
    use: "Five seconds, vertical, made to loop. It works as a teaser on its own or as the opening shot of something longer.",
    stills: [
      still("seen-1", "Silhouetted figure facing a wall of televisions showing eyes"),
      still("seen-2", "The figure turns while the red eye blinks"),
      still("seen-3", "The figure turned back towards the screens"),
    ],
  },
  "burning-chair": {
    status: "Studio concept",
    format: "Vertical film, 9 seconds",
    disciplines: ["Creative Direction", "Campaign Concept"],
    services: ["digital-marketing", "brand-strategy"],
    headline: "One image, held long enough to matter.",
    idea:
      "A wooden chair burns in still water. Nothing else happens. Most feeds are cut to the half-second, so a shot that refuses to move is the thing that stands out.",
    craft:
      "Two colours carry it: deep blue for the sea and sky, orange for the fire and its reflection. The camera is locked off, so the flame and the smoke are the only edit.",
    use: "A thumb-stopping opener for a launch or announcement, with space above the chair for a line of type.",
    stills: [
      still("burning-chair-1", "A burning chair standing in shallow water at dusk"),
      still("burning-chair-3", "Flames lean to the right as smoke drifts over the water"),
    ],
  },
  "light-figure": {
    status: "Studio concept",
    format: "Short film, 5 seconds, 2:3",
    disciplines: ["Motion Graphics", "Creative Direction"],
    services: ["digital-marketing"],
    headline: "A figure meets a column of broken light.",
    idea:
      "A person walks up to a pillar of light that keeps tearing itself apart. It could be a signal, a reflection or something about to be revealed. The film stops before it tells you.",
    craft:
      "One overhead source, one pool of light on the floor, and a horizontal glitch that pulls colour out of the white. Everything outside the beam is allowed to fall away.",
    use: "Built for launches and teasers, where the job is to make people want the next post.",
    stills: [
      still("light-figure-1", "A figure stands beside a column of glitching light"),
      still("light-figure-2", "The figure steps closer to the light"),
      still("light-figure-3", "The figure passes in front of the column"),
    ],
  },
  corridor: {
    status: "Studio concept",
    format: "Vertical film, 20 seconds",
    disciplines: ["Video Editing", "Art Direction"],
    services: ["digital-marketing"],
    headline: "A walk that keeps not ending.",
    idea:
      "An office corridor after hours, seen at walking pace. Doors, lights, another corner, more corridor. The tension comes from waiting for something to change.",
    craft:
      "Black and white, with the picture set inside a rounded frame on black so it reads like something you have found rather than something you were sent. Cuts land on the turns to keep the walk continuous.",
    use: "Slow-burn content for social: it holds people by making them wait for the next corner.",
    stills: [
      still("corridor-1", "An office corner in black and white with strip lights overhead"),
      still("corridor-2", "The corridor in near darkness"),
      still("corridor-3", "A long symmetrical corridor under strip lighting"),
      still("corridor-4", "The corridor again, doors repeating into the distance"),
    ],
  },
  "digital-presence": {
    status: "SCAELIFY brand",
    format: "Website and digital identity",
    disciplines: ["Website Design", "Website Development", "Digital Branding"],
    services: ["web-design-development", "branding-creative"],
    cover: "/assets/images/site-desktop.jpg",
    headline: "You are standing inside this one.",
    idea:
      "The S mark had to work as an app tile, a screen saver and a favicon. The website had to feel like the same brand without repeating the newspaper. This is where the two meet.",
    craft:
      "One typeface at heavy weights, two background tones and a layer of amber light that moves with your cursor. The background is a live fluid simulation, written for this site and small enough to run on a phone.",
    use: "Every page here is built from the same handful of parts, so new pages and campaigns can be added without redesigning anything.",
    stills: [
      { src: "/assets/images/site-desktop.jpg", alt: "The SCAELIFY homepage on a desktop screen", shape: "landscape" },
      { src: "/assets/images/site-mobile.jpg", alt: "The SCAELIFY homepage on a phone", shape: "portrait" },
      { src: "/assets/images/site-services-mobile.jpg", alt: "The SCAELIFY services page on a phone", shape: "portrait" },
      { src: "/assets/images/brand-5.jpg", alt: "The S mark on a tablet with printed cards in front", shape: "landscape" },
    ],
  },
  "street-blur": {
    status: "Studio concept",
    format: "Vertical film, 13 seconds",
    disciplines: ["Video Editing", "Photography Direction"],
    services: ["digital-marketing", "branding-creative"],
    headline: "The city moves. The hat does not.",
    idea:
      "A man in a wide-brimmed hat crosses a city at night. You never see his face, but after three cuts you know exactly who you are following. A silhouette can do the work of a logo.",
    craft:
      "Long exposures, hard contrast and grain. The street dissolves into streaks while the outline of the hat stays readable in every frame.",
    use: "A study in recognition for fashion and lifestyle content: pick one shape and make everything else move around it.",
    stills: [
      still("street-blur-2", "Profile of a man in a wide-brimmed hat against a blurred street"),
      still("street-blur-1", "The man seen from behind, buildings streaking past"),
      still("street-blur-3", "The figure against long light trails and tall buildings"),
      still("street-blur-4", "The hat in silhouette against blown-out city lights"),
    ],
  },
};

/** Order follows `details` above: featured pieces first. */
export const work: WorkItem[] = Object.entries(details).flatMap(([id, extra]) => {
  const project = projects.find((p) => p.id === id);
  return project ? [{ ...project, ...extra }] : [];
});

export const coverOf = (item: WorkItem) => item.cover ?? item.poster ?? item.src;
export const getWork = (slug: string) => work.find((item) => item.id === slug);
export const getNextWork = (slug: string) => work[(work.findIndex((item) => item.id === slug) + 1) % work.length];
