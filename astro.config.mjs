import { defineConfig } from 'astro/config'
import tailwind from '@astrojs/tailwind'

export default defineConfig({
	site: 'https://www.whiteatlas.org',
	build: { assets: 'charts/_astro' },
	prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
	integrations: [tailwind({ applyBaseStyles: false })],
})
