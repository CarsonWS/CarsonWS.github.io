# Editing the portfolio

Run commands in the VS Code terminal at the project root. Use Ctrl+S to save. Keep originals in `local/intake/` or `local/resume/`. These directories are ignored. Create them if missing on a fresh checkout.

## Prepare work privately

You can ask Codex “Use the report and graphics in local/intake to prepare a scouting draft, summarize the supplied evidence, preserve sources and flag missing permissions. Leave it private for review.” Never give Codex access to a different project as part of this workflow.

For guided entry creation run

```sh
npm run new:content
```

Choose a number or type a category. Each category has its own template.

| Choose | For | Include when available |
| --- | --- | --- |
| scouting | Player report or positional evaluation | Player, club, role, strengths, tactical fit |
| recruitment | Shortlist, strategy or tournament study | Subject, criteria, sample, implications |
| tactics | Match or set-piece breakdown | Competition, annotated graphics |
| video | Video study | Authorized clips or source links and timestamps |
| data | Visualization case study | Graphics, period, sources, interpretation |
| writing | Article or research | Subtitle, citations, optional contents |
| projects | Technical case study | Status, technologies, repository and demo |

Open the new file in `local/drafts/`. Its filename without .md is the slug, the last part of the future URL. Keep it unchanged. Repeated titles receive a numeric suffix. Use VS Code **Markdown: Open Preview to the Side** for the body. The public site excludes drafts.

The block between the first two lines containing `---` is YAML. Replace the summary and date, using a quoted date like `'2026-10-05'`. Use two spaces for indentation. Leave unused options commented out with # or delete them. Remove empty headings. Write paragraphs below the second delimiter. Use `##` for section headings, `- ` for bullets, Markdown tables and `[source name](https://...)` for external links. Use structured media instead of raw HTML or inline image paths.

- To curate Selected Work, choose three to five approved entries. Set `featured: true` in each file. Remove the # before `featuredOrder: 1` and set the number to 1 for the first item, 2 for the second and so on. Smaller positive numbers appear first. Dates break ties, with unranked entries last. Change featured to false to remove an entry from the selection. The homepage shows up to five selections and the five newest remaining entries without duplicates. Empty sections stay hidden.
- Scouting reports, recruitment research and data analysis each have their own filter. Tactics and video share Tactical & Video Analysis. Filters appear automatically when multiple groups have work.
- Add tags, topics and skills as lists, for example `tags: [recruitment, midfield]`. Related work uses matching tags, disciplines, players or subjects. Give explicit slugs in `related: []` for priority.
- Optional text fields include type, subtitle, player, subject, club, competition, position, period, methodology, interpretation, tacticalFit and recruitmentImplications. Use lists for findings, strengths and development. Set toc to true for a contents list. Set updated to a quoted date after revising.
- Choose one project status from Planned, Prototype, In active development, Completed or Archived. Describe only features actually implemented in that section. Keep future work separate.
- The writing feed includes writing entries. All published entries appear in the sitemap. Dates do not schedule publication.

## Files, graphics and evidence

Put approved copies in `local/media/SLUG/images/`, `pdfs/` or `videos/` under that slug. Use simple names containing letters, digits, hyphens and underscores plus a lowercase extension. Only use sanitized, rights-cleared material. Original files are public even if the download button is hidden. Remove location data, private annotations, comments and unnecessary personal details before approval. Avoid files over 95 MB.

Adapt these optional fields inside the YAML, replacing existing keys. The names below illustrate syntax only. Remove anything you do not use.

```yaml
pdf: report.pdf
cover: {file: cover.jpg, alt: "Describe the cover"}
graphics:
  - file: chart.png
    alt: "Describe the information and key pattern"
    title: "Graphic heading"
    caption: "Explain the sample and interpretation"
    credit: "Creator and license"
    download: true
comparison:
  - {file: before.png, alt: "First view"}
  - {file: after.png, alt: "Second view"}
sources:
  - {label: "Source name and credit", url: "https://example.org/"}
videos:
  - {kind: link, src: "https://example.org/", caption: "Original source", start: 60}
  - {kind: local, src: clip.mp4, captions: captions.vtt, caption: "Explain the sequence"}
```

