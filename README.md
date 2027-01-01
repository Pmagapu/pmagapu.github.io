# Perraju Magapu · Portfolio

This is a static website. The HTML, CSS, JavaScript, images, fonts and résumé are ready to use. No build step or API keys are required.

## Preview

Open `index.html` directly, or run this command from the folder containing it.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Visit [localhost:8000](http://localhost:8000). Press Ctrl+C to stop the server.

## Check in and publish

Copy the contents of this folder into your repository, including `.gitignore`. Review the files with `git status` before committing. The portrait, email address and résumé will be visible to anyone who can access the repository.

For static hosting, serve the directory containing `index.html`. Only `index.html`, `style.css`, `site.js`, `Perraju-Magapu-Resume.pdf` and the full `assets/` directory are needed on the web server. If you publish the whole repository, the optional scripts and documentation will also be accessible.

## Edit the site

- Edit `index.html` for the profile, experience, project links and contact details.
- Edit `style.css` for the layout and `site.js` for interactions.
- Replace the portrait in `assets/perraju-magapu.webp` or the résumé PDF using the same filenames.

## Optional asset generators

The generated illustration and PDF are already included. To change the illustration, edit `scripts/platform.mjs` and run `node scripts/platform.mjs` with Node.js 18 or newer.

The résumé has its own text in `scripts/resume.py`. Edit that file before regenerating the PDF. These commands overwrite the existing PDF.

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r scripts/requirements.txt
.venv/bin/python scripts/resume.py
```

On Windows, use `.venv\Scripts\python.exe` in place of `.venv/bin/python`. Inter font licenses accompany the web font and PDF fonts in their respective directories.
