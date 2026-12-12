# JJ Marine – Project Status, QA and Recommendations

> Part of the JJ Marine documentation set. Main index: [JJ_MARINE_COMPLETE_PROJECT_DOCUMENTATION.md](JJ_MARINE_COMPLETE_PROJECT_DOCUMENTATION.md)
>
> Status as of 2026-11-22. Based on source review of the latest commit `3b25f43` ("update the footer", 2026-09-09).

## Testing & Quality Assurance

| Area | Finding |
|---|---|
| Test frameworks | **None.** No Jest, Vitest, Testing Library, Playwright or Cypress dependency or config. |
| Unit tests | None |
| Integration tests | None |
| End-to-end tests | None |
| Lint | ESLint 9 with `eslint-config-next/core-web-vitals`, run with `npm run lint` |
| Type checking | Not Applicable (JavaScript, no TypeScript) |
| CI checks | None (no CI configuration in the repo) |
| Form validation | HTML5 `required` and `type="email"` only |

**Execution note:** `npm run lint` and `npm run build` were **not executed** while preparing this documentation. `node_modules` was not installed, and the documentation task was limited to creating files. No claim is made that the project builds or lints cleanly.

## Completed Modules ✅

| Module | Notes |
|---|---|
| Home page (hero, about, Director's Message, services accordion) | Fully functional |
| About Us page (hero, mission, leadership, Dubai modal) | Fully functional |
| Contact Us page (industries, enquiry form → WhatsApp, map) | Fully functional |
| Header with mobile drawer | Fully functional |
| Privacy Policy and Terms of Service | Static content complete |
| SEO: metadata, JSON-LD, sitemap, robots, canonical tags | Implemented (gaps listed below) |
| Image optimisation configuration | Implemented |

## Partially Completed Modules ⚠️

| Module | What is incomplete |
|---|---|
| Services page | 4 of the 7 home or footer services have no section on the page: Marine Recruitment, Houseboat, Dredging and Insurance. The "Consult Our Experts" and "Start Your Growth Journey" buttons do nothing. "Why Partners Choose JJ Marine" is commented out. |
| Careers page | The "Explore Global Openings" and "Our Reach" buttons do nothing. There are no job listings. The application has no CV upload (removed) and no confirmation. |
| Footer | 4 service anchor links point to non-existent sections. |
| Analytics | The GA ID falls back to a placeholder when the env var is missing. |

## Pending / Not Implemented Functionality

Nothing in the code or commits says these are planned. They are listed because they are absent:

- Persistent storage of applications and enquiries (no backend or database).
- Email notifications or auto-replies to applicants and clients.
- CV or document upload.
- Job listings or vacancy management.
- Admin panel or CMS for content updates.
- Custom 404, error and loading pages.
- Cookie consent banner, even though Google Analytics sets cookies.
- Social media links. `FaLinkedin` and `FaTwitter` are imported but not rendered.
- Automated tests and CI.

## Existing Issues

| # | Issue | Location | Impact |
|---|---|---|---|
| 1 | Footer links to the missing anchors `#marine-recruitment`, `#houseboat-services`, `#dredging-support` and `#seafarers-insurance` | [site-footer.js](../src/components/site-footer.js) | Navigation lands at the top of `/services` |
| 2 | Buttons with no action | [multi-card-grid.js:50](../src/app/services/components/multi-card-grid.js#L50), [training-section.js:54](../src/app/services/components/training-section.js#L54), [CareersHero.jsx:34-39](../src/app/careers/components/CareersHero.jsx#L34-L39) | Dead CTAs |
| 3 | GA placeholder fallback `G-MEASUREMENT_ID` | [layout.js:5](../src/app/layout.js#L5) | No analytics if the env var is unset |
| 4 | Typos in the Director's Message: "mathy not seafarers", "dependanble" | [directors-message-section.js:28](../src/components/directors-message-section.js#L28), [:110](../src/components/directors-message-section.js#L110) | Content quality on the home page |
| 5 | Stale "Global Operations 2024" badge | [CareersHero.jsx:22](../src/app/careers/components/CareersHero.jsx#L22) | Content accuracy |
| 6 | `/about` duplicates `/about-us` without a canonical tag | [src/app/about/page.js](../src/app/about/page.js) | Duplicate content for SEO |
| 7 | `robots.txt` disallows `/_next/` | [robots.js](../src/app/robots.js) | Can block crawlers from rendering CSS and JS |
| 8 | Fonts (Montserrat and Inter) are declared but never loaded | [globals.css](../src/app/globals.css), [layout.js](../src/app/layout.js) | Design falls back to system fonts |
| 9 | Unused imports (`Image`, `ChevronLeft/Right`, `FaLinkedin`, `FaTwitter`) | Careers and Contact components | Lint warnings and dead code |
| 10 | Unused components, a legacy folder and about 23 unused image or SVG assets | See [Modules M15](JJ_MARINE_MODULES_AND_FEATURES.md#m15--legacy--unused-components-) | Maintenance confusion, larger repo |
| 11 | The Services image depends on an external `lh3.googleusercontent.com` URL | [hero-feature-section.js](../src/app/services/components/hero-feature-section.js) | Breaks if the remote file is removed |
| 12 | Clipboard copy has no error handling | [site-footer.js](../src/components/site-footer.js) | Silent failure on unsupported browsers |
| 13 | The Dubai modal shows on every visit | [DubaiExpansionModal.jsx](../src/app/about-us/components/DubaiExpansionModal.jsx) | Possible annoyance for repeat visitors |
| 14 | The "Request <Service>" link does not pre-select the service in the contact form | [services-section.js](../src/components/services-section.js) | Extra step for the user |
| 15 | Hard-coded © 2026 | [site-footer.js](../src/components/site-footer.js) | Needs a manual update each year |
| 16 | The README is the default create-next-app text | [README.md](../README.md) | No project-specific onboarding |

## Technical Limitations

- Lead capture depends on the visitor completing the send in WhatsApp. Abandoned submissions are invisible to the company.
- All content is hard-coded, so every change needs a developer and a redeploy.
- No security headers or CSP are configured.
- No test coverage.

## Missing Integrations

| Integration | Status |
|---|---|
| Email service (SMTP, SendGrid, Resend, etc.) | Not Found |
| Database / storage | Not Found |
| CMS | Not Found |
| Social media profiles | Not Found (icons imported but unused) |
| Cookie consent / consent mode for GA | Not Found |
| Error monitoring (Sentry, etc.) | Not Found |

---

## Future Scope & Recommendations

**Everything in this section is a proposal. None of it exists in the current code.**

### Quick Fixes (low effort)

1. Add `id` anchors on `/services` for the 4 missing services, or change the footer links to existing sections.
2. Connect or remove the 4 dead buttons. For example, link "Consult Our Experts" to `/contact-us`.
3. Fix the Director's Message typos and update "Global Operations 2024".
4. Set `NEXT_PUBLIC_GA_ID` in production, or skip loading GA when no ID is set.
5. Add `alternates.canonical: "/about-us"` to `/about`, or turn `/about` into a redirect.
6. Remove `/_next/` from the `robots.txt` disallow list.
7. Load the fonts with `next/font/google` (Montserrat and Inter).
8. Remove unused components, imports and images.
9. Add `.env.example` and replace the README with project-specific setup notes.

### Functional Enhancements (medium effort)

1. Add a server action or route handler to **store and email** applications and enquiries, while keeping WhatsApp as an option.
2. Add **CV upload** with secure storage, in line with the Privacy Policy's stated data types.
3. Add **Services sections** for Marine Recruitment, Houseboat, Dredging and Insurance.
4. Pass the service from "Request <Service>" as a query parameter so the contact form pre-selects it.
5. Show the Dubai modal once per visitor, remembered in `localStorage`.
6. Add custom `not-found.js` and `error.js` pages.
7. Add a cookie consent banner and GA consent mode.

### Strategic Enhancements (larger effort)

1. A **job vacancy module** with a list of openings and a page per role.
2. An **admin dashboard or headless CMS** so staff can manage content, team members and vacancies, and review applications.
3. A **candidate portal** with login and application status tracking.
4. **Automated testing** (Playwright smoke tests for forms and navigation) and CI (lint plus build on each push).
5. **Security headers** (CSP, HSTS) through the `headers()` option in `next.config.mjs`.
