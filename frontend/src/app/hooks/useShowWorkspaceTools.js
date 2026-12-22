import { useEffect, useState } from "react";
import { listInterviews } from "../../api/interviewsApi";

// First run (no interview, essay or application yet) hides Search and "+ New".
export function useShowWorkspaceTools(ready, hasWork, activeNav) {
  const [interviewed, setInterviewed] = useState(false);
  useEffect(() => {
    if (!ready || hasWork || interviewed) return undefined;
    const controller = new AbortController();
    listInterviews(0, controller.signal)
      .then((page) => setInterviewed(page.items.length > 0))
      .catch(() => {
        // Unknown history: show the tools rather than take them away.
        if (!controller.signal.aborted) setInterviewed(true);
      });
    return () => controller.abort();
  }, [ready, hasWork, interviewed, activeNav]);
  return hasWork || interviewed;
}
