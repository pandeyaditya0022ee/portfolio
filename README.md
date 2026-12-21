# Aditya Kumar Pandey • Portfolio

A single-page Next.js App Router portfolio with TypeScript, React, Tailwind CSS, Motion, next-themes, Lucide and local fonts. The hero uses a WebGL shader with an SVG fallback. No credentials, API tokens or database are needed.

## Local development

Install Node.js 24 with npm. In the extracted folder containing package.json run

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Stop development before running production checks.

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

If your environment restricts network interface detection use npm start -- -H 127.0.0.1 and visit http://127.0.0.1:3000.

## Before publishing

Both public/resume.pdf and public/certificate.pdf are the supplied documents. They will be public, including the phone number on the résumé and the certificate ID. Replace them with redacted copies under the same names if preferred. The résumé opens from the navigation bar. The modal also offers a separate tab and download for mobile browsers without inline PDF support.

Review the internship availability, second-year status and Smart India Hackathon shortlist status before launch. The thermal comparison and project graphics are illustrations. No competition outcome or live project URL is implied.

## Vercel

1. Extract the archive and commit its contents to a Git repository. Keep package.json and package-lock.json together at the project root.
2. At https://vercel.com/new import the repo. Set the root to the directory containing package.json. Use the Next.js preset and Node.js 24. Keep default build and output settings.
3. For a custom domain set SITE_URL to the full HTTPS origin and redeploy. Otherwise metadata uses VERCEL_PROJECT_PRODUCTION_URL and falls back to localhost in development.
4. Deploy and check the two PDF URLs, share image at /opengraph-image, /robots.txt and /sitemap.xml.

## Editing and testing

- app/data.ts holds profile links, skills, projects, interests, current studies, education and hackathons. Keep the icon order in app/art.tsx in sync with projects.
- app/portfolio.tsx holds layout, copy, navigation, the PDF dialog and interactive states. app/style.css controls colour tokens, layout and motion. app/wave.tsx controls the particle wave.
- app/page.tsx requests the public GitHub repository count with hourly revalidation. A profile link remains if GitHub is unavailable. LeetCode links directly to the profile.
- app/layout.tsx contains SEO metadata. app/site.ts sets the site origin.
- After editing, test both themes, keyboard navigation, the pause control, the six skills categories, project details, focus diagrams, email copy and both PDFs. Check mobile navigation and reduced motion. Clipboard access requires HTTPS or localhost.
