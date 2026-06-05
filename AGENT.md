# Agent Notes

## Project Overview

This is a small static personal website for Dr. Fengkai Yang. There is no build
system, package manager, framework, or test runner in the current repository.
The site is authored directly in:

- `index.html` for the main profile page, overview copy, links, SEO metadata,
  and section order.
- `experience.html` for work experience, education, and research formation.
- `publications.html` for the full publication record.
- `code.html` for the fuller selected-code page.
- `hobbies.html` for the fuller hobbies and rowing summary page.
- `credentials.html` for the full credential list.
- `styles.css` for all layout, visual styling, and responsive behavior.
- `script.js` for the copyright year and the animated hero canvas.

The `assets/` directory currently exists but does not contain project assets.

## Local Workflow

- Open `index.html` directly in a browser to preview most changes.
- If a local server is useful, run one from the repository root, for example:

```sh
python3 -m http.server 8000
```

- Then visit `http://localhost:8000`.
- There are no automated checks configured. For UI changes, manually verify
  desktop and mobile widths, especially around `900px` and `640px`, where the
  responsive CSS changes layout.

## Editing Guidelines

- Keep the site dependency-free unless there is a clear reason to introduce a
  build step. Plain HTML, CSS, and vanilla JavaScript are the established style.
- Preserve semantic HTML and accessibility attributes such as section labels,
  heading relationships, descriptive link text, and `aria-hidden` on the canvas.
- Prefer editing existing sections and classes over adding broad new
  abstractions.
- Keep the homepage concise. Use it for profile-level highlights, then link to
  `experience.html`, `publications.html`, `code.html`, `hobbies.html`, and
  `credentials.html` for deeper detail.
- Keep homepage `Focus` and `Experience` visually distinct: `Focus` describes
  core themes, while `Experience` is a timeline snapshot that links to
  `experience.html`.
- When updating the shared header, keep navigation links coherent across all
  HTML pages.
- Use the existing design language: warm paper background, dark ink text, sage,
  clay, and steel accents, thin borders, compact rectangular controls, and
  editorial spacing.
- Keep cards and panels visually restrained. Existing card corners are square or
  nearly square; avoid adding highly rounded, decorative, or marketing-like UI.
- Maintain responsive layouts with CSS grid/flex and explicit media queries.
  Text should not overflow buttons, cards, navigation, or statistic blocks.
- The hero canvas should remain decorative and non-essential. Do not place
  critical content inside the canvas.
- Honor `prefers-reduced-motion` for animation changes.

## Content Guidelines

- Much of the copy describes public career, publication, GitHub, Concept2, and
  Spotify information. Treat factual updates as source-sensitive.
- Re-check time-sensitive facts before changing numbers such as citation counts,
  repository counts, rowing totals, dates, and current employment references.
- The publication citation note currently says DOI-based OpenAlex values were
  checked in June 2026. Update that note whenever citation data is refreshed.
- The work section intentionally keeps current role details broad until a precise
  title or scope is confirmed.
- The experience page intentionally separates work experience from education,
  while keeping exact role, degree, and institution details editable until
  confirmed.
- External profile links currently point to:
  - `https://github.com/fyangcodes`
  - `https://www.linkedin.com/in/dr-fengkai-yang-9016aa125/`

## JavaScript Notes

- `script.js` safely exits if `#year` or `#materialMap` is absent.
- The canvas animation recalculates points on resize and caps device pixel ratio
  at `2` for performance.
- If changing the animation, keep it lightweight because it runs on the landing
  page immediately.
- Preserve the reduced-motion branch so users who request reduced motion see a
  static frame instead of a continuous animation.

## CSS Notes

- CSS custom properties live in `:root`; reuse them before adding new colors.
- Main breakpoints are `900px` and `640px`.
- Section widths generally max out at `1160px`, with the split layout using
  `1280px`.
- Detail pages use `.page-hero`; homepage highlight grids can use
  `.compact-grid`.
- Do not use negative letter spacing; the existing typography keeps
  `letter-spacing: 0` on headings.

## Delivery Checklist

Before considering a change complete:

- Preview `index.html` in a browser.
- Preview `experience.html`, `publications.html`, `code.html`, `hobbies.html`,
  and `credentials.html` when navigation, shared CSS, or detail-page content
  changes.
- Check the header navigation, hero, publication list, repo cards, hobby cards,
  contact actions, and footer.
- Check a narrow mobile viewport for wrapped navigation and full-width buttons.
- Confirm external links still include `target="_blank"` and `rel="noreferrer"`
  when they open in a new tab.
- If factual copy changed, mention what source/date was used to verify it.
