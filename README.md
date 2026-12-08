# HackTheBox-All-Cheatsheets

A curated collection of **HTB cheat sheets** for quick revision and deep understanding of key concepts across different topics.

Whether you're cramming before exams, revising fundamentals, or just love concise notes—this repo is built for you.

---

## 📌 What’s Inside

This repository contains:

- 📄 Concise cheat sheets  
- ⚡ Quick-reference summaries  
- 🧩 Tool Commands  

Topics may include (depending on what you upload):

---

## 🚀 How to Use

1. Browse the file by topic  
2. Open any cheat sheet  
3. Revise concepts quickly before tests/interviews  
4. Download or print if needed  

---

## ✨ Features

- Minimal and distraction-free  
- Easy to scan quickly  
- Ideal for last-minute revision  
- Visual learning friendly  

---

## 🤝 Contributing

Contributions are welcome!

If you’d like to add your own cheat sheets:

1. Fork the repo  
2. Add your files in the appropriate folder  
3. Create a Pull Request  

---

## 📢 Notes

- These cheat sheets are meant for **quick revision**, not full learning.  
- Always refer to detailed resources for in-depth understanding.

---

## ⭐ Support

If you find this helpful:

- Star ⭐ the repo  
- Share it with friends  
- Use it to ace your exams 💪  

---

## 📬 Contact

Feel free to reach out for suggestions or collaboration!

## 🌐 Combined security library

This repository includes a responsive landing page for **HTB-All-Cheatsheets + [OneCheckSheet](https://github.com/anuprm/OneCheckSheet)**. The bundled catalog currently has 104 PDFs and 152 independently readable Markdown references. Counts refresh during deployment.

### Features

- One search and topic system across both repositories, with source filters.
- Full-text search for OneCheckSheet Markdown (PDF search matches metadata only).
- In-page PDF viewer with selectable text, zoom, pagination and deep links.
- Sanitized Markdown reader with section navigation, code-copy buttons, and in-reference search.
- Browser-local bookmarks and recently opened references, preserved across formats.
- Responsive grid/list views, sorting, and pagination.
- Locally served fonts, PDF.js, Marked, and DOMPurify; no runtime GitHub API or CDN dependencies.

### Publish or update

Copy the website files into this repository's root alongside your PDFs, including `assets/`, `scripts/`, and `.github/workflows/pages.yml`. Under **Settings → Pages**, choose **GitHub Actions** as the source. Commit and push to `main`, or run **Deploy cheat sheet library** manually. After successful deployment, the site is available at **https://anuprm.github.io/HTB-All-Cheatsheets/**.

The workflow reads the latest OneCheckSheet README and contribution guide on each deployment. It also runs daily at 03:15 UTC, subject to GitHub's scheduled-workflow policies. There is no need to combine the source repositories or manually copy their contents. Only Markdown is imported; linked exploit binaries and executable resources remain on GitHub and are not executed.

### Run locally

```sh
python -m http.server 8000
# Open http://localhost:8000
```

To regenerate the catalog from the bundled snapshot:

```sh
pip install 'pypdf>=5,<7'
python scripts/build_index.py
```

To refresh the snapshot from an existing OneCheckSheet checkout:

```sh
python scripts/build_index.py --onechecksheet ../OneCheckSheet
```

See **[START-HERE.md](START-HERE.md)** for full installation, upgrade, and synchronization instructions. OneCheckSheet content is attributed to its source; bundled browser-library licenses and versions are in `assets/vendor/`, and font licenses are in `assets/`.
