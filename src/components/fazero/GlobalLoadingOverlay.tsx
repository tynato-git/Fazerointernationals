import { useSyncExternalStore } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useIsFetching, useIsMutating } from "@tanstack/react-query";
import {
  getActiveLoadingCount,
  subscribeToLoading,
} from "./loading-store";

/** One in-app loader for foreground navigation and data operations. */
export function GlobalLoadingOverlay() {
  const isNavigating = useRouterState({
    select: (state) => state.isLoading,
  });

  // Keep existing content visible during background refetches.
  const initialQueriesLoading = useIsFetching({
    predicate: (query) => query.state.status === "pending",
  });
  const mutationsLoading = useIsMutating();
  const trackedRequests = useSyncExternalStore(
    subscribeToLoading,
    getActiveLoadingCount,
    () => 0,
  );

  const isLoading =
    isNavigating ||
    initialQueriesLoading > 0 ||
    mutationsLoading > 0 ||
    trackedRequests > 0;

  if (!isLoading) return null;

  return (
    <div
      className="fazero-global-loader"
      role="status"
      aria-live="polite"
      aria-label="Loading Fazero content"
    >
      <div className="fazero-loader-content">
        <div className="fazero-loader-visual" aria-hidden="true">
          <svg className="fazero-loader-ring" viewBox="0 0 100 100">
            <circle className="fazero-loader-track" cx="50" cy="50" r="43" />
            <circle className="fazero-loader-arc" cx="50" cy="50" r="43" />
          </svg>
          <img
            className="fazero-loader-logo"
            src="/images/fazero-logo-symbol.png"
            alt=""
            aria-hidden="true"
            width={66}
            height={50}
            loading="eager"
            decoding="async"
          />
        </div>
        <span className="fazero-loader-name">FAZERO</span>
        <span className="fazero-loader-brand-subtitle">INTERNATIONAL</span>
        <span className="fazero-loader-label">Loading content</span>
      </div>
    </div>
  );
}
