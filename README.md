# Tanvesh Patil — Portfolio

Personal portfolio: Automation Engineer (AIOps, ITOM, intelligent automation) and photographer, based in Mumbai.

Plain HTML, CSS and JavaScript — no build step.

## Sections
- Split hero: photography | engineering
- About
- Photography gallery (filters + full-screen lightbox)
- Engineering projects
- Toolkit (skills and camera gear)
- Work experience, education and certifications
- Social links and contact
- Quote-of-the-day sticky note (changes daily)

## Run locally
**Easiest:** double-click `index.html` to open it in your browser.

**With a local server** (closest to the live site): double-click `start-local.bat`, or run:

```powershell
python -m http.server 5173
```

then open http://localhost:5173.

## Edit the content
All content lives in the lists at the top of `script.js`:
`PHOTOS`, `PROJECTS`, `TOOLKIT`, `EXPERIENCE`, `EDUCATION`, `CERTIFICATIONS`, `SOCIALS`, `QUOTES`, `TERMINAL`.

To use your own photos, put them in the `images/` folder and set each photo's `src` to e.g. `"images/sunset.jpg"`.

Colours and fonts are at the top of `styles.css`.
