# White Atlas Charts

The Astro gallery served at [whiteatlas.org/charts/](https://www.whiteatlas.org/charts/). It owns the gallery, chart detail pages, and published PNGs. The main site's Vercel rewrites forward `/charts/` and its descendants to this deployment. Generated CSS and JavaScript also stay under `/charts/`.

```powershell
npm ci
npm run build
npm run preview
```

Open `/charts/` on the preview URL. The build needs neither the main White Atlas checkout nor the private database. The shared navigation, typography and theme come from `white-atlas-shell`.

The sibling `white-atlas-database/charts/` folder owns the Python renderers, data, and sources. To update the gallery, render and review the chart there, then run `npm run charts:publish -- --charts-site ../white-atlas-charts` from the database folder. Review and commit the catalog and its corresponding PNGs together. Keep the existing public slugs and image URLs stable.

The previous `political-graphs` scripts, data, and images are preserved in Git history at `2289fb0`.
