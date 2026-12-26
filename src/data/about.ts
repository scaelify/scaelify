/* Copy for /about. Industries come from `focusAreas` in content.ts. */

export const statement =
  "Good thinking comes first. Distinctive creativity gets it noticed. Purposeful execution makes it count. We were built to do all three, for the same brand, at the same time.";

export const principles = [
  { title: "Strategy before style", text: "If we can’t explain why a design decision is right for the brand, it isn’t finished." },
  { title: "Distinctive beats decorative", text: "Looking good is the entry fee. Being recognised without the logo is the goal." },
  { title: "Close to the detail", text: "Kerning, captions, page speed, cost per lead. The small things are where trust is won." },
  { title: "In it for the long run", text: "We aim to be a creative and strategic partner, involved in the process and invested in what happens after launch." },
];

export type ApproachPanel = { title: string; line: string; text: string; does: string[]; image: string; alt: string };

export const approachPanels: ApproachPanel[] = [
  {
    title: "Strategy",
    line: "Find the angle.",
    text: "Research, positioning and planning. We look for the one thing the brand can say that its competitors can’t, and build the plan around it.",
    does: ["Research", "Positioning", "Messaging", "Channel plan"],
    image: "/assets/images/studio-cards.jpg",
    alt: "Blank cards in a grid with a single card lit amber",
  },
  {
    title: "Creativity",
    line: "Give it a shape.",
    text: "Identity, design, film and content. The idea gets a look, a voice and a rhythm people will know when they see it again.",
    does: ["Identity", "Design", "Film", "Content"],
    image: "/assets/images/studio-paper.jpg",
    alt: "Curling sheets of paper lit from behind in amber",
  },
  {
    title: "Execution",
    line: "Put it to work.",
    text: "Websites, campaigns, media and search. We launch it, measure it, and keep improving the parts that earn their place.",
    does: ["Web", "Social", "Paid media", "SEO"],
    image: "/assets/thumbnails/light-figure.jpg",
    alt: "A figure standing beside a column of glitching light",
  },
];

export const process = [
  { n: "01", title: "Listen", text: "We start with your business: what you sell, who buys it, what has been tried and what the numbers say.", output: "A shared brief" },
  { n: "02", title: "Define", text: "Positioning, audience and goals get written down. If it doesn’t fit on a page, it isn’t clear yet.", output: "Strategy on a page" },
  { n: "03", title: "Make", text: "Identity, content, campaigns and web are designed together, reviewed with you as they take shape.", output: "The work itself" },
  { n: "04", title: "Launch", text: "Everything goes live to a plan: channels, budgets, tracking and people who know what they’re responsible for.", output: "A live campaign" },
  { n: "05", title: "Improve", text: "We read the results with you, keep what works, change what doesn’t, and plan the next round.", output: "The next move" },
];

/** The positioning statement, written the way we'd write one for a client. */
export const positioning: { lead: string; fill: string }[] = [
  { lead: "For", fill: "ambitious brands" },
  { lead: "who are done briefing", fill: "a different agency for every channel," },
  { lead: "SCAELIFY is", fill: "the creative and digital growth agency" },
  { lead: "that puts", fill: "strategy, branding and performance" },
  { lead: "under", fill: "one roof." },
];
