# VizualGraphics — Creative Digital Agency Template

A modern **Next.js 16** website template for photo editing, e-commerce retouching, video production, and 3D/CGI service businesses.

**Live Demo:** [vizualgraphics.vercel.app](https://vizualgraphics.vercel.app/)

---

## ThemeForest Status

| Requirement | Status |
|---|---|
| Installation Guide (HTML) | ✅ `documentation/index.html` |
| Demo Screenshots guide | ✅ `documentation/screenshots/README.md` |
| Favicon & OG Image | ✅ `public/favicon.svg` + `public/images/og-image.jpg` |
| Changelog | ✅ `CHANGELOG.md` |
| Support Email & Response Time | ✅ In docs + `SITE_CONFIG.supportEmail` |
| Local bundled assets | ✅ `public/images/` (replace with your own) |
| Placeholder contact info | ✅ `src/lib/constants.ts` → `SITE_CONFIG` |
| ZIP packaging guide | ✅ `documentation/PACKAGING.md` |
| Unused packages removed | ✅ `gray-matter`, `next-mdx-remote` |
| ESLint clean | ✅ 0 errors (warnings only) |
| Custom 404 page | ✅ `src/app/not-found.tsx` |

### Still needed before submission (manual)

- **Actual screenshot PNG files** — capture from `npm run dev` (see `documentation/screenshots/README.md`)
- **Replace demo images** in `public/images/` with your high-quality portfolio assets
- **Add a real hero video** at `public/images/hero/hero-video.mp4` (currently placeholder)
- **Set your support email** in `SITE_CONFIG.supportEmail` and `documentation/index.html`
- **Browser & Lighthouse testing** on Chrome, Firefox, Safari, mobile

---

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 (App Router) | Framework & routing |
| React 19 | UI |
| TypeScript | Type safety |
| Tailwind CSS 4 | Styling |
| Framer Motion | Animations |
| EmailJS | Contact & newsletter forms |

---

## Quick Start

```bash
npm install
cp .env.example .env.local   # add EmailJS keys
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
```

---

## Configuration

| What to change | File |
|---|---|
| Site name, email, phone, address | `src/lib/constants.ts` → `SITE_CONFIG` |
| Image & video paths | `src/lib/assets.ts` + `public/images/` |
| EmailJS keys | `.env.local` |
| Navigation & content data | `src/lib/constants.ts` |

---

## Documentation

- **Installation guide:** `documentation/index.html` (open in browser)
- **ZIP packaging:** `documentation/PACKAGING.md`
- **Changelog:** `CHANGELOG.md`
- **Screenshot guide:** `documentation/screenshots/README.md`

---

## Support

- **Email:** support@yourthemedomain.com
- **Response time:** 24–48 business hours (Mon–Fri)

---

## License

Regular ThemeForest license for single end product. Extended license required for multiple end products.
