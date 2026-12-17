import { useRouterState } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { recordVisitFn } from "@/lib/admin.functions";

const SESSION_KEY = "sss_visitor_session_id";

function getOrCreateSessionId(): string {
  try {
    const existing = sessionStorage.getItem(SESSION_KEY);
    if (existing) return existing;
    const next =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `sess-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    sessionStorage.setItem(SESSION_KEY, next);
    return next;
  } catch {
    return `sess-${Date.now()}`;
  }
}

export function VisitorTracker() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const lastTrackedRef = useRef<{ path: string; at: number } | null>(null);

  useEffect(() => {
    if (pathname.startsWith("/admin")) return;

    const now = Date.now();
    if (
      lastTrackedRef.current &&
      lastTrackedRef.current.path === pathname &&
      now - lastTrackedRef.current.at < 2000
    ) {
      return;
    }
    lastTrackedRef.current = { path: pathname, at: now };

    const sessionId = getOrCreateSessionId();
    const referrer = document.referrer || "Direct";
    const screen =
      typeof window !== "undefined" && window.screen
        ? `${window.screen.width}x${window.screen.height}`
        : "";

    void recordVisitFn({
      data: {
        path: pathname,
        referrer,
        screen,
        sessionId,
      },
    }).catch(() => {
      // Never block page navigation if visit logging fails
    });
  }, [pathname]);

  return null;
}
