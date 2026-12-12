# JJ Marine – Complete Project Documentation

**Project:** JJ Marine Logistics & HR Solutions Pvt. Ltd. – Official Website
**Repository:** `jj-marine` (GitHub: `zenvixTechnologies/jj-marine`)
**Codebase reviewed:** latest commit `3b25f43` (2026-09-09)
**Documentation date:** 2026-11-22
**Scope:** This documentation covers the JJ Marine project only.

---

## Documentation Set

| # | Document | Contents |
|---|---|---|
| 1 | **This file** | Complete reference covering all 20 sections |
| 2 | [JJ_MARINE_PROJECT_OVERVIEW.md](JJ_MARINE_PROJECT_OVERVIEW.md) | Business purpose, objectives, audience, scope |
| 3 | [JJ_MARINE_MODULES_AND_FEATURES.md](JJ_MARINE_MODULES_AND_FEATURES.md) | Module-by-module detail (M1–M15) |
| 4 | [JJ_MARINE_TECHNICAL_ARCHITECTURE.md](JJ_MARINE_TECHNICAL_ARCHITECTURE.md) | Stack, frontend, backend (N/A), security, design system |
| 5 | [JJ_MARINE_API_DOCUMENTATION.md](JJ_MARINE_API_DOCUMENTATION.md) | Metadata routes and outbound integration URLs (no app API exists) |
| 6 | [JJ_MARINE_DATABASE_DOCUMENTATION.md](JJ_MARINE_DATABASE_DOCUMENTATION.md) | No database; in-code data structures and data flow |
| 7 | [JJ_MARINE_USER_WORKFLOWS.md](JJ_MARINE_USER_WORKFLOWS.md) | Visitor journeys and form workflows |
| 8 | [JJ_MARINE_ADMIN_DOCUMENTATION.md](JJ_MARINE_ADMIN_DOCUMENTATION.md) | No admin panel; how the site is operated |
| 9 | [JJ_MARINE_SETUP_AND_DEPLOYMENT.md](JJ_MARINE_SETUP_AND_DEPLOYMENT.md) | Installation, env vars, commands, deployment |
| 10 | [JJ_MARINE_PROJECT_STATUS.md](JJ_MARINE_PROJECT_STATUS.md) | QA, status, issues, recommendations |

## Table of Contents

