# Efemena Johnson | Accounting, Analytics & Advocacy

A professional portfolio for an Old Dominion University accounting student. Four technical studies connect financial reporting, audit sampling, corporate taxation and consumer analytics. The site also introduces First File, a tax education initiative in development.

![Efemena Johnson desktop homepage](docs/home.png)

## Site tour

| Mobile | Dark theme |
| --- | --- |
| ![Mobile homepage](docs/mobile.png) | ![Dark homepage](docs/dark.png) |

| Project directory | LedgerLab | About |
| --- | --- | --- |
| ![Projects](docs/projects.png) | ![Accounting case study](docs/ledgerlab.png) | ![Academic and professional profile](docs/about.png) |

[AuditLens](docs/auditlens.png) · [TaxBridge](docs/taxbridge.png) · [ComplaintIQ](docs/complaintiq.png) · [Mobile AuditLens in dark mode](docs/study-mobile.png)

Each study opens with the business question and a feature summary. Follow the numbered data flow, compare the results with the limitations and use the reviewed source link to inspect the exact implementation. Select an application figure to inspect the original resolution, scroll within the viewer and press Escape to return. Previous and next links cycle through published projects.

These images come from Playwright against the production build. The monogram and fine-line SVG engraving accompany locally hosted Instrument Serif and Manrope. The site respects reduced motion, supports keyboard navigation and remembers the reader’s selected theme. The résumé has a print stylesheet. Contact links go directly to LinkedIn and GitHub.

## Local development

Use Node.js 24 and npm from the repository root.

```sh
npm ci
npm run dev -- --hostname 0.0.0.0 --port 3000
```

Open http://localhost:3000 locally. For Codex Cloud, select the authenticated HTTP preview for port 3000. Set CODEX_PREVIEW_HOST to the exact preview hostname without protocol or path before starting Next.js to enable development updates. Access depends on the owner’s preview session. No project backend, database, account keys or analytics are required.

## Architecture and editing

- Next.js App Router statically generates the homepage and public routes. The catch-all page builds its route list from [content/pages.ts](content/pages.ts). Unknown paths return 404. Shared components in [components](components) render typed data with Tailwind CSS, CSS variables, Lucide icons and Motion.
- Edit [content/data.ts](content/data.ts) for profile details, education, skills, credentials, affiliations, roles, initiatives, projects and articles. Use unique lowercase hyphenated slugs. Publish only approved records. Jobs, internships, leadership, research and volunteering use the same Role structure. Set published to false to omit a record from the site. Source code and files under public are always visible to repository readers. Keep confidential drafts outside the repository.
- Put approved images or documents under public and use root-relative paths in the profile. Edit profile.biography as an ordered list of paragraphs and profile.honours as approved academic distinctions. The optional pdf, portrait, email, cumulative and deansList fields start empty. Use the approved PDF unchanged. Keep tax training distinct from active service.
- For a project, use the GitHub repository name as its slug. Add a summary, stack, status, domain, colour, full revision SHA, features, objective and flow pairs. The first study section supplies the business problem. Remaining sections render in order. For a 1440-pixel-wide screenshot include image, imageHeight, alt and caption. Concept status labels the workflow as proposed. Verify any demo URL before adding it.
- Add an Article with an ISO calendar date, reading minutes, topic, summary, trusted MDX source and HTTPS references. MDX executes at build time. Accept only reviewed author content. The first published article enables Insights, topic filtering and links between related articles.
- Run Prettier on changed source files with `npx prettier --write app components content tests`.

## Quality checks

```sh
npx playwright install --with-deps chromium
npm run lint
npm run typecheck
npm run build
npm run test
```

Playwright starts the production build on loopback port 3100. Run the build again after source edits. Linux development uses system Chromium when available. GitHub Actions installs Playwright Chromium. Tests exercise route rendering, links, keyboard focus, the mobile menu, theme persistence, invalid routes, publication filtering, fonts, image decoding, browser errors and overflow at 375, 390, 768, 1024, 1440 and 1920 pixels. Run `CAPTURE=1 npm run test` to refresh all ten images. Review them before committing.

## Project evidence

Milestone 2 rechecked all four remote main branches. Their heads still match the pinned revisions below. The three PNGs under public match their source images byte for byte. TaxBridge contains only a README, so its illustration describes a possible accounting sequence. No runnable application, stack, test results or deployment could be verified for that project.

| Main branch reviewed | Source evidence and limitations |
| --- | --- |
| [LedgerLab](https://github.com/ejohnson234/ledgerlab/tree/a083ad119957288cfdd5a8c52f82a9a99ea21e02) | Posting and reporting code, tests, banking and close documentation, docs/screenshots/dashboard.png. [CI](https://github.com/ejohnson234/ledgerlab/actions/runs/49867317152) |
| [AuditLens](https://github.com/ejohnson234/auditlens/tree/0e0c0314053663762a80b71b85370e98a451b60e) | Scoring policy, export route, documented synthetic evaluation and docs/overview.png. [CI](https://github.com/ejohnson234/auditlens/actions/runs/49862402593) |
| [TaxBridge](https://github.com/ejohnson234/taxbridge/tree/01855a2600c214d48cd2ff59d8527fedca6a3da0) | README only. Typographic cover, proposed scope and no implementation claims. |
| [ComplaintIQ](https://github.com/ejohnson234/complaintiq/tree/a147d358101c80ae30b0e17d6ee34a57c37eea55) | Forecast code, synthetic evaluation in docs/methodology.md and docs/overview.png. [CI](https://github.com/ejohnson234/complaintiq/actions/runs/49859830572) |

The linked workflows succeeded on the reviewed revisions. The portfolio suite does not run the other applications. Synthetic results cannot establish real-world performance.

## Deployment and next steps

After approval, import the repository into Vercel using the Next.js preset and Node 24. A personal Hobby project can use the default build and output settings. Check branch previews before promoting main. Keep SITE_URL unset on previews so crawlers are discouraged. On production only, set SITE_URL to the approved HTTPS origin without a trailing slash, rebuild and check canonical links, the social preview, robots.txt and sitemap.xml. Configure a custom domain through Vercel Domains and confirm DNS and HTTPS before announcing it.

The current release omits unapproved employment, articles, portrait, PDF and direct email. Next steps include owner review, a screen reader walkthrough, testing on physical devices and reviewing TaxBridge again after implementation.
