# Development

Run all commands at the project root in a VS Code terminal. This is an Astro static project using npm and Node 24. On a new checkout install dependencies with `npm ci`. Keep package-lock.json in Git.

| Command | Purpose |
| --- | --- |
| npm run dev | Prepare media and start local editing |
| npm run new:content | Generate a private draft |
| npm run validate:content | Check content schemas and referenced public files |
| npm run check | Check TypeScript and Astro components |
| npm run build | Generate approved media and static pages in dist |
| npm run verify:site | Check built routes, canonical links, sitemap and sensitive patterns |
| npm run preview | Serve the production build locally after stopping dev |

The content collection uses a shared strict schema and category checks. The approval utility copies only referenced files into ignored paths that must be staged individually. Build preparation replaces .generated and emits optimized WebP copies plus a single original per source. Do not edit generated files. The build stops for missing assets. Restore a missing file or remove its reference. The empty collection warning before your first entry is normal.

The shared shell and reusable media components live under src/layouts and src/components. Edit src/styles/site.css for tokens and layouts. Use locally hosted Newsreader for headings and Inter for body copy. Keep the warm paper and charcoal palettes, muted sage links and subtle rules. Light mode is the initial theme. Dark mode persists after selection. Keep media colors intact.

Home, Scouting & Analysis, Writing, Projects and About form the main navigation. The scouting index combines scouting, recruitment, tactics, video and data while individual URLs retain their original directories. The older /tactics/, /data/ and /work/ archives still work.

Listings show cover art only when supplied. Small archives use chronological order. Scouting & Analysis uses text filters for populated groups when more than one is available. Other archives get a category selector for at least four items spanning multiple categories. With twelve or more entries, a collapsed search panel adds sorting and filters drawn only from available values. All filtering happens in the browser.

For a release, check the homepage and an entry in a narrow and wide browser, tab through navigation, switch themes, verify PDFs and embeds, and inspect the published file list. Browser PDF controls vary. The open and download links work independently of embedded previews. Use npm run preview for final review. Never host a development server publicly.