Use jpg, jpeg, png, webp or avif. The gallery opens full resolution. For any plot type export the graphic from your analysis tool. For sortable bars, set `chart` to a YAML object with title, description, optional unit and a values list of objects with label and nonnegative numeric value. Use measured values only. Include sample context and limitations.

Local video accepts mp4 or webm. Include English WebVTT captions for speech and explain visual details in text. Use start in seconds and optional credit and explanation. With verified embed rights use kind youtube with an 11-character ID or vimeo with a numeric ID. Loading contacts that provider. Otherwise link to the original authorized source. An embed may be blocked by the provider.

## Review and approve

```sh
npm run validate:content
npm run approve -- SLUG
```

Replace SLUG with the filename stem. Validation checks draft metadata and approved files. After reviewing the draft, rights, file metadata and printed file list, type APPROVE to create a local public-ready copy. It never commits or pushes. It refuses to overwrite existing work. The draft remains a private snapshot. Restart `npm run dev` and inspect the result. Follow the specific staging command printed by the utility, then the [publishing guide](deployment.md).

For later edits, prepare changes privately first. Apply approved edits to `src/content/CATEGORY/SLUG.md` and approved files to `assets/SLUG/`. To add a new approved PDF, put the file there, set pdf to its filename, restart and stage that file explicitly with `git add -f -- assets/SLUG/report.pdf`. Remove unused files from Git too. Never force-add an entire directory. To withdraw an entry, save a private copy, set that copy to draft and unapproved, then remove the published Markdown and associated media with `git rm -- src/content/CATEGORY/SLUG.md` and `git rm -r -- assets/SLUG` if present. Commit and push after reviewing. Previous public history can remain accessible.

## Profile and résumé

All personal details in `src/config/profile.json` are public. Keep unapproved details elsewhere. Use double quotes and no trailing commas. Change displayName, headline, intro, bio, interests, education, experience, soccerBackground, technicalSkills, analyticalSkills and careerInterests here. Use arrays of quoted strings for lists. Use full HTTPS addresses for linkedin, github and contact, or a professional mailto link for contact. The header and About page link to LinkedIn in a new tab. When a reviewed PDF is configured, Home and About open it directly in a new tab. About also offers a download. Empty values hide optional fields.

For a photo, put a reviewed image in `assets/profile/`, set photo to its filename and explicitly stage the file.

### Update the résumé

1. Save your latest Word document in `local/intake/`. Ask Codex “Prepare my updated résumé locally, keep the public address, and show me the PDF and website before publishing.” This is the only file you need to supply.
2. Preserve the original. On a private copy, replace the phone and email with the configured LinkedIn link. Remove comments, revision history, document properties, hidden text and private links. Flag specific locations and recurring schedules for review. Export locally to a one-page PDF and check the visible layout, extracted text, metadata and actual link targets.
3. Use the exact path `assets/resume/Carson_Sberna_Resume.pdf` for the cleaned copy. Set `resume.file` in `src/config/profile.json` to `Carson_Sberna_Resume.pdf` once. Later updates replace that file in place. Change `resume.updated` only when a revision date is known, using YYYY-MM-DD. No page edits are needed.
4. Restart `npm run dev` to refresh the generated media. Review the [local PDF](http://127.0.0.1:4321/media/resume/Carson_Sberna_Resume.pdf), Home, About, download and [embedded preview](http://127.0.0.1:4321/resume/).
5. Only after approval, stage the reviewed PDF with `git add -f -- assets/resume/Carson_Sberna_Resume.pdf` and stage the profile if edited with `git add -- src/config/profile.json`. Follow the [publishing guide](deployment.md). Verify the [permanent PDF](https://carsonws.github.io/media/resume/Carson_Sberna_Resume.pdf) after deployment. Never stage the Word original or intermediate files.

To withdraw the résumé, empty `resume.file`, remove the tracked PDF and publish those changes. Previous copies may remain in public history.
