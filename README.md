# Game Designology

Kory Rice's game design portfolio, live at **https://gamedesignology.com**.

## Tech stack

- **[Astro 2](https://astro.build)**: builds `.astro` components and `.md` posts into a fully static site
- **@astrojs/image**: resizes post images and converts them to WebP/AVIF at build time
- **Custom CSS**: all styling lives in `src/styles/global.css` (no Tailwind)
- **Netlify**: hosts the site and redeploys automatically on every push to `main`

## Running it locally

```sh
npm install
npm run dev       # dev server at http://localhost:3000
npm run build     # static build into dist/
npm run preview   # serve the built dist/ folder
```

---

## Project structure

```
public/
├── favicon.ico, icon-192.png, apple-touch-icon.png   ← site icons
└── images/                                           ← headshot, logo, post covers
src/
├── pages/                   ← every file here becomes a URL
│   ├── index.astro                  → /  (latest 3 Game Design + Tutorials posts)
│   ├── 404.astro                    → shown for any unknown URL
│   ├── gamedesign/
│   │   ├── [...page].astro          → /gamedesign/  (list of all posts)
│   │   └── post-1.md                → /gamedesign/post-1
│   ├── tutorials/
│   │   ├── [...page].astro          → /tutorials/
│   │   └── post-1.md                → /tutorials/post-1
│   ├── aboutme/
│   │   ├── [...page].astro          → /aboutme/  (headshot banner + project cards)
│   │   └── post-1.md … post-4.md    → /aboutme/post-1 …
│   └── category/
│       └── [category].astro         → /category/game-balance, etc.
├── components/              ← Nav, MainFoot, PostCard, PostHeader, SideBar, Link…
├── layouts/                 ← MainLayout (nav + footer), MainHead (<head>), TutorialPostLayout
├── data/                    ← nav and sidebar link lists
├── js/                      ← utils (slugify, formatDate, formatBlogPosts), nav.js
└── styles/global.css        ← design tokens and all component styles
```

**How a post renders:** each `.md` file sets `layout: "../../layouts/TutorialPostLayout.astro"` in its frontmatter. That layout shows the `PostHeader` (title, date, header image), then the post body, all wrapped in `MainLayout` (nav and footer).

**How lists work:** each section's `[...page].astro` collects its `.md` files with `Astro.glob()`, passes them through `formatBlogPosts()` and renders a `PostCard` for each one. Every post appears on a single page (there's no pagination), and the cards wrap onto new rows.

---

## Adding a post

Create a new `.md` file in `src/pages/gamedesign/`, `src/pages/tutorials/` or `src/pages/aboutme/`:

```markdown
---
layout: "../../layouts/TutorialPostLayout.astro"
title: "Your Post Title"
date: 2026-01-15
author: Kory Rice
image: { src: "/images/your-image.png", alt: "Describe the image" }
# Optional: a different, wider image for the header on the post page
banner: { src: "/images/your-banner.webp", alt: "Describe the image" }
description: "One or two sentences for search engines and link previews"
draft: false
category: Game Balance
# About Me posts only: position on the page (1 = first)
order: 1
---

## Heading

### Subheading

Body text, - bullet lists, [links](https://example.com) and so on.
```

- Put images in `public/images/`. `image` is the **card thumbnail**, cropped to 400×250 (8:5). `banner` is the **large header** at the top of the post page, cropped to a wide strip. If a post has no `banner`, the header uses `image`. Keep the important part of each image near the middle.
- `image` and `banner` can each add `position` (`left`, `right`, `top`, `bottom`, or combinations like `right top`) to choose which part is kept when the image is cropped (to the card or header shape). The default is the center.
- The post title is the page's only `<h1>`, so start body headings at `##`.
- Links to other sites open in a new tab automatically; links within the site open normally. That's handled by `src/plugins/rehype-external-links.mjs`, so plain Markdown links are all you need.
- To hide a post without deleting it, set `draft: true` **and** change `filterOutDrafts` to `true` in that section's `[...page].astro`. It's currently `false`, so drafts still show.

### Sort order

- **Home, Game Design, Tutorials and category pages:** newest `date` first.
- **About Me:** by the `order` field, lowest first. Posts without `order` go to the end. To move a card, change the numbers.

