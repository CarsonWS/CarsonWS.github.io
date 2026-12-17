# Carson Sberna

A soccer scouting and analysis portfolio built with Astro, TypeScript and Markdown. The static site runs without accounts, analytics, paid services or a database. Fonts are served locally. The homepage shows up to five manually ordered selections and the five most recent remaining entries. Empty sections stay hidden.

## Start here

Open VS Code and choose **File → Open Folder → Personal Portfolio**. Select **Terminal → New Terminal**. Run each command in this folder. On Windows use `npm.cmd` in place of `npm` if PowerShell blocks scripts.

Use Node.js 24 LTS (24.20 or later in the 24 series) and Git. On a new machine run `npm ci` once to install the locked packages. On the original computer they are already installed.

```sh
npm run dev
```

Open [the local website](http://127.0.0.1:4321/). Save edits to refresh. Restart after adding or removing files, especially media. Stop the server with Ctrl+C. The server is for local use only. Do not expose it to the internet.

- [Create or update work, media, profile and résumé](docs/content.md)
- [Publish through GitHub and recover from mistakes](docs/deployment.md)
- [Development and quality checks](docs/development.md)
- [Instructions for future Codex sessions](AGENTS.md)

## First entry

Run `npm run new:content`. Choose a template and give it a title. The terminal will print the private draft location. For help organizing material, create or open `local/intake/`, drop the files there and ask Codex to prepare a draft for review. Intake files never become site content automatically.

**Privacy**. Only approved material belongs in source files or Git history. Use a separate secure backup for private work. GitHub Pages and the public repository are public, even for unlinked files.