1. [Project Introduction](#1-project-introduction)
2. [Business & Functional Overview](#2-business--functional-overview)
3. [Technology Stack](#3-technology-stack)
4. [Complete Module Documentation](#4-complete-module-documentation)
5. [User Roles & Permissions](#5-user-roles--permissions)
6. [Complete User Workflow](#6-complete-user-workflow)
7. [Admin Panel Documentation](#7-admin-panel-documentation)
8. [Frontend Architecture](#8-frontend-architecture)
9. [Backend Architecture](#9-backend-architecture)
10. [API Documentation](#10-api-documentation)
11. [Database Documentation](#11-database-documentation)
12. [Integrations & External Services](#12-integrations--external-services)
13. [Security & Authentication](#13-security--authentication)
14. [UI/UX & Design Documentation](#14-uiux--design-documentation)
15. [Installation & Development Setup](#15-installation--development-setup)
16. [Deployment & Production](#16-deployment--production)
17. [Testing & Quality Assurance](#17-testing--quality-assurance)
18. [Current Project Status](#18-current-project-status)
19. [Future Scope & Recommendations](#19-future-scope--recommendations)
20. [Glossary & Technical References](#20-glossary--technical-references)

---

## At a Glance

| Question | Answer |
|---|---|
| What is it? | A public marketing website for a maritime logistics and HR company in Alappuzha, Kerala |
| Tech | Next.js 16 (App Router), React 19, Tailwind CSS 4, JavaScript |
| Pages | 7 public pages, plus `/about` (alias) and `/jj-marine` (redirect) |
| Backend / DB / Auth / Admin | **None** |
| How are leads captured? | Two forms (job application, service enquiry) that open a pre-filled WhatsApp message to +91 99471 92482 |
| Tests | None configured |
| Overall status | Live-ready marketing site with some dead links and buttons and content fixes outstanding |

---

## 1. Project Introduction

**JJ Marine** is the official website of **JJ Marine Logistics & HR Solutions Pvt. Ltd.** Its stated production domain is `jjmarinelogistics.com`. The company is based at E4 Tower, First Floor, Pacha-Edathua, Kuttanad, Alappuzha, Kerala 689573, India. It was founded by Managing Director **Jobin Joseph**, a serving Second Officer in the tanker fleet of Synergy Marine Group.

- **Overview:** A multi-page, responsive marketing site. It presents the company's maritime logistics, HR, recruitment, houseboat, dredging, insurance-support and student-placement services. It also presents the leadership team, the industries served and the planned Dubai expansion.
- **Business purpose:** Build credibility and turn visitors (candidates and corporate clients) into WhatsApp conversations with the company.
- **Objectives:** Online brand presence, lead generation, search visibility, and the Dubai/GCC expansion announcement.
- **Problems addressed:** Gives the company a credible web presence and a low-cost lead channel that needs no back-office software.
- **Target audience:** Seafarers and job seekers, students, shipping, offshore and logistics companies, houseboat and inland-waterway operators, and partners.
- **Major capabilities:** Responsive pages, service accordion, Director's Message, leadership grid, Dubai announcement modal, two WhatsApp forms, Google Map, floating WhatsApp button, SEO and analytics.
- **Scope:** Frontend only. No accounts, admin, database or APIs.

Details: [JJ_MARINE_PROJECT_OVERVIEW.md](JJ_MARINE_PROJECT_OVERVIEW.md)

## 2. Business & Functional Overview

**How the platform works:** Visitors browse informational pages. When they want to act, they either:

- (a) fill a form, which composes a structured WhatsApp message to the company and opens it for them to send; or
- (b) use the direct phone, email or WhatsApp links.

The company handles all follow-up manually, outside the website.

**Main business processes supported:**

| Process | Website support |
|---|---|
| Candidate recruitment intake | Careers form: name, email, phone, target position, experience |
| Client service enquiry | Contact form: name, organisation, service interest, message |
| Brand and trust building | About Us, Director's Message, leadership, testimonials, compliance statements (MLC 2006, ISO 9001:2015 claimed in the Privacy Policy) |
| Service catalogue | Home accordion (7 services) and the Services page |
| Market expansion communication | Dubai, UAE announcement modal |

**Roles and responsibilities:**

| Role | Responsibility |
|---|---|
| Visitor (anonymous) | Browse, submit forms through WhatsApp, contact the company |
| Company staff (outside the app) | Monitor the WhatsApp number, respond to leads, request content updates |
| Developer / maintainer | Edit content in code, deploy |

## 3. Technology Stack

| Category | Technology |
|---|---|
| Frontend framework | Next.js 16.2.9 (App Router) |
| UI library | React 19.2.4 |
| Language | JavaScript (JSX), path alias `@/*` → `src/*` |
| Styling | Tailwind CSS 4 (`@tailwindcss/postcss`), custom theme tokens in `globals.css` |
| Icons | lucide-react, custom SVG components; react-icons (installed, import unused) |
| State management | React `useState` / `useEffect` only |
| API communication | Not Applicable (no HTTP calls) |
| Backend | Not Found |
| Database | Not Found |
| Authentication | Not Found |
| External integrations | WhatsApp click-to-chat, Google Analytics 4, Google Maps embed, Google Search Console, Google-hosted image |
| Linting | ESLint 9 + eslint-config-next (core-web-vitals) |
| Hosting | Not defined in the repo; domain `jjmarinelogistics.com` |
| Runtime | Node.js >= 20.9.0 |

Details: [JJ_MARINE_TECHNICAL_ARCHITECTURE.md § 1](JJ_MARINE_TECHNICAL_ARCHITECTURE.md#1-technology-stack)

## 4. Complete Module Documentation

For all modules, **admin interactions, API connections and database interactions are Not Applicable**: the site has no admin panel, API or database.

| # | Module | Purpose | Key functionality | Key files | Status |
|---|---|---|---|---|---|
| M1 | Global Layout, SEO & Analytics | Shared HTML shell | Metadata, Open Graph/Twitter, JSON-LD Organization, GA4, Search Console verification | [layout.js](../src/app/layout.js) | ⚠️ GA placeholder fallback |
| M2 | Header & Navigation | Site navigation | 5 nav links, active state, Apply Now, mobile drawer with scroll lock | [site-header.js](../src/components/site-header.js) | ✅ |
| M3 | Footer & WhatsApp button | Contact and links | Service links, contact info, copy link, email, legal links, floating WhatsApp | [site-footer.js](../src/components/site-footer.js) | ⚠️ 4 broken anchors |
| M4 | Home | Landing page | Hero CTAs, about timeline, Director's Message (Read More), 7-service accordion | [page.js](../src/app/page.js), `src/components/*` | ✅ (typos) |
| M5 | About Us | Company profile | Hero metrics, mission and values, 6-member leadership grid | [about-us/](../src/app/about-us/) | ✅ |
| M6 | Dubai Expansion Modal | Announcement | Auto-open at 400 ms, 5 s countdown auto-close | [DubaiExpansionModal.jsx](../src/app/about-us/components/DubaiExpansionModal.jsx) | ✅ |
| M7 | Services | Service catalogue | Marine Logistics (6), Corporate HR (5), Student and Overseas Placements, Training | [services/](../src/app/services/) | ⚠️ dead buttons, missing sections |
| M8 | Careers | Candidate intake | Hero, job application form → WhatsApp, Pillars of Excellence | [careers/](../src/app/careers/) | ⚠️ dead hero buttons |
| M9 | Contact Us | Client intake | 12 industries, enquiry form → WhatsApp, testimonials, Google Map | [contact-us/](../src/app/contact-us/) | ✅ |
| M10 | Legal | Compliance | Privacy Policy, Terms of Service | [privacy-policy](../src/app/privacy-policy/page.js), [terms-of-service](../src/app/terms-of-service/page.js) | ✅ |
| M11 | Sitemap & Robots | SEO | `/sitemap.xml` (7 URLs), `/robots.txt` | [sitemap.js](../src/app/sitemap.js), [robots.js](../src/app/robots.js) | ✅ (see issues) |
| M12 | Aliases & Redirects | Legacy URLs | `/about` → About content; `/jj-marine` → redirect `/` | [about/page.js](../src/app/about/page.js), [jj-marine/page.js](../src/app/jj-marine/page.js) | ✅ |
| M13 | Icon libraries | UI support | Custom SVG icons | [icons.js](../src/components/icons.js), [services icons](../src/app/services/components/icons.js) | ✅ |
| M14 | Design system | Styling | Theme tokens, animations, utility classes | [globals.css](../src/app/globals.css) | ✅ |
| M15 | Legacy / unused code | – | Old component copies, unused components and images | various | 💤 |

Full detail, including form field tables and per-section content: [JJ_MARINE_MODULES_AND_FEATURES.md](JJ_MARINE_MODULES_AND_FEATURES.md)

## 5. User Roles & Permissions

| Role | Exists? | Access |
|---|---|---|
| Anonymous visitor | ✅ | All pages and forms |
| Registered user | ❌ Not Found | – |
| Admin | ❌ Not Found | – |

- **Login / registration:** Not Found.
- **User dashboard:** Not Found.
- **Admin dashboard:** Not Found.
- **Role-based access, permission management, access restrictions:** Not Applicable. Every route is public.

## 6. Complete User Workflow

```mermaid
flowchart TD
    A([Visitor arrives via search / link]) --> H[Home]
    H -->|Apply for Jobs / Apply Now / Careers nav| C[Careers]
    H -->|Request Services| S[Services]
    H -->|Contact Us / Request &lt;Service&gt;| K[Contact Us]
    H -->|Discover Our Full Story| AB[About Us + Dubai modal]
    C --> CF[Fill application form] --> V1{HTML5 valid?}
    K --> KF[Fill enquiry form] --> V2{HTML5 valid?}
    V1 -- no --> CF
    V2 -- no --> KF
    V1 -- yes --> W[Open wa.me with pre-filled message]
    V2 -- yes --> W
    W --> SEND[Visitor presses Send in WhatsApp]
    SEND --> CO[JJ Marine staff follow up manually]
    ANY[Any page footer] --> WA[Floating WhatsApp / phone / email]
```

1. **Entry:** home page, or any page from search. `/jj-marine` redirects home.
2. **Navigation:** fixed header on desktop, slide-in drawer on mobile, footer links.
3. **Authentication:** none.
4. **Main operations:** read content, expand services, read the Director's Message, open the map.
5. **Forms:** job application (Careers) and service enquiry (Contact).
6. **Data processing:** happens in the browser only. A message string is built and URL-encoded.
7. **Confirmation:** none on the site. WhatsApp's own send screen is the confirmation step.
8. **Outcome:** a WhatsApp message in the company inbox. Nothing is stored by the website.

Details and sequence diagrams: [JJ_MARINE_USER_WORKFLOWS.md](JJ_MARINE_USER_WORKFLOWS.md)

## 7. Admin Panel Documentation

**Not Found.** No admin authentication, dashboard, CRUD, user management, in-app reports, settings or permissions exist. Operations happen through WhatsApp, Google Analytics, Search Console and code edits. Details: [JJ_MARINE_ADMIN_DOCUMENTATION.md](JJ_MARINE_ADMIN_DOCUMENTATION.md)

## 8. Frontend Architecture

- **Structure:** Next.js App Router. One folder per route under [src/app](../src/app). Shared components are in [src/components](../src/components).
- **Pages and routes:** `/`, `/about-us`, `/about`, `/services`, `/careers`, `/contact-us`, `/privacy-policy`, `/terms-of-service`, `/jj-marine` (redirect), plus `/sitemap.xml`, `/robots.txt` and `/icon.png`.
- **Layouts:** A single root layout ([layout.js](../src/app/layout.js)). Each page renders `SiteHeader` and `SiteFooter` itself.
- **Server/client split:** Pages and static sections are Server Components. Interactive parts use `"use client"`: the header, footer, accordion, Director's Message, modal, forms and About/Careers sections.
- **State:** local `useState` only. No global store.
- **API integration:** none. Forms use WhatsApp deep links.
- **Form handling:** controlled inputs and `onSubmit` with `preventDefault`.
- **Validation:** native HTML5 (`required`, `type=email`).
- **Responsive design:** Tailwind breakpoints, mobile drawer, responsive `next/image` `sizes`.
- **Loading and error states:** framework defaults only. No `loading.js`, `error.js` or `not-found.js`.

Details: [JJ_MARINE_TECHNICAL_ARCHITECTURE.md § 2–3](JJ_MARINE_TECHNICAL_ARCHITECTURE.md#2-application-architecture)

## 9. Backend Architecture

**Not Applicable.** There are no API routes, route handlers, server actions, middleware or proxy, controllers, services or models. Server-side work is limited to Next.js rendering, metadata generation, the sitemap and robots files, and the `/jj-marine` redirect.

## 10. API Documentation

**No application API endpoints exist.** The only HTTP interfaces are framework routes and outbound URLs:

| Endpoint / URL | Method | Purpose |
|---|---|---|
| `/sitemap.xml` | GET | Sitemap of 7 public URLs |
| `/robots.txt` | GET | Crawler rules |
| `/icon.png` | GET | Favicon |
| `/jj-marine` | GET | Redirects to `/` |
| `/_next/image` | GET | Built-in image optimiser |
| `https://wa.me/919947192482?text=…` | Browser navigation | Job application and enquiry hand-off |

Full payload formats: [JJ_MARINE_API_DOCUMENTATION.md](JJ_MARINE_API_DOCUMENTATION.md)

## 11. Database Documentation

**Not Found.** There are no tables, collections, schemas, keys or relationships, so no ER diagram applies. Content lives in JSX data arrays: services, team members, industries, milestones and navigation. Form data lives only in browser memory until it is sent through WhatsApp. Details: [JJ_MARINE_DATABASE_DOCUMENTATION.md](JJ_MARINE_DATABASE_DOCUMENTATION.md)

## 12. Integrations & External Services

| Integration | Purpose | How it is used | Data exchanged | Module | Configuration |
|---|---|---|---|---|---|
| **WhatsApp click-to-chat** (`wa.me`) | Lead capture and chat | `window.open` with a pre-filled `text`; floating footer link | Name, email, phone, position, experience; or name, organisation, service, message | M3, M8, M9 | Number `919947192482` hard-coded in 3 files |
| **Google Analytics 4** (gtag.js) | Traffic analytics | `next/script` afterInteractive; `gtag('config', GA_ID, { page_path })` | Standard GA page-view data | M1 | `NEXT_PUBLIC_GA_ID` (falls back to a placeholder) |
| **Google Maps Embed** | HQ location | `<iframe>` lazy-loaded | None from the user | M9 | Embed URL hard-coded; no API key |
| **Google Search Console** | Site ownership verification | `metadata.verification.google` meta tag | None | M1 | `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` (hard-coded fallback) |
| **Google-hosted image** (`lh3.googleusercontent.com`) | Services page image | `next/image` remote pattern | Image fetch | M7 | Allowed in `next.config.mjs` `remotePatterns` |
| **Email / phone** | Direct contact | `mailto:` / `tel:` links | – | M3, M9, M10 | Hard-coded |

## 13. Security & Authentication

| Topic | Status |
|---|---|
| Authentication methods | Not Found |
| Token / session handling | Not Found |
| Password security | Not Applicable |
| Role-based authorisation / protected routes | Not Applicable (all routes public) |
| Input validation | HTML5 only. Values are `encodeURIComponent`-escaped before going into the WhatsApp URL and are never rendered or stored. |
| API security | Not Applicable |
| Secrets | None required. Only public `NEXT_PUBLIC_*` variables. `.env*` is git-ignored. No secrets were found in the source. |
| Security headers / CSP | Not configured |
| External links | `rel="noopener noreferrer"` used |

Details: [JJ_MARINE_TECHNICAL_ARCHITECTURE.md § 5](JJ_MARINE_TECHNICAL_ARCHITECTURE.md#5-security-and-authentication)

## 14. UI/UX & Design Documentation

**Screens:**

| Screen | Main sections |
|---|---|
| Home | Hero, About, Director's Message, Services accordion |
| About Us | Dubai modal, AboutHero, Mission & Values, Leadership |
| Services | Hero, Marine Logistics, Corporate HR, quote, Student Placements, Overseas Placements, Training |
| Careers | Hero with world map, Application form, Pillars of Excellence |
| Contact Us | Industries grid, Enquiry form and testimonials, Contact info and map |
| Privacy Policy | Hero and 5 cards |
| Terms of Service | Hero and 5 cards |

**Design system:**

- **Colours:** primary teal `#0f3d3e`, secondary `#1e6f5c`, gold accent `#d4af37` / `#eed27e`, surface `#f8f9fa`.
- **Typography:** Montserrat for display text and Inter for body text. Both are declared but not loaded, so system fonts are used.
- **Cards:** rounded corners, shadows and hover lift; some use a frosted `.glass-card` style.
- **Buttons:** gold-gradient primary, outline secondary.
- **Modals:** one (Dubai announcement).
- **Forms:** two.
- **Tables:** none.
- **Animations:** float, fadeIn, scaleUp, accordion height transitions.
- **Responsive behaviour:** mobile-first Tailwind; 72/84 px header; 280 px mobile drawer.

Details: [JJ_MARINE_TECHNICAL_ARCHITECTURE.md § 7](JJ_MARINE_TECHNICAL_ARCHITECTURE.md#7-uiux--design-system)

## 15. Installation & Development Setup

```bash
git clone https://github.com/zenvixTechnologies/jj-marine.git
cd jj-marine
npm ci
npm run dev      # http://localhost:3000
npm run lint
npm run build
npm run start
```

- **Prerequisites:** Node.js >= 20.9.0 and npm.
- **Environment variables (all optional):** `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`.
- **Test command:** none configured.

Details: [JJ_MARINE_SETUP_AND_DEPLOYMENT.md](JJ_MARINE_SETUP_AND_DEPLOYMENT.md)

## 16. Deployment & Production

- **Hosting:** not defined in the repository. There is no Vercel config, Dockerfile or CI. `.gitignore` lists `.vercel`.
- **Build:** `next build` produces a standard server build. Image optimisation needs a Next.js-capable runtime.
- **Domain:** `jjmarinelogistics.com`.
- **Production env:** set `NEXT_PUBLIC_GA_ID`. Set the site URL and verification variables if they differ from the defaults.
- **Third-party settings:** Google Analytics property, Search Console property, and an active WhatsApp number.

Details: [JJ_MARINE_SETUP_AND_DEPLOYMENT.md § 5](JJ_MARINE_SETUP_AND_DEPLOYMENT.md#5-deployment--production)

## 17. Testing & Quality Assurance

- **Test frameworks:** none.
- **Unit, integration and E2E tests:** none.
- **Validation:** HTML5 only.
- **Build checks:** ESLint is available through `npm run lint`.
- **Execution:** lint and build were **not executed** during this documentation work. Dependencies were not installed, and the task was restricted to creating documentation files.

Known bugs and limitations: [JJ_MARINE_PROJECT_STATUS.md](JJ_MARINE_PROJECT_STATUS.md#existing-issues)

## 18. Current Project Status

| Category | Items |
|---|---|
| ✅ Completed | Home, About Us, Dubai modal, Contact Us with WhatsApp form, Header, Legal pages, SEO setup |
| ⚠️ Partially complete | Services page (dead buttons, 4 services missing), Careers (dead hero buttons, no listings), Footer (4 broken anchors), Analytics (placeholder ID) |
| ❌ Not implemented | Data storage, email notifications, CV upload, job listings, admin/CMS, custom error pages, cookie consent, tests and CI |
| 🐞 Key issues | Broken anchors; dead CTAs; Director's Message typos; stale "2024" badge; `/about` duplicate without canonical; robots blocks `/_next/`; fonts not loaded; unused code and assets |

Full status report with 16 itemised issues: [JJ_MARINE_PROJECT_STATUS.md](JJ_MARINE_PROJECT_STATUS.md)

## 19. Future Scope & Recommendations

**Existing features** are described in sections 1–18. **The items below are proposals only.**

1. **Quick fixes:**
   - Add missing service anchors and sections.
   - Connect the dead buttons.
   - Fix typos.
   - Set the GA ID.
   - Add a canonical tag for `/about`.
   - Remove `/_next/` from the robots disallow list.
   - Load the fonts with `next/font`.
   - Remove unused code and images.
   - Add `.env.example` and a real README.
2. **Functional enhancements:**
   - Store and email submissions through a server action or route handler.
   - Add CV upload.
   - Pre-select the service in the contact form.
   - Show the Dubai modal once per visitor.
   - Add custom 404 and error pages.
   - Add cookie consent.
3. **Strategic enhancements:**
   - A job vacancy module.
   - An admin dashboard or headless CMS.
   - A candidate portal.
   - Playwright tests and CI.
   - Security headers.

Details: [JJ_MARINE_PROJECT_STATUS.md § Future Scope](JJ_MARINE_PROJECT_STATUS.md#future-scope--recommendations)

## 20. Glossary & Technical References

### Business and Maritime Terms

| Term | Meaning |
|---|---|
| **Manning / Crewing** | Supplying and managing qualified crew for vessels |
| **Deck Officer** | Navigating officer on a ship, for example Second Officer |
| **Rating** | Non-officer crew member |
| **STCW** | International Convention on Standards of Training, Certification and Watchkeeping for Seafarers |
| **CDC** | Continuous Discharge Certificate, a seafarer's identity and service record book |
| **MLC 2006** | Maritime Labour Convention, 2006. Sets seafarers' rights, including no recruitment fees charged to seafarers. |
| **SOLAS / MARPOL** | International conventions on Safety of Life at Sea and on prevention of pollution from ships |
| **P&I** | Protection & Indemnity insurance, covering shipowner third-party liabilities including crew |
| **LSA / FFA** | Life-Saving Appliances / Fire-Fighting Appliances |
| **Vessel Agency / Port Agency** | Local representation of a ship at port (clearance, supplies, crew changes) |
| **Flag State** | The country a ship is registered in, whose regulations it follows |
| **Freight Forwarding** | Arranging the transport of goods across carriers and modes |
| **Dredging** | Removing silt from river or canal beds to keep channels navigable |
| **Houseboat** | Inland tourist vessels, common in Alappuzha (Kerala) backwaters |
| **Kuttanad** | Region of Alappuzha district, Kerala, where the HQ is located |
| **GCC** | Gulf Cooperation Council region, the target of the Dubai expansion |
| **HSE** | Health, Safety and Environment |
| **ISO 9001:2015** | Quality management system standard (claimed in the Privacy Policy) |

### Technical Terms

| Term | Meaning |
|---|---|
| **Next.js App Router** | File-system routing under `src/app`, where each folder with `page.js` is a route |
| **Server Component** | A React component rendered on the server. The default in the App Router. |
| **Client Component** | A component marked `"use client"`. It runs in the browser and can use state and events. |
| **Metadata API** | `export const metadata`, which Next.js turns into `<title>` and `<meta>` tags |
| **JSON-LD** | Structured data (schema.org) embedded for search engines |
| **`next/image`** | Next.js image component with automatic resizing and format conversion |
| **`next/script`** | Next.js component for loading third-party scripts with a loading strategy |
| **Tailwind CSS** | Utility-first CSS framework. v4 is configured with `@theme` in CSS. |
| **wa.me link** | WhatsApp click-to-chat URL that opens a chat with an optional pre-filled message |
| **gtag.js** | Google Analytics tracking library |
| **Canonical URL** | The preferred URL for a page, used to avoid duplicate-content issues |
| **`NEXT_PUBLIC_*`** | Environment variables inlined into client-side code at build time |

### References

- Next.js documentation: https://nextjs.org/docs
- Tailwind CSS v4: https://tailwindcss.com/docs
- lucide-react: https://lucide.dev
- WhatsApp click-to-chat: `https://wa.me/<number>?text=<urlencoded text>` format (WhatsApp Help Center, "click to chat")
- schema.org Organization: https://schema.org/Organization
