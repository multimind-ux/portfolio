# Personal portfolio — Abdulfatai Abdulbasit

A static, mobile-first portfolio built with plain HTML, CSS and JavaScript. No framework, no build step, no backend. Everything you would normally edit lives in one place: the `SITE_DATA` object at the **top of `script.js`**.

## Live site

- **Vercel:** <https://portfolio-multimind.vercel.app/>
- **GitHub Pages:** <https://multimind-ux.github.io/portfolio/>

The Vercel project is `multimind/portfolio`. It is not currently connected to the GitHub repo, so redeploy after changes with `npx vercel deploy --prod` or connect the repo in the Vercel dashboard.

## Files

- `index.html` — page structure, SEO tags, Open Graph tags, Person JSON-LD
- `style.css` — dark violet theme, responsive layout, animations
- `script.js` — **all editable content** (`SITE_DATA`) plus rendering and interactions
- `assets/favicon.svg` — tab icon
- `assets/cover.svg` — decorative cover used on featured project cards
- `assets/og-image.svg` — placeholder social preview image

## Preview locally

**Simplest:** open `index.html` in your browser. The site works directly from the file system.

**Recommended:** serve the folder so paths behave exactly like they will online:

```bash
cd portfolio
python3 -m http.server 8000
```

Then visit <http://localhost:8000>. Stop the server with `Ctrl+C`.

If you use VS Code, the "Live Server" extension works too.

## Deploy to Vercel

1. Create a GitHub repository and push this folder to it.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Settings:
   - Framework Preset: **Other** (or leave detected as none)
   - Root Directory: the folder containing `index.html` (`.` if you pushed this folder as the repo root)
   - Build Command: leave empty
   - Output Directory: leave empty
4. Click **Deploy**. No environment variables or build commands are needed.

**Deploy from the terminal instead:**

```bash
cd portfolio
npx vercel deploy --prod
```

The site is already deployed at <https://portfolio-multimind.vercel.app/>. The OG tags in `index.html` currently point to the GitHub Pages URL and the SVG social preview; update them if Vercel becomes the canonical domain or if you replace the preview image.

## Deploy to GitHub Pages

1. Push the folder to a GitHub repository.
2. Open the repo → **Settings → Pages**.
3. Under **Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: `main` (or your default branch), folder: **/(root)**
4. Save. Your site will be live at `https://YOUR_USERNAME.github.io/YOUR_REPO/`.
5. All asset paths are relative, so the site works in a repository subpath.
6. If you use a custom domain or a different repo path, update `og:url` and `og:image` in `index.html` to match.

## TODO checklist

Every placeholder is deliberately marked with `TODO`. Clicking a TODO chip on the site shows a reminder; nothing links to a made-up address.

### In `script.js` (inside `SITE_DATA`)

- [ ] `hero.buttons` — "Download CV": add a real CV file path or URL (or remove the button)
- [ ] `projects[0]` Tenant Management App — GitHub link
- [ ] `projects[0]` Tenant Management App — live demo link
- [ ] `projects[1]` Husnah Coll — GitHub link
- [ ] `projects[1]` Husnah Coll — live demo link
- [ ] `projects[2]` Jibola Stitches — GitHub link
- [ ] `projects[2]` Jibola Stitches — live demo link
- [ ] `projects[3]` FastAPI mini-projects — GitHub link
- [ ] `projects[3]` FastAPI mini-projects — live demo link
- [ ] `projects[4]` EDT 314 Automated Video Pipeline — GitHub link
- [ ] `projects[4]` EDT 314 Automated Video Pipeline — sample video link
- [ ] `projects[5]` Fan Control Panel for Linux — GitHub link
- [ ] `projects[5]` Fan Control Panel for Linux — live demo link
- [ ] `projects[6]` Custom Linux desktop — GitHub link
- [ ] `projects[6]` Custom Linux desktop — screenshots link
- [ ] `projects[7]` "Virus Detected" simulation — GitHub link
- [ ] `projects[7]` "Virus Detected" simulation — live demo link
- [ ] `projects[8]` SIWES Portfolio and NexaTech Solutions — GitHub link
- [ ] `projects[8]` SIWES Portfolio and NexaTech Solutions — live demo link
- [ ] `projects[9]` Study-material generator — GitHub link
- [ ] `projects[9]` Study-material generator — sample output link
- [ ] `writing.link` — link to read the mystery stories
- [ ] `contact.mailtoRecipient` — real email address for the contact form (required before the form works)
- [ ] `contact.links` — Email
- [ ] `contact.links` — GitHub
- [ ] `contact.links` — LinkedIn
- [ ] `contact.links` — WhatsApp
- [ ] `contact.links` — X

### In `index.html`

- [x] `og:url` — set to `https://multimind-ux.github.io/portfolio/`
- [x] `og:image` — set to the absolute URL of `assets/og-image.svg`

### In `assets/`

- [ ] Replace `og-image.svg` with a real 1200×630 PNG (or keep the SVG if your sharing platform accepts it), then update `og:image` accordingly
- [ ] Optionally replace `favicon.svg` with your own icon

### Optional details to review

- [ ] `experience` entry "SIWES industrial training" — add the organisation name if you want it shown (currently a neutral description, not a placeholder)
- [ ] Person JSON-LD in `index.html` — add `sameAs` links only once your real profiles exist

## Notes

- New project images: put them in `assets/` and add `loading="lazy" decoding="async"` plus meaningful `alt` text to the `<img>` tag.
- Content is rendered with JavaScript. With JavaScript disabled, visitors see a short fallback message.
- Colours are defined as CSS variables at the top of `style.css`.
- No analytics, no trackers, no external libraries.
