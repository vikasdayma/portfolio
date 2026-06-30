# Vikas — Frontend Portfolio

A dark-themed, animated developer portfolio built with React + Vite.

## Stack
- React 18
- Vite
- Plain CSS (design tokens via CSS variables, no Tailwind/GSAP dependency)
- Native browser APIs for animation: `IntersectionObserver` (scroll reveals), `requestAnimationFrame` (cursor + preloader)

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    Preloader.jsx     # loading screen with progress animation
    Cursor.jsx         # custom dot + lagging ring cursor
    Nav.jsx             # fixed nav bar with scroll-aware background
    Hero.jsx            # hero section with line-reveal headline + parallax grid
    Terminal.jsx        # typing-effect terminal inside the hero
    Marquee.jsx          # scrolling tech stack strip
    Stack.jsx             # capabilities grid
    Work.jsx               # selected projects
    Skills.jsx              # animated skill proficiency bars
    SkillRow.jsx             # single skill bar (used by Skills.jsx)
    Timeline.jsx              # experience timeline (used by About.jsx)
    About.jsx                  # bio + stats + skills + timeline + resume CTA
    Contact.jsx                 # contact / CTA section
    Footer.jsx                   # footer
    Reveal.jsx                    # reusable scroll-reveal wrapper
    Magnetic.jsx                   # reusable magnetic-hover button wrapper
  hooks/
    useReveal.js                    # IntersectionObserver hook powering Reveal.jsx
  App.jsx                            # wires all sections together
  main.jsx                            # React entry point
  index.css                            # design tokens + all component styles
```

## Things to customize before deploying

- **Contact info**: email, GitHub, LinkedIn, Twitter links in `Contact.jsx` and `Nav.jsx`/`Hero.jsx`.
- **Projects**: real case studies in `Work.jsx` (currently placeholder content).
- **Resume link**: the "Download résumé" button in `About.jsx` points to `#` — wire it to an actual PDF.
- **Experience timeline**: dates and roles in `Timeline.jsx` are placeholders.
- **Skill percentages**: in `Skills.jsx`, adjust to honest numbers.
- **Fonts**: loaded via Google Fonts in `index.html` (Fraunces, Inter, JetBrains Mono).

## Deploying

This is a static Vite app — deploy the `dist/` folder (after `npm run build`) to Vercel, Netlify, GitHub Pages, or any static host.
