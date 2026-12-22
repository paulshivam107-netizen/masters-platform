import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import LandingPage from "./LandingPage";

jest.mock("../../contexts/AuthContext", () => ({
  useAuth: () => ({ user: null }),
}));

jest.mock("../../contexts/ThemeContext", () => ({
  useTheme: () => ({ isDarkMode: false }),
}));

test("the hero names CAT/PI rounds and gives a time estimate", () => {
  const out = renderToString(
    <StaticRouter location="/">
      <LandingPage />
    </StaticRouter>,
  );
  expect(out).toContain("For IIM, ISB and XLRI interview rounds.");
  expect(out).toContain("5 questions, about 10 minutes");
});
