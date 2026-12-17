# neha-portfolio

Personal UI/UX and product design portfolio of Neha Chandran T K, built with plain HTML, CSS and vanilla JavaScript (no frameworks, no build step).

## Project structure

```
/
├── index.html              Homepage
├── about.html              About page (placeholder for now)
├── case-studies/           One HTML page per case study (Jawhara and Aura are built; the rest are placeholders)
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
│   ├── case-study.css      Case study pages: sticky section list, content blocks
│   └── placeholder.css     Temporary styles for placeholder pages
├── js/
│   └── main.js             Site scripts: mobile menu, active list highlight, card hover button
└── assets/
    └── images/             Original PNGs plus WebP versions (full size and ~half size)
        ├── aura/           Images for the Aura case study
        ├── bigtapp/        Images for the BigTapp AI case study
        └── jawhara/        Images for the Jawhara case study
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

## Navigation

- Every page loads `js/main.js` and adds a `js` class to `<html>` with a one-line inline script.
- Below 768px the header links move into a menu opened by the hamburger button. Without JavaScript the links stay inline in the header.
- The header markup (logo, menu button, nav, overlay) is repeated in each HTML file; links use `../` on pages inside `case-studies/`.

## Adding a case study page

1. Copy the structure of `case-studies/jawhara.html`: the left column holds the Back to work link and the section list, the right column holds the sections.
2. Give each section `id`, `tabindex="-1"` and `data-section`, and each list link `href="#<id>"` and `data-section-link`, in the same order. `main.js` highlights the link for the section in view.
3. Link `css/case-study.css` after `layout.css` and remove the `placeholder.css` link.
4. Put the page's images in `assets/images/<name>/`.

## Images

Each image has a WebP version at full size and roughly half size, served with `<picture>` or `srcset`, and the original PNG as a fallback. Where the original PNG is smaller than its full-size WebP (flat diagrams and screenshots), the PNG is used at full size instead. To add a new image, export the PNG at 2x, then create the WebP versions with the same naming pattern (`name.webp`, `name-<width>.webp`).
