# SiliconSaaS

Next.js App Router website for SiliconSaaS.

## Local

```bash
npm install
npm run dev
```

## Vercel

1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Set the project root to `sites/siliconsaas` if the repository contains other folders.
4. Keep the framework preset as **Next.js**.
5. Use the default build command: `next build`.
6. Add the production domain and verify that `https://siliconsaas.com/sitemap.xml` and `/robots.txt` load.

## Google

After the domain is live, add it to Google Search Console as a Domain property, verify DNS ownership, submit `/sitemap.xml`, and request indexing for the homepage and key routes.

The contact actions intentionally open email and WhatsApp directly. No database or SQL endpoint is used by the public site.
