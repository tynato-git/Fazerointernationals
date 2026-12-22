import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Select the deployment adapter based on the hosting environment.
const nitroPreset =
  process.env.VERCEL === "1" ? "vercel" : undefined;

export default defineConfig({
  ...(nitroPreset
    ? {
        nitro: {
          preset: nitroPreset,
        },
      }
    : {}),

  tanstackStart: {
    server: { entry: "server" },
  },
});