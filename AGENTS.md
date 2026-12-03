<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

---

# Iori WordPress-to-Next.js Theme Rules & Architecture

## Project Identity
This repository is a **1:1 WordPress + Elementor to Next.js App Router conversion** of the **Iori Multipurpose Startup & SaaS Theme** (`iori-package-v_1.0.7`).

## CRITICAL: Strict Design Lock (Do NOT Redesign)
Any AI agent working in this repository MUST follow these rules:
1. **Do NOT invent your own UI, colors, fonts, spacing, or layout.** Every component, page, and section must strictly match the original Iori theme.
2. **Do NOT install or use Tailwind CSS.** This project uses Iori's original **Bootstrap 5 + `public/assets/css/style.css` + `src/app/elementor.css`**. Adding Tailwind will cause CSS reset conflicts.
3. **Color Palette Lock:**
   - Primary Brand Green: `#024430` (`.color-brand-1`)
   - Secondary / Accent: `#CDE2E7` (light teal section/card backgrounds), `#3D565F` / `#4E6770` (body/muted text), `#E0E6F7` (borders/dividers)
   - Never substitute arbitrary colors on headings, buttons, or cards.
4. **Typography Lock:**
   - Fonts loaded in `src/app/layout.tsx`: `Chivo` (700), `Manrope` (400, 500, 700, 800), `Shippori Mincho` (700, 800).
   - Never replace these with Geist, Inter, Roboto, or system fonts.
5. **Layout & Container Width:**
   - `.container` and `.elementor-section-boxed > .elementor-container` are locked to `max-width: 1140px`.
   - Full-bleed rounded sections (like `.box-radius-bottom`) span `100%` width while their inner `.container` stays `1140px`.

## Architecture Overview
- **Assets (`public/assets/`)**: Original Iori `css/`, `fonts/`, `imgs/`, `js/`, and `scss/` copied directly from the WordPress theme.
- **Root Layout (`src/app/layout.tsx`)**: Loads Bunny Fonts, all Iori stylesheets in exact WP `enqueue.php` order, `jquery.min.js` + `jQuery.isFunction` shim (`strategy="beforeInteractive"`), `<Preloader />`, `<Header />`, `<MobileMenu />`, `<Footer />`, and `<IoriScripts />`.
- **Animations & JS (`src/components/IoriScripts.tsx` & `public/assets/js/`)**:
  - Uses `WOW.js` (`wow animate__animated animate__fadeInUp`), GSAP/TweenMax (`.text-anim` word-wrapped character stagger, `.img-reveal` clip-path reveal), Swiper (`.swiper-group-8`, `.swiper-group-3`, `.swiper-group-7-center`, `.swiper-group-1`), Magnific Popup, CounterUp, and `main.js`.
  - `IoriScripts.tsx` re-initializes WOW, Swiper, `.text-anim`, and `.img-reveal` on Next.js route transitions (`usePathname()`).
- **Elementor Page Renderer (`src/components/elementor/`)**:
  - Page data JSONs live in `src/data/pages/<slug>.json` (extracted from WordPress `_elementor_data`).
  - `ElementorRenderer.tsx` renders Elementor `section` / `column` / `widget` trees, applying `background_color`, `background_image`, `background_position`, `background_repeat`, `background_size`, `border_radius`, `padding`, `margin`, and `_column_size`.
  - Modular widget renderers live in `src/components/elementor/widgets/`:
    - `CoreWidgets.tsx` (`heading`, `text-editor`, `image`, `button`, `html`, `shortcode`, etc.)
    - `BannerWidgets.tsx` (`iori-banner` through `iori-banner-fourteen`, `iori-service-banner`)
    - `ContentWidgets.tsx` (`iori-top-content`, `iori-content`, `iori-content-two`, `iori-content-box*`, `iori-animated-image`, `iori-button*`)
    - `CardAndPricingWidgets.tsx` (`iori-card*`, `iori-price`, `iori-price-two`, `iori-counter*`)
    - `SliderAndMediaWidgets.tsx` (`iori-brand*`, `iori-gallery*`, `iori-slider*`, `iori-testimonial*`)
    - `InteractiveWidgets.tsx` (`iori-tabs`, `tabs-two`, `accordion*`, `iori-blog*`, `iori-newsletter*`, `iori-team`, `iori-job-listing`, etc.)
- **Blog & SEO**:
  - `src/data/posts.json` (20 WordPress posts), `src/app/blog/page.tsx`, `src/app/blog/[slug]/page.tsx` (SSG), `src/app/sitemap.ts`, `src/app/robots.ts`.

## Mandatory Coding Rules for Agents
1. **Never pass `""` to `<img src>`** — always guard with `if (!src) return null;` (see `getImgUrl()` in `src/components/elementor/utils.tsx`).
2. **Never nest `<p>` inside `<p dangerouslySetInnerHTML=...>`** — Elementor WYSIWYG fields contain `<p>` tags; always use `<div>` for `dangerouslySetInnerHTML` containers to avoid React hydration mismatches.
3. **Never place `<Script strategy="beforeInteractive">` inside `'use client'` components** — keep `beforeInteractive` scripts in `src/app/layout.tsx` only.
4. **Always run `npm run build` after changes** to verify all 58 static/SSG routes compile cleanly.
