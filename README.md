# Ahkar Min Htut — Portfolio

A responsive Vue 3 portfolio for a senior backend developer. Includes CV-based experience, six project overviews, technical expertise, education, and contact links.

```sh
npm ci
npm run dev
```

Run `npm run build` for a production build in `dist/`, or `npm run preview` to preview that build.

Update professional content in `src/data/portfolio.js`, the introduction in `HeroSection.vue`, and education and biography in `AboutSection.vue`. The downloadable CV is `public/ahkar-min-htut-cv.pdf`.

The design uses solid colors with CSS animations, scroll reveals, filterable projects, native accessible project dialogs, and expandable experience. Animations respect the system’s reduced-motion preference and can also be paused in the footer. Contact uses email and telephone links without requiring a backend.
