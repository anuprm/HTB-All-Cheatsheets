# HTB + OneCheckSheet: one security library

The updated landing page combines:

- **104 HTB PDF cheat sheets** from `anuprm/HTB-All-Cheatsheets`.
- **152 readable Markdown references** extracted from `anuprm/OneCheckSheet` (including the tool directory and contribution guide).

Counts reflect the included snapshot; deployment rebuilds them from the current files.

## Upgrade the previous landing page

1. Extract this ZIP into the root of your **HTB-All-Cheatsheets** repository. Replace the previous website files, including `.github/workflows/pages.yml`. Keep your existing PDFs where they are.
2. Commit and push the changes to `main`.
3. In GitHub **Settings → Pages → Build and deployment → Source**, choose **GitHub Actions** if you have not already done so.
4. Open **Actions → Deploy cheat sheet library** and run it, or let your push trigger deployment.
5. Once it succeeds, visit `https://anuprm.github.io/HTB-All-Cheatsheets/`.

The archive includes the complete website and OneCheckSheet Markdown snapshots, but does **not** duplicate your 104 PDF files. There is no need to merge the two GitHub repositories. No changes have been pushed to either repository from this workspace.

## Where to find OneCheckSheet

In the website, use the repository selector above the search box:

- **All repositories (256)**: both collections together.
- **HTB Cheatsheets (104)**: the existing PDF files.
- **OneCheckSheet (152)**: readable Markdown sections, not additional PDFs. Click a card marked **OneCheckSheet / MD** to open its formatted content.

This does not change GitHub's normal repository file listing. If you are looking at the repository itself, you will still see your PDFs there. Use the website preview or the published GitHub Pages URL to access the combined reader.

If the website shows only PDFs, select **All repositories** or **OneCheckSheet** and clear any search/topic filters. If there is no repository selector, you are viewing the previous website version: replace the complete website bundle (including `app.js`, `assets/catalog.json`, `assets/onechecksheet/`, and the workflow), redeploy, then hard-refresh. Do not replace only `index.html`.

The website's download buttons have been removed from both readers. The original-source links remain; this UI change does not prevent saving public files through GitHub or a browser.

## How synchronization works

On a push to the HTB repository, a manual workflow run, or the scheduled daily run at 03:15 UTC, the workflow:

1. Checks out your HTB repository and its PDFs.
2. Fetches only `README.md` and `Extra.md` from the `main` branch of `anuprm/OneCheckSheet`.
3. Rebuilds the combined catalog with `scripts/build_index.py`.
4. Deploys the static website to GitHub Pages.

This is **build-time synchronization**, not a live browser API. Your visitors do not need GitHub authentication and are not subject to GitHub API rate limits. Changes in OneCheckSheet appear on the next successful deployment. GitHub may disable scheduled workflows in inactive public repositories; a manual run or push can be used to refresh the site.

OneCheckSheet references link back to their original locations on GitHub. Exploit binaries and executable resource files are not bundled or executed by this integration; existing links to those repository resources remain accessible on GitHub.

## Features

- Repository filters: All repositories / HTB Cheatsheets / OneCheckSheet.
- Search across titles, topics, descriptions, and OneCheckSheet Markdown contents. PDF contents are not full-text indexed.
- Eight topic filters, sorting, pagination, grid/list display.
- Browser-local bookmarks and reading history for both formats. Existing bookmarks from the first website version are retained.
- PDF reader with selectable text, zoom, page navigation and shareable links.
- Sanitized Markdown reader with a table of contents, copyable code blocks, in-reference search, and source links.
- Mobile-friendly layout, no analytics, and locally hosted fonts and browser libraries.

## Preview locally

From your repository root:

```sh
python -m http.server 8000
```

Open `http://localhost:8000`. Serve over HTTP; do not open `index.html` directly from disk.

The complete working copy in this workspace is `/home/user/htb-cheatsheets`; its running preview is temporary, not a GitHub Pages publication.

## Rebuild locally

Use the included OneCheckSheet snapshot:

```sh
pip install 'pypdf>=5,<7'
python scripts/build_index.py
```

Or refresh it from a local checkout of the second repository:

```sh
git clone --depth 1 https://github.com/anuprm/OneCheckSheet.git ../OneCheckSheet
python scripts/build_index.py --onechecksheet ../OneCheckSheet
```

Only Markdown is read from that checkout. The source revision is recorded in `assets/onechecksheet/REVISION`. Chapter parsing, descriptions, and topic assignment can be customized in `scripts/onechecksheet_index.py`.

## Keyboard shortcuts

- `/`: focus library search.
- `←` / `→`: change PDF pages.
- `Enter` / `Shift+Enter`: next/previous match in the Markdown search field.
- `Esc`: close the reader.

For security techniques, use only environments where you have authorization.
