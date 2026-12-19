import { guides } from "./guides";

const bySlug = (slug) => guides.find((g) => g.slug === slug);
const IIM_GUIDES = [
  "iim-personal-interview-questions",
  "wat-topics-2027-practice",
  "iim-interview-call-7-day-plan",
];
const INDIA_GUIDES = [
  "wat-topics-2027-practice",
  "iim-personal-interview-questions",
];
// The PI/WAT-season guides, linked from the schools index and the India hub.
export const SEASON_GUIDE_SLUGS = [
  ...IIM_GUIDES,
  "snap-sibm-pune-ge-piwat",
  "xat-xlri-interview",
  "fms-delhi-mdi-gurgaon-selection",
  "mdi-gurgaon-pgdm-selection-process",
  "what-is-wat-gd-pi-mba-admissions",
];

// Already linked by the "How to prepare" block on every school page (ISB page adds isb-pgp-interview).
const PREPARE_LINKED = new Set([
  "mba-interview-from-resume",
  "mba-interview-story-bank",
  "isb-pgp-interview",
]);

const toLinks = (list) => list.map((g) => [`/guides/${g.slug}`, g.title]);
export const seasonGuideLinks = () =>
  toLinks(SEASON_GUIDE_SLUGS.map(bySlug).filter(Boolean));

// Guides for a school: any guide that links to /schools/<slug> anywhere in its content, plus
// shared Indian guides (IIM pages get the IIM set, other India pages get WAT and PI questions).
export function guidesForSchool(school) {
  const link = new RegExp(`/schools/${school.slug}(?![\\w-])`);
  const slugs = new Set(
    guides.filter((g) => link.test(JSON.stringify(g))).map((g) => g.slug),
  );
  if (school.region === "India") {
    const isIim = /^iim(-|[a-z]$)/.test(school.slug);
    for (const s of isIim ? IIM_GUIDES : INDIA_GUIDES) slugs.add(s);
  }
  return toLinks(
    guides.filter((g) => slugs.has(g.slug) && !PREPARE_LINKED.has(g.slug)),
  );
}
