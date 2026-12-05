import { guides } from "./guides";
import { schools, schoolBySlug } from "./schools";
import {
  guidesForSchool,
  seasonGuideLinks,
  SEASON_GUIDE_SLUGS,
} from "./schoolGuides";

const hrefs = (slug) => guidesForSchool(schoolBySlug(slug)).map(([h]) => h);

test("no school page links a guide twice or repeats the Prepare block", () => {
  const prepare = [
    "/guides/mba-interview-from-resume",
    "/guides/mba-interview-story-bank",
    "/guides/isb-pgp-interview",
  ];
  for (const s of schools) {
    const h = hrefs(s.slug);
    expect(new Set(h).size).toBe(h.length);
    for (const p of prepare) expect(h).not.toContain(p);
  }
});

test("every guide's /schools link is a backlink on that school page", () => {
  for (const g of guides.filter((g) => g.slug !== "isb-pgp-interview"))
    for (const [, slug] of JSON.stringify(g).matchAll(
      /\/schools\/([a-z0-9-]+)/g,
    ))
      expect(hrefs(slug)).toContain(`/guides/${g.slug}`);
});

test("India pages get shared guides, international pages only linked ones", () => {
  expect(hrefs("iim-rohtak")).toContain(
    "/guides/iim-interview-call-7-day-plan",
  );
  expect(hrefs("spjimr")).toContain("/guides/wat-topics-2027-practice");
  expect(hrefs("spjimr")).not.toContain(
    "/guides/iim-interview-call-7-day-plan",
  );
  expect(hrefs("hbs")).not.toContain("/guides/wat-topics-2027-practice");
});

test("season guides exist and every backlink resolves", () => {
  expect(seasonGuideLinks()).toHaveLength(SEASON_GUIDE_SLUGS.length);
  const known = new Set(guides.map((g) => `/guides/${g.slug}`));
  for (const s of schools)
    for (const [h] of guidesForSchool(s)) expect(known.has(h)).toBe(true);
});
