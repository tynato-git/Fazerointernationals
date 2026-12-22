

type Listener = () => void;

let activePromises = 0;
const activeSources = new Set<string>();
const listeners = new Set<Listener>();

function notify() {
  if (typeof window === "undefined") return;
  listeners.forEach((listener) => listener());
}

export function subscribeToLoading(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getActiveLoadingCount() {
  if (typeof window === "undefined") return 0;
  return activePromises + activeSources.size;
}

/** Register or clear a named loading state from an external SDK or form hook. */
export function setGlobalLoading(source: string, isLoading: boolean) {
  if (typeof window === "undefined") return;

  const changed = isLoading
    ? !activeSources.has(source)
    : activeSources.has(source);

  if (!changed) return;

  if (isLoading) activeSources.add(source);
  else activeSources.delete(source);

  notify();
}

/** Track a foreground async operation without delaying its execution. */
export async function withGlobalLoading<T>(
  operation: () => Promise<T>,
): Promise<T> {
  const trackInBrowser = typeof window !== "undefined";

  if (trackInBrowser) {
    activePromises += 1;
    notify();
  }

  try {
    return await operation();
  } finally {
    if (trackInBrowser) {
      activePromises = Math.max(0, activePromises - 1);
      notify();
    }
  }
}
