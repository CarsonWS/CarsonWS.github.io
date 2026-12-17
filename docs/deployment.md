# GitHub Pages

## First public release

Keep the source and site local until you have reviewed the exact GitHub account, repository name, public visibility, URL, tracked files and privacy concerns. The user must explicitly approve before Codex creates a public repository, pushes or enables Pages. Review the commit author as well as the files.

To connect GitHub, sign in through a browser. If GitHub CLI is missing, install it using the [official installer](https://cli.github.com/) or run this in PowerShell, then reopen the terminal.

```powershell
winget install --id GitHub.cli --exact
```

From the project terminal run

```powershell
gh auth login --hostname github.com --git-protocol https --web
gh auth setup-git
gh auth status
```

Complete the sign-in at GitHub. Never paste a password, device code or token in chat. You can ask Codex to handle repository creation and deployment after signing in and approving the review.

The following is a manual fallback **only after approval**. Replace USERNAME with the GitHub login throughout. First check if the account already has a site at https://USERNAME.github.io/. If USERNAME.github.io is taken, choose personal-portfolio in the repository name and visit https://USERNAME.github.io/personal-portfolio/ instead. Never overwrite an existing site. The workflow reads the repository name, so no path edits are needed.

```powershell
git ls-files
git log -1 --format=fuller
gh repo create USERNAME/USERNAME.github.io --public --source=. --remote=origin
```

In the repository choose **Settings → Pages → Build and deployment → Source → GitHub Actions**. If GitHub needs an initial branch, push first, select GitHub Actions, then rerun the workflow.

```powershell
git push -u origin main
```

Open **Actions → Publish portfolio**, wait for both jobs to finish and follow the deployment link. Confirm the address, navigation, social image, feed, media and a direct entry link when available. A green build alone does not confirm public availability.

## Publish later updates

A commit is a saved snapshot of the staged files on your computer. A push sends commits, including earlier history, to GitHub. On main this triggers automatic deployment. Before staging, verify each change is ready for public access.

```sh
npm run validate:content
npm run check
npm run build
npm run verify:site
git status --short
```

Stage approved files by exact path. For a new entry use the command printed by the approval utility. For example, after approving a profile edit run

```sh
git add -- src/config/profile.json
git diff --cached --stat
git diff --cached
```

Press q to leave the Git viewer. Inspect binary files directly. If everything is safe, use a descriptive message and push after approving publication.

```sh
git commit -m "Update public profile"
git push origin main
```

The workflow installs locked dependencies on Linux, checks the Pages URL against the account and repository, validates content, checks types, builds static output, checks links and deploys only dist. The public repository still exposes all tracked source and history.

## Recover

- **Wrong file staged**. Run `git restore --staged -- PATH` with the exact filename. The local copy stays.
- **Unwanted published change**. Start with a clean working tree, find its ID using `git log --oneline`, run `git revert ID`, verify, review and push the new commit. Reverting cannot erase leaked information. If a secret leaked, revoke it promptly and follow GitHub’s sensitive data removal guidance.
- **Install problem**. Check `node --version`, use Node 24 LTS and run `npm ci`. Do not delete the lockfile.
- **Build failed**. In Actions open the first failed step. Fix YAML indentation, mismatched slugs, file names including case or missing explicitly staged files. An empty collection warning is expected before adding work.
- **Permissions or 404**. Check Settings → Pages uses GitHub Actions, main is the deployment branch, the correct account owns the site, and the github-pages environment allows main. Check the exact Pages URL including any project path. Rerun the failed workflow after fixing settings.
- **Authentication failed**. Run `gh auth login` in your terminal and select browser authentication. Never put credentials in a remote URL.

References include [Astro’s GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/) and [GitHub’s custom workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
