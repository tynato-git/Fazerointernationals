import { withGlobalLoading } from "@/components/fazero/loading-store";

/**
 * Use for foreground JSON API requests. The global loader is shown while the
 * request is pending and is cleared on both success and failure.
 */
export async function apiRequest<T>(
  url: string,
  options?: RequestInit,
): Promise<T> {
  return withGlobalLoading(async () => {
    const response = await fetch(url, options);

    if (!response.ok) {
      const responseText = await response.text().catch(() => "");
      const detail = responseText.trim() || response.statusText;
      throw new Error(`API request failed (${response.status}): ${detail}`);
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return (await response.json()) as T;
  });
}
