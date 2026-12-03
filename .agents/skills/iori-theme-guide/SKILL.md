---
name: iori-theme-guide
description: Architecture, UI pattern, Elementor widget mapping, and conversion guide for the Iori WordPress-to-Next.js theme repository. Read this before adding pages, modifying widgets, or editing styles/animations.
---

# Iori WordPress-to-Next.js Theme Guide

This project is a **1:1 conversion of the Iori WordPress + Elementor theme** into **Next.js App Router (TypeScript)**. All original CSS, fonts, images, animations, and Elementor page structures are preserved.

## 1. Directory Map
- `public/assets/css/` — Bootstrap, Animate.css, Swiper, Slick, Magnific Popup, Uicons, and `style.css` (main theme stylesheet).
- `public/assets/js/` — jQuery (`vendors/jquery.min.js`), GSAP, TweenMax, WOW.js, Swiper, Slick, CounterUp, `ali-animation.js`, `main.js`.
- `public/assets/imgs/` — Local theme icons, logos (`template/logo.svg`, `template/appstore.png`, `template/google-play.png`, `template/payment-method.png`), and decorative assets.
- `src/app/layout.tsx` — Global head stylesheets, Bunny Fonts (`Chivo`, `Manrope`, `Shippori Mincho`), `jquery.min.js` + `jQuery.isFunction` shim, `Header`, `MobileMenu`, `Footer`, and `IoriScripts`.
- `src/app/elementor.css` — Container lock (`1140px`), Elementor flex grid, list resets (`ul.list-ticks`, `ul.list-blogs`), and inline `.form-newsletter` layout.
- `src/components/IoriScripts.tsx` — Client lifecycle handler that hides `#preloader-active`, re-runs `WOW`, `.text-anim` (word-wrapped GSAP stagger), `.img-reveal`, and Swiper sliders on route transitions.
- `src/components/elementor/ElementorRenderer.tsx` — Renders Elementor JSON (`section`, `column`, `widget`) with exact `background_color`, `background_image`, `background_position`, `background_size`, `border_radius`, `padding`, `margin`, and `_column_size`.
- `src/components/elementor/widgets/` — 1:1 React ports of Iori's Elementor PHP widgets:
  - `CoreWidgets.tsx`
  - `BannerWidgets.tsx`
  - `ContentWidgets.tsx`
  - `CardAndPricingWidgets.tsx`
  - `SliderAndMediaWidgets.tsx`
  - `InteractiveWidgets.tsx`
- `src/data/pages/*.json` — 25 Elementor page JSONs extracted from WordPress demo `theme_content.xml`.
- `src/data/posts.json` — 20 blog posts (UTF-8) for `/blog`, `/blog/[slug]`, and `iori-blog*` widgets.

## 2. How to Add or Modify Pages Without Breaking the Theme
1. **New Elementor-based page**: Add `<slug>.json` to `src/data/pages/` and create `src/app/<slug>/page.tsx` using `<ElementorRenderer data={pageData} />` with Next.js `Metadata` for SEO.
2. **New custom section**: Use existing Iori classes from `public/assets/css/style.css` (e.g., `.section`, `.container`, `.color-brand-1`, `.card-offer`, `.hover-up`, `.btn.btn-brand-1`, `.title-line`)—never invent new utility classes or Tailwind classes.
3. **Extending a widget**: Match the exact HTML structure and field names used in `src/data/pages/*.json`. Check multiple pages' JSONs before changing a widget's field mapping so other demos don't regress.

## 3. Known Gotchas & Fixes Already Applied
- **jQuery 4.x compatibility**: `waypoints.js` / `counterup.js` call `$.isFunction`; `src/app/layout.tsx` provides a `jQuery.isFunction` shim right after `jquery.min.js`.
- **`.text-anim` word wrapping**: `IoriScripts.tsx` wraps each word in `<span style="display:inline-block;white-space:nowrap">` before splitting characters into `<div>`s so headings never break mid-word.
- **Swiper auto-scroll & dots**: `.swiper-group-8` uses `slidesPerGroup: 1` (8 pagination dots) and `autoplay: { delay: 2500, disableOnInteraction: false }`.
- **SEO**: Update `BASE_URL` in `src/app/sitemap.ts` and `src/app/robots.ts` before deploying to production.
