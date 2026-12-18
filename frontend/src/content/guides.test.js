import { guides } from "./guides";
import { schools } from "./schools";

const schoolSlugs = new Set(schools.map((s) => s.slug));
const guideSlugs = new Set(guides.map((g) => g.slug));

test("guide slugs are unique", () => {
  expect(guideSlugs.size).toBe(guides.length);
});

describe.each(guides)("guide: $slug", (guide) => {
  test("related links resolve", () => {
    for (const [href] of guide.related) {
      const m = href.match(/^\/(guides|schools)\/(.+)$/);
      if (!m) continue;
      expect((m[1] === "guides" ? guideSlugs : schoolSlugs).has(m[2])).toBe(
        true,
      );
    }
  });
  test("CTA targets a real workspace route", () => {
    expect(guide.next).not.toMatch(/^\/app\/(tracker|compose)/);
  });
  test("visitor copy never says pilot", () => {
    expect(JSON.stringify(guide)).not.toMatch(/pilot/i);
  });
});
