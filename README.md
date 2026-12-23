# neha-portfolio

Personal UI/UX and product design portfolio of Neha Chandran T K, built with plain HTML, CSS and vanilla JavaScript (no frameworks, no build step).

## Project structure

```
/
├── index.html              Homepage
├── about.html              About page
├── favicon.ico             Browser tab icon (kept in the root, where browsers look for it)
├── case-studies/           One HTML page per case study (all five are built)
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
│   ├── about.css           About page sections: intro, experience, what I do, tools
│   └── case-study.css      Case study pages: sticky section list, content blocks
├── js/
│   └── main.js             Site scripts: mobile menu, active list highlight, card hover button, screen sliders
└── assets/
    ├── icons/              Favicon PNGs, Apple touch icon, Android icons and web manifest
    └── images/             Original PNGs plus WebP versions (full size and ~half size); og-image.png is the social sharing image
        ├── about/          Photo and tool icons for the About page
        ├── aura/           Images for the Aura case study
        ├── bigtapp/        Images for the BigTapp AI case study
        ├── gab-a-doc/      Images for the Gab a Doc case study
        ├── headache-triage/ Images for the Headache Triage case study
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
3. Link `css/case-study.css` after `layout.css`, in place of any page-specific stylesheet.
4. Put the page's images in `assets/images/<name>/`.

## Screen sliders

`case-studies/gab-a-doc.html` shows each role's screens in a slider. Each slider is one `[data-slider]` block with its own list of slides, so screens can't move between sliders. To add or reorder screens, edit the `<li data-slider-slide>` items in that block and update the total in its counter (`01 / 03`). The slider starts on the first screen; the buttons, arrow keys and touch swipes move one screen at a time. Without JavaScript all screens show stacked.

## Images

Each image has a WebP version at full size and roughly half size, served with `<picture>` or `srcset`, and the original PNG as a fallback. Where the original PNG is smaller than its full-size WebP (flat diagrams and screenshots), the PNG is used at full size instead. To add a new image, export the PNG at 2x, then create the WebP versions with the same naming pattern (`name.webp`, `name-<width>.webp`).
