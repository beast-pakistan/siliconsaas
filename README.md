# SiliconSaaS

Next.js App Router website for SiliconSaaS.

## Local

```bash
npm install
npm run migrate
npm run dev
```

## Vercel

1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Set the project root to `sites/siliconsaas` if the repository contains other folders.
4. Keep the framework preset as **Next.js**.
5. Use the default build command: `next build`.
6. Set SITE_URL to the connected origin and verify `/sitemap.xml` and `/robots.txt`.

## Google

After the domain is live, add it to Google Search Console as a Domain property, verify DNS ownership, submit `/sitemap.xml`, and request indexing for the homepage and key routes.

Form storage uses the private libSQL settings in .env.example. Local development uses a file database. Vercel requires a hosted database and a server-side rate limit secret.
