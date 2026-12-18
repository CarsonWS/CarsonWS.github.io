# Maintaining Carson Sberna’s portfolio

Prioritize publishing Carson’s real work over expanding the site. Keep new functionality proportionate to a concrete content need. Stay within this project. Never inspect neighboring projects, sessions or personal records. Work in a coordinated pass. Use the local README and docs. Ask only for missing personal facts, authentication, publication approval or genuine blockers.

## Design and structure

Keep Astro static, TypeScript strict, npm with its lockfile, Markdown and the work collection. No trackers, paid services, runtime databases or external fonts. Site.astro owns layout and metadata. Keep the site personal, understated and written in plain first person. Use warm paper, charcoal, muted sage, Newsreader headings, Inter body text and fine dividers. Preserve original media colors. Avoid promotional banners, decorative artwork, generic covers, badges and empty homepage sections. Keep focus indicators and mobile navigation accessible. Default to light mode and persist a deliberate theme choice.

Keep Home, Scouting & Analysis, Writing, Projects and About in the header. Keep LinkedIn in the header and About only, opening in a new tab. Link to a reviewed résumé from Home and About only when configured. Use horizontal listings with optional real thumbnails. Keep prose comfortably narrow and allow wide reports, charts and demos. Select three to five entries using featured and featuredOrder, lowest number first. Exclude displayed selections from Recent Work. Show only populated scouting filters and combine tactics with video. Keep short lists chronological, limit category filters to relevant choices and collapse advanced tools for larger archives. Use link(), route() and asset() for both Pages URL formats.

Personal facts belong only in src/config/profile.json after explicit approval. Do not infer a name from Windows or GitHub. No invented reports, credentials, statistics, accomplishments or functionality. Distinguish Planned, Prototype, In active development, Completed and Archived.

## Content and privacy

The seven templates map to category folders under src/content. Group scouting, recruitment, tactics, video and data under /scouting/ without changing their stored categories or existing entry paths. Preserve legacy archives and the /work/ library. Schema and asset checks live in src/config/schema.mjs and scripts. Keep drafts in local/drafts and files in local/media or local/intake. Use npm run new:content. Never auto-publish intake. Keep all unapproved, private or restricted material outside Git, public source and generated assets. Do not expose a dev server. Do not add a public directory that gets copied wholesale.

Verify original sources, permissions, licenses, attribution and private metadata. Prefer an authorized source link when uncertain. Never download restricted match footage. Provide descriptive alt text, explanations, captions, methods and source links. Do not include sensitive information in logs, screenshots, structured data, search, feeds or Git history.

## Résumé updates

Use the latest user-designated DOCX in local/intake/ only as a private source. Preserve its bytes and work locally on a separate copy. Keep its one-page formatting and substantive wording. Replace email and phone with the configured LinkedIn hyperlink. Remove metadata, hidden text, tracked changes, comments and private link targets. Flag exact locations, recurring schedules and other privacy concerns before publication. Compare the rendered PDF and extracted text to the source.

Keep the approved filename assets/resume/Carson_Sberna_Resume.pdf and permanent route /media/resume/Carson_Sberna_Resume.pdf. Set resume.file in src/config/profile.json to that filename and keep the /resume/ viewer working. Use the shared resumeUrl for direct Home and About links and the About download. Show the local PDF and preview for explicit approval before staging. Force-add only that exact reviewed PDF, keep DOCX files out of Git, and verify the deployed PDF matches the approved bytes. See docs/content.md.

## Release

Only after explicit entry approval use the approval utility to copy reviewed content. Stage individual reviewed paths. Never blanket force-add. Check git status, staged diff, binary files and commit identity before committing. Builds must reject unapproved public sources. Check npm run validate:content, npm run check, npm run build and npm run verify:site. Consolidate relevant checks, include browser checks when available, and rerun only affected checks after fixes.

Keep redesign work local and uncommitted until the user explicitly approves the reviewed changes. Before public repository creation, public push or enabling deployment, show the exact repository name, visibility, URL, files, content and privacy risks. Obtain explicit user approval for those actions. Never request credentials in chat. GitHub Actions deploys main to Pages. Check the public site before claiming deployment. Preserve the zero-cost constraint and the ability to use either an account site or a project subpath.
