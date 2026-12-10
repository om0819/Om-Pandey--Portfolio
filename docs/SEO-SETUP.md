# SEO setup

## Production domain
- Canonical portfolio URL: https://ompandey-beta.vercel.app/

## Implemented
- Search-focused page title and meta description.
- Index/follow directives.
- Self-referencing canonical URL and matching Open Graph URL.
- Open Graph and X/Twitter sharing metadata with absolute HTTPS social-image URLs.
- Person JSON-LD structured data based on profile facts in the portfolio.
- Social-image alt text, favicon, and hero-image preload.
- `public/robots.txt` allows crawling and references the sitemap.
- `public/sitemap.xml` lists the canonical homepage URL.

## Remaining SEO operations
1. Verify the domain in Google Search Console and Bing Webmaster Tools.
2. Submit `https://ompandey-beta.vercel.app/sitemap.xml` in Search Console and Bing Webmaster Tools.
3. Use URL Inspection to request indexing and check Google's rendered view.
4. Revisit the sitemap whenever new indexable routes are added.

## Limitations
- This is a Vite + React client-rendered single-page app. Metadata improves crawler hints and social previews, but page content is not server-rendered. Consider prerendering or SSR/SSG for stronger content discoverability.
- The sitemap currently lists only the homepage; no additional routes have been assumed.
- Metadata and sitemap submission cannot guarantee indexing or search rankings.
- If deployed under a sub-path in the future, review root-relative asset URLs against Vite's configured base path.
