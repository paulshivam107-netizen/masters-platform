import React from "react";
import { renderToString } from "react-dom/server";
import StaticSite from "../../seo/StaticSite";

beforeAll(() => {
  const log = console.error;
  jest.spyOn(console, "error").mockImplementation((message, ...rest) => {
    if (!String(message).includes("useLayoutEffect does nothing on the server"))
      log(message, ...rest);
  });
});
afterAll(() => console.error.mockRestore());

test("the setup guide puts the first interview question before the tracker", () => {
  const out = renderToString(<StaticSite path="/help" />);
  const first = out.indexOf("Practise your first interview question");
  expect(first).toBeGreaterThan(-1);
  expect(first).toBeLessThan(out.indexOf("Add your first application"));
  // /app/tracker and /app/compose are not routes; they fall through to Today.
  expect(out).not.toContain("%2Fapp%2Ftracker");
  expect(out).not.toContain("%2Fapp%2Fcompose");
});
