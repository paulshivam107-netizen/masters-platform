import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { useShowWorkspaceTools } from "./useShowWorkspaceTools";
import { listInterviews } from "../../api/interviewsApi";

jest.mock("../../api/interviewsApi", () => ({ listInterviews: jest.fn() }));

let shown;
function Probe({ hasWork = false }) {
  shown = useShowWorkspaceTools(true, hasWork, "home");
  return null;
}
const render = async (element) => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const root = createRoot(document.createElement("div"));
  await act(async () => root.render(element));
  act(() => root.unmount());
};

beforeEach(() => listInterviews.mockReset());

test("hidden on first run, shown once an interview exists", async () => {
  listInterviews.mockResolvedValue({ items: [] });
  await render(<Probe />);
  expect(shown).toBe(false);
  listInterviews.mockResolvedValue({ items: [{ id: 1 }] });
  await render(<Probe />);
  expect(shown).toBe(true);
});

test("shown for existing essays or applications, and when history fails", async () => {
  await render(<Probe hasWork />);
  expect(shown).toBe(true);
  expect(listInterviews).not.toHaveBeenCalled();
  listInterviews.mockRejectedValue(new Error("offline"));
  await render(<Probe />);
  expect(shown).toBe(true);
});
