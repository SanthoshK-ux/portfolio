# Santhosh K – Portfolio
 
Static, framework-free portfolio with **role-based views**. One site, five resumes: AI & ML Engineer, Data Scientist, Data & Business Analyst, Full Stack Developer and Web Developer. The hero, about text, skills, skill sphere, project order, project bullets and resume download all follow the selected role.
 
Share a role-specific link, for example `https://your-site/?role=fs` (`ai`, `ds`, `da`, `fs`, `wd`).
 
## Structure
 
```
portfolio/
├── index.html              Main page: markup, SEO, Open Graph, JSON-LD
├── resume.html             Print-ready resume, follows ?role=
├── css/
│   ├── style.css           Design system, components, 3D, animations
│   └── responsive.css      Breakpoints (700px, 600px)
├── js/                     Plain scripts, loaded in this order
│   ├── data.js             ALL content: roles, skills, projects, certificates data
│   ├── main.js             Shared state, 3D tilt, reveal, scroll spy, theme, progress bar
│   ├── stats-counter.js    Animated numbers
│   ├── skill-sphere.js     Draggable 3D skill sphere
│   ├── certificates.js     Searchable, filterable certificate grid
│   ├── project-modal.js    Project detail window
│   ├── ml-pipeline.js      Interactive ML pipeline step inspector
│   ├── panels.js           Every nav section opens as a 3D slide panel
│   ├── command-palette.js  Ctrl or Cmd + K (also switches role)
│   ├── contact-form.js     Form (opens email app), copy email, local time
│   ├── effects.js          Typewriter, cursor glow, magnetic buttons, preloader
│   └── roles.js            Role switcher and renderers. Loaded last.
├── assets/
│   ├── photo.jpg
│   ├── favicon.svg
│   ├── Santhosh_K_Resume.pdf
│   └── resumes/            One PDF per role
└── README.md
```
 
## Run locally
 
Open `index.html`, or `python3 -m http.server 8000`.
 
## Deploy
 
GitHub Pages: Settings, Pages, branch `main`, folder `/ (root)`. Vercel or Netlify: import the repo, no build step.
 
## Customise
 
- **Text, skills, projects, roles:** edit `js/data.js`. Each project has `bul` (bullets per role), `stack` (per role), `repo` (GitHub repo name) and `th` (modal colours).
- **Weather Dash Pro:** set `repo` in `js/data.js` to its repository name. It is empty, so the link opens your profile.
- **Certificates:** add rows to the `C` array in `js/certificates.js`.
- **Resumes:** replace the PDFs in `assets/resumes/`. Keep the file names or update `resume` in `js/data.js`.
 
