# SEO setup

## Primary positioning
- Primary identity: AI/ML & Full-Stack Developer.
- Supporting topics: machine learning, data analytics, React, TypeScript, Python and FastAPI.
- Canonical portfolio URL: https://ompandey-beta.vercel.app/

## Implemented
- Search-focused page title and concise meta description.
- Index/follow directives and self-referencing canonical URL.
- Open Graph and X/Twitter sharing metadata with absolute HTTPS social-image URLs.
- Person JSON-LD with profile URL, image, education, location, social profiles and relevant skills.
- Project descriptions use accurate, descriptive language for the work shown.
- Favicon and hero-image preload.
- `public/robots.txt` allows crawling and references the sitemap.
- `public/sitemap.xml` lists the canonical homepage URL.

## Remaining SEO operations
1. Verify the domain in Google Search Console and Bing Webmaster Tools.
2. Submit `https://ompandey-beta.vercel.app/sitemap.xml` in Search Console and Bing Webmaster Tools.
3. Use URL Inspection to request indexing and check Google's rendered view.
4. Validate the Person structured data and social preview after deployment.
5. Revisit the sitemap whenever new indexable routes are added.

## Technical considerations
- This is a Vite + React client-rendered single-page app. Metadata provides crawler hints, but important page content is rendered by JavaScript. Evaluate prerendering or static generation if search visibility remains limited; test it carefully to preserve current animations and interactions.
- The sitemap currently lists only the homepage because the portfolio is a single-page site with section anchors.
- Metadata and sitemap submission cannot guarantee indexing or rankings.
- If the production domain changes, update canonical, Open Graph, Twitter and JSON-LD URLs together.
