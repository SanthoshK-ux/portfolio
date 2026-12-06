# Santhosh K – Portfolio
 
Static, framework-free portfolio with a Three.js 3D background, per-section slide panels, project detail windows, a skill sphere, a command palette and a print-ready resume.
 
## Structure
 
```
portfolio/
├── index.html              Main page: markup, SEO, Open Graph, JSON-LD
├── resume.html             Print-optimised resume (Print or save as PDF)
├── css/
│   ├── style.css           Design system, components, 3D, animations
│   └── responsive.css      Breakpoints (700px, 600px)
├── js/                     Plain scripts, loaded in this order
│   ├── main.js             Shared state, 3D tilt, reveal, scroll spy, theme, progress bar
│   ├── canvas-hero.js      Three.js scene (steel and gold objects, pearls, lighting)
│   ├── stats-counter.js    Viewport-triggered animated numbers
│   ├── skill-sphere.js     Draggable 3D skill sphere
│   ├── certificates.js     Searchable, filterable certificate grid (edit the C array)
│   ├── project-modal.js    Project detail window, filters
│   ├── ml-pipeline.js      Interactive ML pipeline step inspector
│   ├── panels.js           Every nav section opens as a 3D slide panel
│   ├── command-palette.js  Ctrl or Cmd + K
│   ├── contact-form.js     Form (opens email app), copy email, local time
│   └── effects.js          Typewriter, cursor glow, magnetic buttons, preloader
├── assets/
│   ├── photo.jpg
│   ├── Santhosh_K_Resume.pdf
│   └── favicon.svg
└── README.md
```
 
## Run locally
 
Open `index.html` in a browser, or serve the folder:
 
```
python3 -m http.server 8000
```
 
## Deploy
 
**GitHub Pages:** push the folder to a repository, then Settings → Pages → deploy from the `main` branch, root folder.
 
**Vercel / Netlify:** import the repository. No build step, output directory is the repo root.
 
## Customise
 
- **Certificates:** add `["Name","Provider","Type"]` rows to the `C` array in `js/certificates.js`. The count and filters update automatically.
- **Project links:** each project card in `index.html` links to its GitHub repository. Edit the `href` of the "View on GitHub" link. The Weather Application currently points to the profile, so set its repository URL.
- **Project themes and features:** the `P` array in `js/project-modal.js` holds each project's colours and feature chips, in the same order as the cards.
- **Resume:** replace `assets/Santhosh_K_Resume.pdf` and edit `resume.html`.
- **Colours:** change the CSS variables at the top of `css/style.css` (`--a` blue, `--b` gold accent).
- **3D scene:** `js/canvas-hero.js`. Colours restore through `window.setScene(a, b)`.
 
## Features
 
3D lit background, slide panels with a different entrance per section, 3D project windows, skill sphere, services, project filters, certificates search, command palette, typewriter role, cursor glow, magnetic buttons, preloader, light and dark theme, reduced-motion support, back to top, SEO and JSON-LD.
 
