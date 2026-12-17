# Maintaining Fieldwork

Stay within this project. Never inspect neighboring projects, sessions or personal records. Work in a coordinated pass. Use the local README and docs. Ask only for missing personal facts, authentication, publication approval or genuine blockers.

## Design and structure

Keep Astro static, TypeScript strict, npm with its lockfile, Markdown and the work collection. No trackers, paid services, runtime databases or external fonts. Site.astro owns layout and metadata. Use the shared CSS tokens, deep navy, mint accents, off-white reading surfaces, Manrope headings and Inter text. Keep the original pitch illustration, restrained motion, focus indicators, mobile menus and persisted themes accessible. Keep empty collections useful without fake listings. Use link(), route() and asset() for both Pages URL formats.

Personal facts belong only in src/config/profile.json after explicit approval. Do not infer a name from Windows or GitHub. No invented reports, credentials, statistics, accomplishments or functionality. Distinguish Planned, Prototype, In active development, Completed and Archived.

## Content and privacy

The seven templates map to category folders under src/content. Scouting and recruitment share a public section, as do tactics and video. Schema and asset checks live in src/config/schema.mjs and scripts. Keep drafts in local/drafts and files in local/media or local/intake. Use npm run new:content. Never auto-publish intake. Keep all unapproved, private or restricted material outside Git, public source and generated assets. Do not expose a dev server. Do not add a public directory that gets copied wholesale.

Verify original sources, permissions, licenses, attribution and private metadata. Prefer an authorized source link when uncertain. Never download restricted match footage. Provide descriptive alt text, explanations, captions, methods and source links. Do not include sensitive information in logs, screenshots, structured data, search, feeds or Git history.

## Release

Only after explicit entry approval use the approval utility to copy reviewed content. Stage individual reviewed paths. Never blanket force-add. Check git status, staged diff, binary files and commit identity before committing. Builds must reject unapproved public sources. Check npm run validate:content, npm run check, npm run build and npm run verify:site. Consolidate relevant checks, include browser checks when available, and rerun only affected checks after fixes.

Before public repository creation, public push or enabling deployment, show the exact repository name, visibility, URL, files, content and privacy risks. Obtain explicit user approval for those actions. Never request credentials in chat. GitHub Actions deploys main to Pages. Check the public site before claiming deployment. Preserve the zero-cost constraint and the ability to use either an account site or a project subpath.
