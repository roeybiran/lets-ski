import { defineConfig } from "cf/config";

// Assets-only Worker: `next build` writes the static site to ./out, and
// `cf deploy ./out` uploads it with these settings.
export default defineConfig({
	worker: {
		name: "lets-ski",
		compatibilityDate: "2026-12-01",
		domains: ["lets-ski.roeybiran.com"],
		assets: {
			notFoundHandling: "404-page",
		},
		observability: {
			enabled: true,
		},
	},
});
