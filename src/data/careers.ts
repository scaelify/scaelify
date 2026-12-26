/* ------------------------------------------------------------------ */
/*  Careers — edit this file to control what /careers shows.           */
/*                                                                     */
/*  status: "open"    listed with an Apply button                      */
/*  status: "closed"  hidden from the page and the application form    */
/*  When every role is closed the page switches to a "no open roles"   */
/*  message and keeps the open application.                            */
/* ------------------------------------------------------------------ */

export type Position = {
  id: string;
  status: "open" | "closed";
  title: string;
  team: string;
  type: "Full-time" | "Part-time" | "Contract" | "Internship";
  experience: string;
  location: string;
  summary: string;
  skills: string[];
  responsibilities: string[];
};

const LOCATION = "Ahmedabad, India";

export const positions: Position[] = [
  {
    id: "frontend-developer",
    status: "open",
    title: "Frontend Developer",
    team: "Web",
    type: "Full-time",
    experience: "0–2 years",
    location: LOCATION,
    summary: "Turn designs into fast, responsive websites that feel as considered as they look.",
    skills: ["HTML", "CSS", "JavaScript", "Vue / React", "Responsive development"],
    responsibilities: [
      "Build marketing sites and landing pages from Figma designs",
      "Make layouts and interactions hold up from small phones to large desktops",
      "Work with designers on motion, detail and accessibility",
      "Keep pages fast, tidy and easy for the next person to maintain",
    ],
  },
  {
    id: "graphic-designer",
    status: "open",
    title: "Graphic Designer",
    team: "Creative",
    type: "Full-time",
    experience: "0–2 years",
    location: LOCATION,
    summary: "Shape identities, campaigns and everyday brand material with a clear eye for type and layout.",
    skills: ["Figma", "Adobe Photoshop", "Illustrator", "Visual design"],
    responsibilities: [
      "Design social, print and campaign assets within a brand system",
      "Help develop logos, visual identities and guidelines",
      "Prepare clean, production-ready files",
      "Present your thinking, take feedback and push the next version further",
    ],
  },
  {
    id: "social-media-executive",
    status: "open",
    title: "Social Media Executive",
    team: "Marketing",
    type: "Full-time",
    experience: "0–2 years",
    location: LOCATION,
    summary: "Run brand channels day to day: what goes out, when, and what we learn from it.",
    skills: ["Social media management", "Content planning", "Analytics"],
    responsibilities: [
      "Plan and maintain monthly content calendars",
      "Write captions and brief designers and editors",
      "Publish, reply and keep an eye on the community",
      "Track what performs and turn it into next month’s plan",
    ],
  },
  {
    id: "performance-marketing-executive",
    status: "open",
    title: "Performance Marketing Executive",
    team: "Marketing",
    type: "Full-time",
    experience: "0–2 years",
    location: LOCATION,
    summary: "Set up, run and improve paid campaigns, and be able to explain every rupee.",
    skills: ["Meta Ads", "Google Ads", "Campaign optimisation"],
    responsibilities: [
      "Build and manage campaigns on Meta and Google",
      "Test audiences, creative and landing pages",
      "Check tracking and keep the data trustworthy",
      "Report results in plain language, with a recommendation",
    ],
  },
  {
    id: "content-creator-video-editor",
    status: "open",
    title: "Content Creator / Video Editor",
    team: "Creative",
    type: "Full-time",
    experience: "0–2 years",
    location: LOCATION,
    summary: "Find the story in the footage and cut it so people watch to the end.",
    skills: ["Video editing", "Content creation", "Storytelling"],
    responsibilities: [
      "Shoot and edit short-form video for brand channels",
      "Shape hooks, pacing, sound and captions",
      "Develop ideas with strategists and designers",
      "Keep a sharp eye on formats without copying them",
    ],
  },
];

export const openPositions = positions.filter((position) => position.status === "open");

/** Value used by the form when someone applies without a listed role. */
export const OPEN_APPLICATION = "open-application";

export const culture = [
  { title: "Creative collaboration", text: "Strategists, designers, editors and developers work on the same brief, in the same conversation. Good ideas can come from any of them." },
  { title: "Learning and development", text: "You’ll be shown how things are done, asked why you did it your way, and given room to get better at both." },
  { title: "Real-world projects", text: "Your work goes live. You’ll see it in feeds, on screens and in the numbers." },
  { title: "Ownership and responsibility", text: "You’ll have parts of a project with your name on them, and support when you need it." },
  { title: "Room to grow", text: "We’re building the agency as we go. As it grows, so does what you can take on." },
];
