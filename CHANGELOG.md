# Changelog

All notable changes to the VizualGraphics template are documented here.

## [1.0.0] — 2026-07-06

### Added
- Initial ThemeForest release
- 26-page Next.js 16 App Router template
- Home page with hero video slider, services, portfolio, stats, testimonials
- 10 service detail pages (photo editing, clipping path, 3D CGI, etc.)
- 3 pricing pages (image, video, 3D CGI)
- Contact page with multi-tab form, phone, email, location
- Blog, career, about, portfolio pages
- Privacy policy and terms of service pages
- Custom 404 page
- EmailJS integration for contact form and newsletter
- Framer Motion scroll animations
- Mobile-responsive navigation with dropdowns
- HTML installation documentation (`documentation/index.html`)
- Bundled local demo assets in `/public/images/`
- `.env.example` for EmailJS configuration
- Favicon and Open Graph image support

### Fixed
- React Hooks violation in StatsSection counter animation
- Invalid JSX comment rendering as visible text in VideoPricingSection
- Broken navigation links (`/services`, `/pricing`, `/company` redirects)
- Broken footer link to video editing page
- Corrupted navigation emoji icon

### Changed
- External `vizualgraphics.com` URLs replaced with local bundled assets
- Contact details use generic placeholders (customize in `src/lib/constants.ts`)
- Removed unused `gray-matter` and `next-mdx-remote` dependencies
