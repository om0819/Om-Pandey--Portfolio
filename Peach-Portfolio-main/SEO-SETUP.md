# SEO setup notes

## Implemented
- Search-focused page title and meta description.
- Index/follow directives.
- Open Graph and X/Twitter sharing metadata.
- Person JSON-LD structured data based on profile facts in the portfolio.
- Social-image alt text, favicon, and hero-image preload.
- `public/robots.txt`.

## Required after deployment
1. Add the production domain.
2. Set an absolute canonical URL and `og:url`.
3. Change social image URLs to absolute HTTPS URLs.
4. Generate `sitemap.xml` using the real production domain and submit it to Google Search Console and Bing Webmaster Tools.
5. Verify the live site in Google Search Console.
6. If deployed under a sub-path, update root-relative metadata asset URLs to respect Vite's configured base path.

## Limitations
- This is a Vite + React client-rendered single-page app. Metadata improves crawler hints and social previews, but page content is not server-rendered. Consider prerendering or SSR/SSG for stronger content discoverability.
- No production domain was supplied, so no canonical URL or sitemap URL has been invented.
- Metadata cannot guarantee indexing or search rankings.
