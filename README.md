# neha-portfolio

Personal UI/UX and product design portfolio of Neha Chandran T K, built with plain HTML, CSS and vanilla JavaScript (no frameworks, no build step).

## Project structure

```
/
├── index.html              Homepage
├── about.html              About page (placeholder for now)
├── case-studies/           One HTML page per case study (placeholders for now)
│   ├── aura.html
│   ├── bigtapp-ai.html
│   ├── headache-triage.html
│   ├── gab-a-doc.html
│   └── jawhara.html
├── css/
│   ├── tokens.css          Design tokens: colours, type scale, spacing, radii, breakpoint overrides
│   ├── base.css            Reset, element defaults, focus styles, shared text styles
│   ├── layout.css          Container, site header and site footer (shared by every page)
│   ├── home.css            Homepage sections: hero, selected works, about
│   └── placeholder.css     Temporary styles for placeholder pages
├── js/
│   └── main.js             Homepage enhancements (works list highlight, card hover button)
└── assets/
    └── images/             Original PNGs plus WebP versions (full size and ~half size)
```

## Breakpoints

| Name    | Width          |
|---------|----------------|
| Desktop | 1440px and up (content capped at 1280px and centred) |
| Laptop  | 1024px–1439px  |
| Tablet  | 768px–1023px   |
| Mobile  | below 768px    |

Media queries use `rem` values (for example `63.9375rem` = 1023px).

## Run locally

Open `index.html` in a browser, or serve the folder with any static server, for example:

```
npx serve .
```

## Adding a case study page

1. Replace the `<main>` element in `case-studies/<name>.html` with the page content.
2. Add a page stylesheet (for example `css/case-study.css`) and link it after `layout.css`.
3. Remove the `placeholder.css` link from that page once it is no longer needed.

## Images

Each image has a WebP version at full size and roughly half size, served with `<picture>` and `srcset`, and the original PNG as a fallback. To add a new image, export the PNG at 2x, then create the WebP versions with the same naming pattern (`name.webp`, `name-<width>.webp`).