To delete a post, delete its `.md` file. It disappears from every list and category page.

---

## Categories and sidebars

- A post's `category` shows as a badge on its card, linking to that category's page. It isn't shown on the article page itself.
- `src/pages/category/[category].astro` creates a page for every category used by a **Game Design** or **Tutorials** post. About Me categories (MMORPG, ARPG) have no category page, so their badges are plain labels: the About Me page passes `linkCategory={false}` to `PostCard`.
- The sidebars are just link lists. Add or remove entries in `src/data/sideNavData.js` (Game Design) and `src/data/sideNavTutData.js` (Tutorials):

  ```js
  { name: "Level Design", path: "/category/level-design" },
  ```

  The path is the category name lowercased, with spaces replaced by dashes.

## Navigation

Top-menu links live in `src/data/navData.js`:

```js
{ name: "Game Design", path: "/gamedesign/" },
```

To add a new section (for example `/reviews/`), copy `src/pages/tutorials/` to `src/pages/reviews/`, edit the banner text in its `[...page].astro`, and add a link to `navData.js`.

---

## Changing the look

All of the styling lives in `src/styles/global.css`.

### Colors

The brand orange is set in one place near the top of the file. It was sampled from the logo (#FD6D04):

```css
--_brand: 25.3 98.4% 50.4%;   /* hue saturation lightness */
```

Everything orange uses it through `hsl(var(--accent))`: banners, badges, card titles, link hover, the current page in the menu, text selection and focus rings. Background and text colors are `--bkg` and `--txt`, with light and dark versions that follow the visitor's system setting.

### Fonts

The font (Atkinson Hyperlegible) is loaded from Google Fonts in `src/layouts/MainHead.astro`. To change it, replace the font link there and update `font-family` on `body` in `global.css`.

### Spacing and type scale

The `--space-2xs` … `--space-3xl` and `--fs-*` variables scale with screen width. Changing them updates spacing and text sizes across the whole site.

### Main style blocks

| Class | What it styles |
|---|---|
| `.navbar`, `.logomark`, `.site-logo` | top menu and logo |
| `.category-banner` | orange section banners |
| `.about-banner`, `.about-headshot`, `.about-social` | About Me banner, headshot and social icons (LinkedIn, X) |
| `.post-container`, `.card`, `.card-title`, `.category-badge` | post card grid |
| `.sidenavbar` | sidebars on Game Design and Tutorials |
| `.post-content` | the body of a post |

---

## Logo and icons

- **Source logo:** `public/images/GameDesignologyLogo.png`.
- **Nav logo:** `public/images/logo-nav.png`, a 136×136 copy shown at 68px (48px on phones). It's referenced in `src/components/Nav.astro`.
- **Favicons:** `public/favicon.ico` (16/32/48px), `public/icon-192.png` and `public/apple-touch-icon.png` (180px, with the corners filled in orange for iOS). They're linked from `src/layouts/MainHead.astro`.

If the logo changes, regenerate all of these from the new source image at the same sizes and keep the filenames.

## About Me banner

The headshot, name, tagline and LinkedIn and X links are in `src/pages/aboutme/[...page].astro`. The headshot file is `public/images/headshot.jpg` (600×800, shown as a 160px rounded square).

---

## Deployment

Netlify builds the site from `main` using `netlify.toml`:

- build command `npm run build`, publish directory `dist`, Node 22
- long-term caching for Astro's hashed files in `/_astro/`

Push to `main` and Netlify rebuilds and redeploys within a minute or two. The domain `gamedesignology.com` uses Netlify DNS, and HTTPS is managed by Netlify.

## Known quirks

- **Image cache is off:** `@astrojs/image` crashes builds on Windows when its cache is on, so `astro.config.mjs` sets `cacheDir: false`. Builds re-optimize every image, which takes a few seconds.
- **CSS warning on build:** `Unexpected "(" … .link (svg)` comes from the original template's CSS and doesn't affect the site.
- **Old dependencies:** the project is on Astro 2, and `@astrojs/image` is deprecated (newer Astro versions build image support in). Upgrading is a separate project.
