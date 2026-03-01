---
description: how to develop, run, and extend the Vermos dev tools directory project
---

# Vermos — Project Workflow

## Project Overview
Vermos is a Next.js 15 + Tailwind CSS developer tools directory.
- **Framework**: Next.js 15 (App Router, TypeScript)
- **Styling**: Tailwind CSS + custom CSS (globals.css)
- **Data**: `src/data/tools.json` (local JSON, no database yet)
- **Liquid Glass UI**: CSS + SVG filter replicating Apple's LiquidGlassKit Metal shader
- **Email template**: Based on leemunroe/responsive-html-email-template

---

## 1. Start Local Dev Server

// turbo
Run the development server:
```
npm run dev
```
App will be live at: http://localhost:3000

---

## 2. Build for Production

// turbo
Build the production bundle:
```
npm run build
```

// turbo
Preview the production build locally:
```
npm start
```

---

## 3. Add a New Tool

1. Open `src/data/tools.json`
2. Add a new entry at the end of the JSON array:

```json
{
  "slug": "your-tool-slug",
  "name": "Tool Name",
  "description": "Short description of what the tool does.",
  "category": "AI | CSS | React | Icons | API | Animation | Database | DevOps | Design | Editor | Productivity",
  "tags": ["tag1", "tag2", "tag3"],
  "logo": "https://url-to-logo.png",
  "website": "https://tool-website.com"
}
```

3. The tool will automatically appear on the homepage and be accessible at `/tool/your-tool-slug`

---

## 4. Add a New Category

1. Add tools with the new category name in `src/data/tools.json`
2. The category filter on the homepage auto-generates from the data — no extra code needed
3. Optionally add the category to the Footer links in `src/components/Footer.tsx`

---

## 5. Update the Liquid Glass Effect

The liquid glass visual lives in two places:
- **CSS classes** in `src/app/globals.css` — `.liquid-glass`, `.btn-liquid`, `.btn-liquid-ghost`
- **SVG filter** in `src/app/layout.tsx` — the `<svg>` with `id="lg-filter"`

Key parameters to tune (mapped from LiquidGlassKit Metal shader):
| CSS / SVG param | Metal shader equivalent |
|---|---|
| `feTurbulence baseFrequency` | `shapeMergeSmoothness` |
| `feDisplacementMap scale` | `refractiveIndex × dispersionStrength` |
| `feColorMatrix values` | Chromatic dispersion (R:-0.02, B:+0.02) |
| `backdrop-filter blur(20px)` | `backgroundTextureBlurRadius: 0.3` |
| `inset 0 1.5px 0 rgba(255,255,255,0.28)` | `glareIntensity: 0.1` |
| `linear-gradient(-45deg, ...)` | `glareDirectionOffset: -π/4` |
| `0 0 0 1px rgba(167,139,250,0.35)` | Fresnel edge rim |

---

## 6. Modify Page Layouts

| Page | File |
|------|------|
| Homepage | `src/app/page.tsx` |
| Tool detail | `src/app/tool/[slug]/page.tsx` |
| Category page | `src/app/category/[slug]/page.tsx` |
| About page | `src/app/about/page.tsx` |
| Contact page | `src/app/contact/page.tsx` |

---

## 7. Update Global Styles

Edit `src/app/globals.css` for:
- CSS design tokens (colors, spacing) → `:root` block at top
- Liquid glass tweaks → `.liquid-glass`, `.btn-liquid` sections
- Card styles → `.tool-card`
- Grid layout → `.tools-grid`

---

## 8. Deploy to Vercel

// turbo
Install Vercel CLI (one-time):
```
npm install -g vercel
```

Deploy:
```
vercel
```

Or push to GitHub and import the repo at https://vercel.com/new for automatic deployments on every push.

---

## 9. Run Linter

// turbo
```
npm run lint
```

---

## 10. Project File Structure

```
e:\vermos\
├── src/
│   ├── app/
│   │   ├── globals.css          ← Design system + liquid glass CSS
│   │   ├── layout.tsx           ← Root layout + SVG lg-filter
│   │   ├── page.tsx             ← Homepage (search + filter + grid)
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── tool/[slug]/page.tsx ← Dynamic tool detail page
│   │   └── category/[slug]/page.tsx
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── ToolCard.tsx
│   └── data/
│       └── tools.json           ← All tool data lives here
├── public/                      ← Static assets
├── .agents/workflows/           ← This workflow file
└── package.json
```
