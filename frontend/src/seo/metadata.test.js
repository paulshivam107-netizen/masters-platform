import {
  metadata,
  robots,
  publicOrigin,
  safeJson,
  publicPages,
} from "./metadata";
import { schools, india } from "../content/schools";
import { indiaHub } from "../content/indiaHub";
import { guides, faqs } from "../content/guides";
const live = {
  siteName: "MockMBA",
  siteUrl: "https://admissions-demo.org",
  allowIndexing: true,
};
test("preview stays out of indexes and never advertises localhost canonicals", () => {
  expect(
    metadata("/", { ...live, siteUrl: "http://localhost:3181" }).robots,
  ).toBe("noindex, follow");
  expect(metadata("/", { ...live, siteUrl: "" }).canonical).toBe("");
  expect(robots({ ...live, allowIndexing: false })).toBe(
    "User-agent: *\nDisallow: /\n",
  );
  for (const url of [
    "https://localhost",
    "https://127.0.0.1",
    "https://example.test",
    "https://name:secret@site.org",
    "https://site.org/path",
  ])
    expect(publicOrigin(url)).toBe("");
});
test("public pages get unique canonical metadata, but private and unknown routes cannot be indexed", () => {
  for (const route of Object.keys(publicPages)) {
    const m = metadata(route + "?utm_source=example", live);
    expect(m.indexable).toBe(true);
    expect(m.canonical).toBe(live.siteUrl + route);
    expect(m.jsonLd).not.toBeNull();
  }
  for (const route of [
    "/app/today",
    "/auth",
    "/programs",
    "/missing",
    "/guides/missing",
  ]) {
    const m = metadata(route, live);
    expect(m.indexable).toBe(false);
    expect(m.canonical).toBe("");
    expect(m.jsonLd).toBeNull();
  }
});
test("search bots can retrieve public launch content while separate training bots are excluded", () => {
  const r = robots(live);
  expect(r).toContain("User-agent: OAI-SearchBot\nAllow: /");
  expect(r).toContain("User-agent: Claude-SearchBot\nAllow: /");
  expect(r).toContain("User-agent: GPTBot\nDisallow: /");
  expect(r).toContain("Sitemap: https://admissions-demo.org/sitemap.xml");
  expect(
    safeJson({ text: "</script><script>alert(1)</script>" }),
  ).not.toContain("<");
});
test("priority interview pages have unique metadata and the right structured data", () => {
  const routes = [
    "/mba-interview-practice",
    "/guides/mba-interview-from-resume",
    "/guides/mba-interview-for-freshers",
    "/guides/mba-interview-work-experience",
  ];
  const seen = new Set();
  for (const route of Object.keys(publicPages)) {
    const m = metadata(route, live);
    expect(seen.has(m.title)).toBe(false);
    expect(seen.has(m.description)).toBe(false);
    seen.add(m.title);
    seen.add(m.description);
  }
  for (const route of routes) {
    const m = metadata(route, live);
    expect(m.canonical).toBe(live.siteUrl + route);
    expect(m.description.length).toBeLessThanOrEqual(200);
    expect(publicPages[route].updated).toBe("2026-10-15");
    const types = m.jsonLd["@graph"].map((n) => n["@type"]);
    if (route.startsWith("/guides/")) {
      expect(types).toEqual(
        expect.arrayContaining(["Article", "BreadcrumbList"]),
      );
    } else {
      expect(types).toContain("WebPage");
      expect(types).not.toContain("Article");
      expect(JSON.stringify(m.jsonLd)).not.toMatch(
        /Review|Rating|Offer|price/i,
      );
    }
  }
});
test("link cards use the current MockMBA image, and only on a public origin", () => {
  // X caches card images by URL: a changed image needs a new filename.
  expect(metadata("/", live).image).toBe(
    live.siteUrl + "/social-preview-v2.png",
  );
  expect(metadata("/", { ...live, siteUrl: "" }).image).toBe("");
});
test("page titles name the brand exactly once", () => {
  const routes = [
    ...Object.keys(publicPages),
    "/app/today",
    "/auth",
    "/missing",
  ];
  for (const route of routes) {
    const { title } = metadata(route, live);
    expect(title.split(live.siteName).length - 1).toBe(1);
  }
  expect(metadata("/privacy", live).title).toBe(
    "Privacy: how your data is handled | MockMBA",
  );
});
test("no public page says pilot", () => {
  for (const path of ["/", "/guides", "/privacy", "/help", "/schools"])
    expect(/pilot/i.test(metadata(path, live).description)).toBe(false);
  // Visitors read every guide and FAQ answer too.
  expect(/pilot/i.test(JSON.stringify([guides, faqs]))).toBe(false);
});
test("school pages name the programme, carry a checked date and breadcrumbs", () => {
  for (const school of schools) {
    const m = metadata(`/schools/${school.slug}`, live);
    expect(m.description).toContain(school.shortName);
    expect(m.description).toContain("Practise free.");
    expect(m.description.length).toBeLessThanOrEqual(155);
    expect(m.title.length).toBeLessThanOrEqual(70);
    expect(/pilot/i.test(m.title + m.description)).toBe(false);
    const nodes = m.jsonLd["@graph"];
    expect(nodes.map((n) => n["@type"])).toContain("BreadcrumbList");
    expect(nodes.find((n) => n["@type"] === "WebPage").dateModified).toBe(
      school.checked,
    );
  }
  expect(metadata("/schools/isb", live).title).toBe(
    "ISB PGP interview: process, questions | MockMBA",
  );
  // A school's own seo fields override the template.
  const sibm = metadata("/schools/sibm-pune", live);
  expect(sibm.title).toBe(
    "SIBM Pune interview dates 2027 and GE-PI format | MockMBA",
  );
  expect(sibm.description).toContain("SNAP 2026");
});
test("the Indian mock interview hub is indexed and lists every Indian school", () => {
  const m = metadata(indiaHub.path, live);
  expect(m.indexable).toBe(true);
  expect(m.canonical).toBe(live.siteUrl + indiaHub.path);
  const list = m.jsonLd["@graph"].find((n) => n["@type"] === "ItemList");
  expect(list.itemListElement).toHaveLength(india.length);
});

test("a school with quick answers emits FAQPage markup that matches the page", () => {
  const booth = schools.find((s) => s.slug === "chicago-booth");
  const faq = metadata("/schools/chicago-booth", live).jsonLd["@graph"].find(
    (n) => n["@type"] === "FAQPage",
  );
  expect(faq.mainEntity.map((q) => q.name)).toEqual(booth.faq.map((f) => f.q));
  expect(faq.mainEntity[0].acceptedAnswer.text).toBe(booth.faq[0].a);
  // A school without quick answers gets no FAQPage node.
  const none = schools.find((s) => !s.faq?.length);
  expect(
    metadata(`/schools/${none.slug}`, live).jsonLd["@graph"].some(
      (n) => n["@type"] === "FAQPage",
    ),
  ).toBe(false);
});

test("guide titles and descriptions fit in search results", () => {
  for (const guide of guides) {
    expect([guide.slug, guide.title.length <= 60]).toEqual([guide.slug, true]);
    expect([guide.slug, guide.description.length <= 160]).toEqual([
      guide.slug,
      true,
    ]);
  }
});
