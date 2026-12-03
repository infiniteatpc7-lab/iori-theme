---
trigger: always_on
description: Strict design-lock and WordPress-to-Next.js preservation rules for the Iori theme
---

# Iori Theme Strict Design Lock

This repository is a **1:1 WordPress + Elementor to Next.js App Router conversion** of the **Iori Multipurpose Startup & SaaS Theme**.

## Non-Negotiable Rules
1. **Zero Custom Redesign**: Never invent new UI patterns, colors, fonts, or layouts. Always match the original Iori WordPress / Next.js theme (`public/assets/css/style.css` + `src/app/elementor.css`).
2. **No Tailwind CSS**: Do NOT add Tailwind CSS or shadcn/ui. The styling system is Bootstrap 5 + Iori's `style.css` + `src/app/elementor.css`.
3. **Preserve Exact Brand Tokens**:
   - Headings: `.color-brand-1` (`#024430`)
   - Fonts: `Manrope`, `Chivo`, `Shippori Mincho` (loaded in `src/app/layout.tsx`)
   - Boxed container width: `1140px`
4. **Preserve Exact Animations**:
   - Keep `wow animate__animated ...`, `.text-anim`, `.img-reveal`, and `.swiper-group-*` classes intact.
   - Any route-change re-initialization must go through `src/components/IoriScripts.tsx`.
5. **Safe React / Next.js Patterns**:
   - Never pass `""` to `<img src>` (use `getImgUrl()` and skip rendering if empty).
   - Never use `<p dangerouslySetInnerHTML={...}>` for Elementor HTML/WYSIWYG strings; use `<div>`.
   - Keep `<Script strategy="beforeInteractive">` in `src/app/layout.tsx` (Server Component), never in `'use client'` files.
