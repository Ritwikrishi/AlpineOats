# Alpine Oats

A single-page marketing landing site for **Alpine Oats** — a high-protein, slow-release oats product (24g protein, zero added sugar, ready in 3 minutes).

Built with React 19, TypeScript, Tailwind CSS 4, and Vite, and compiled down to a single self-contained HTML file for easy hosting.

## Tech stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite 7](https://vite.dev/) for dev/build tooling
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Framer Motion](https://motion.dev/) for scroll/reveal animations
- [vite-plugin-singlefile](https://github.com/richardtallent/vite-plugin-singlefile) to bundle the build into one `index.html`

## Getting started

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173` by default.

## Scripts

| Command           | Description                                    |
| ------------------ | ----------------------------------------------- |
| `npm run dev`     | Start the Vite dev server with hot reload       |
| `npm run build`   | Type-check and build a production bundle        |
| `npm run preview` | Preview the production build locally            |

## Project structure

```
src/
├── App.tsx              # Page composition/order of sections
├── main.tsx              # React entry point
├── index.css              # Tailwind entry + global styles
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── SocialProof.tsx
│   ├── Features.tsx
│   ├── Showcase.tsx
│   ├── Benefits.tsx
│   ├── Testimonials.tsx
│   ├── Pricing.tsx
│   ├── Faq.tsx
│   ├── Cta.tsx
│   ├── Footer.tsx
│   └── Reveal.tsx        # Scroll-triggered reveal animation wrapper
└── utils/
    └── cn.ts              # classnames/tailwind-merge helper
public/
└── images/                # Product photography
```

## License

Private project — all rights reserved.
