# JJ Marine – Technical Architecture

> Part of the JJ Marine documentation set. Main index: [JJ_MARINE_COMPLETE_PROJECT_DOCUMENTATION.md](JJ_MARINE_COMPLETE_PROJECT_DOCUMENTATION.md)

## 1. Technology Stack

| Layer | Technology | Version (package.json / lockfile) | Evidence |
|---|---|---|---|
| Framework | Next.js (App Router) | 16.2.9 | [package.json](../package.json), `src/app/` |
| UI library | React / React DOM | 19.2.4 | [package.json](../package.json) |
| Language | JavaScript (ES modules, JSX). No TypeScript. | – | `.js` / `.jsx` files, [jsconfig.json](../jsconfig.json) |
| Styling | Tailwind CSS 4 through `@tailwindcss/postcss` | ^4 (4.3.0 in lockfile) | [postcss.config.mjs](../postcss.config.mjs), [globals.css](../src/app/globals.css) |
| Icons | lucide-react; react-icons (imported once, unused); custom inline SVG components | ^1.17.0 / ^5.6.0 | `src/**/icons.js` |
| Images | `next/image` (AVIF and WebP output) | – | [next.config.mjs](../next.config.mjs) |
| Linting | ESLint 9 with `eslint-config-next` (core-web-vitals) | ^9 / 16.2.9 | [eslint.config.mjs](../eslint.config.mjs) |
| State management | React local state (`useState`, `useEffect`) only. No Redux, Context or Zustand. | – | component files |
| API communication | **Not Applicable.** No `fetch` or axios calls. Forms hand off to WhatsApp deep links. | – | – |
| Backend | **Not Found.** No API routes, route handlers, server actions or middleware/proxy. | – | – |
| Database | **Not Found** | – | – |
| Authentication | **Not Found** | – | – |
| External integrations | WhatsApp (wa.me), Google Analytics (gtag.js), Google Maps embed, Google Search Console verification, `lh3.googleusercontent.com` image host | – | see the main doc § 12 |
| Hosting | Not configured in the repository. The production domain in code is `jjmarinelogistics.com`. `.gitignore` ignores `.vercel`, and the README is the default create-next-app text. | – | – |
| Runtime | Node.js >= 20.9.0 (required by Next 16.2.9) | – | `package-lock.json` |

## 2. Application Architecture

JJ Marine is a **frontend-only Next.js application**:

- Pages are **React Server Components** by default.
- Interactive pieces are **Client Components**, marked with `"use client"`.
- No route reads cookies, headers or dynamic data. Pages are therefore expected to be statically pre-rendered at build time. This has not been verified with a build; see the status doc.

```mermaid
flowchart LR
    V[Visitor browser] -->|HTTPS| N[Next.js server / host<br/>jjmarinelogistics.com]
    N -->|HTML, JS, CSS, optimised images| V
    V -->|gtag.js| GA[Google Analytics]
    V -->|iframe| GM[Google Maps]
    V -->|image request via /_next/image| N
    N -->|remote image fetch| GU[lh3.googleusercontent.com]
    V -->|Form submit opens new tab<br/>wa.me/919947192482?text=...| WA[WhatsApp]
    WA --> CO[JJ Marine staff<br/>WhatsApp inbox]
```

### 2.1 Directory Structure

```
jj-marine/
├── public/                         Static assets (logo, hero/section images, team photos)
│   └── images/ , images/team/
├── src/
│   ├── app/                        App Router: one folder per route
│   │   ├── layout.js               Root layout: metadata, JSON-LD, Google Analytics
│   │   ├── page.js                 "/" Home
│   │   ├── globals.css             Tailwind import, design tokens, animations
│   │   ├── icon.png                Favicon (file convention)
│   │   ├── sitemap.js / robots.js  SEO file conventions
│   │   ├── about/page.js           "/about" alias of About Us
│   │   ├── about-us/               "/about-us" + components/
│   │   ├── services/               "/services" + components/
│   │   ├── careers/                "/careers" + components/
│   │   ├── contact-us/             "/contact-us" + components/
│   │   ├── privacy-policy/page.js
│   │   ├── terms-of-service/page.js
│   │   └── jj-marine/              "/jj-marine" redirects to "/" (contains legacy components)
│   └── components/                 Shared: header, footer, home sections, icons
├── next.config.mjs, postcss.config.mjs, eslint.config.mjs, jsconfig.json
└── package.json, package-lock.json
```

Path alias: `@/*` resolves to `./src/*` ([jsconfig.json](../jsconfig.json)).

### 2.2 Routes

| Route | Page file | Rendering | Client components on page |
|---|---|---|---|
| `/` | [src/app/page.js](../src/app/page.js) | Server (static) | Header, Footer, DirectorsMessage, ServicesSection |
| `/about-us` | [src/app/about-us/page.js](../src/app/about-us/page.js) | Server (static) | DubaiExpansionModal, AboutHero, MissionVision, Leadership, Header, Footer |
| `/about` | [src/app/about/page.js](../src/app/about/page.js) | Re-export of `/about-us` | same as `/about-us` |
| `/services` | [src/app/services/page.js](../src/app/services/page.js) | Server (static) | Header, Footer. All service sections are server components. |
| `/careers` | [src/app/careers/page.js](../src/app/careers/page.js) | Server (static) | CareersHero, CareerPortal (form), PillarsExcellence, Header, Footer |
| `/contact-us` | [src/app/contact-us/page.js](../src/app/contact-us/page.js) | Server (static) | ContactFormSection, ContactMapSection, Header, Footer |
| `/privacy-policy` | [page.js](../src/app/privacy-policy/page.js) | Server (static) | Header, Footer |
| `/terms-of-service` | [page.js](../src/app/terms-of-service/page.js) | Server (static) | Header, Footer |
| `/jj-marine` | [page.js](../src/app/jj-marine/page.js) | Server redirect to `/` | – |
| `/sitemap.xml` | [sitemap.js](../src/app/sitemap.js) | Metadata route | – |
| `/robots.txt` | [robots.js](../src/app/robots.js) | Metadata route | – |
| `/icon.png` | [src/app/icon.png](../src/app/icon.png) | Favicon convention | – |

No custom `not-found.js`, `error.js` or `loading.js` files exist, so Next.js default pages handle 404s and errors.

### 2.3 Component Hierarchy

```mermaid
flowchart TD
    RL[RootLayout<br/>layout.js] --> P1[Home /]
    RL --> P2[About Us /about-us]
    RL --> P3[Services /services]
    RL --> P4[Careers /careers]
    RL --> P5[Contact /contact-us]
    RL --> P6[Privacy / Terms]

    P1 --> H[SiteHeader]
    P1 --> HS[HeroSection] & AS[AboutSection] & DM[DirectorsMessageSection] & SS[ServicesSection]
    P1 --> F[SiteFooter]

    P2 --> DXM[DubaiExpansionModal] & AH[AboutHero] & MV[MissionVisionSection] & LS[LeadershipSection]
    P3 --> SH[Services HeroSection] & HF[HeroFeatureSection] & MC[MultiCardGrid] & TS[TrainingSection]
    P4 --> CH[CareersHero] & CP[CareerPortal form] & PE[PillarsExcellence]
    P5 --> IS[IndustriesSection] & CF[ContactFormSection form] & CM[ContactMapSection]
```

Every page except the redirect renders `SiteHeader` and `SiteFooter` itself; they are not part of the root layout.

## 3. Frontend Details

### 3.1 Reusable UI Elements

| Element | Location | Reused where |
|---|---|---|
| `SiteHeader` | [src/components/site-header.js](../src/components/site-header.js) | All pages |
| `SiteFooter` (includes the floating WhatsApp button) | [src/components/site-footer.js](../src/components/site-footer.js) | All pages |
| SVG icon components | [src/components/icons.js](../src/components/icons.js), [services/components/icons.js](../src/app/services/components/icons.js) | Home, Services |
| `HighlightCard` | inside [hero-section.js](../src/components/hero-section.js) | Home hero |
| `ServiceCard` | inside [services-section.js](../src/components/services-section.js) | Home services accordion |
| `FeatureItem`, `ListIconItem` | inside Services components | Services page |

Content is mostly hard-coded in JSX. Some sections are driven by local data arrays: `services`, `milestones`, `teamMembers`, `industries` and `highlights`.

### 3.2 State Management

All state is local component state. Nothing is shared globally or persisted, and no `localStorage` is used.

| Component | State | Purpose |
|---|---|---|
| SiteHeader | `isDrawerOpen` | Mobile drawer and body scroll lock |
| SiteFooter | `copied` | "Link Copied!" tooltip (2 s) |
| ServicesSection | `openIndex` | Single-open accordion |
| DirectorsMessageSection | `isExpanded` | Read More / Read Less |
| DubaiExpansionModal | `isOpen`, `progress` | 400 ms delayed open, 5 s countdown |
| CareerPortal | `fullName`, `email`, `phone`, `targetPosition`, `experience` | Controlled form inputs |
| ContactFormSection | `fullName`, `organization`, `serviceInterest`, `message` | Controlled form inputs |

### 3.3 Form Handling and Validation

- Both forms are **controlled React forms** with an `onSubmit` handler that calls `e.preventDefault()`.
- Validation uses **native HTML5 constraints only**: `required` and `type="email"`. There is no custom validation, phone-format check, length limit or sanitisation.
- User input is passed through `encodeURIComponent` before it goes into the WhatsApp URL, so it cannot break the URL.
- `window.open(url, "_blank", "noopener,noreferrer")` opens WhatsApp in a new tab. Pop-up blockers may stop it.
- There is no success message, loading state or form reset.

### 3.4 Loading and Error States

Not implemented beyond the framework defaults. There are no `loading.js` or `error.js` boundaries, no custom 404 page and no image fallbacks. The pages are static, so they need no data-loading states.

### 3.5 Responsive Design

- Tailwind breakpoints are used throughout (`md:`, `lg:`, `sm:`).
- The header is 72 px tall on mobile and 84 px on desktop. Pages offset their content with `pt-[72px] md:pt-[84px]`.
- Mobile navigation uses a slide-in drawer 280 px wide (max 85 vw).
- `next/image` `sizes` attributes are set for responsive image delivery.
- Page wrappers use `overflow-x-hidden` to prevent horizontal scrolling.

### 3.6 Performance Configuration ([next.config.mjs](../next.config.mjs))

- `reactStrictMode: true` and `compress: true`.
- Image formats are AVIF and WebP, with `minimumCacheTTL` of 1 year.
- Custom `deviceSizes` and `imageSizes` are set.
- `remotePatterns` allows only `https://lh3.googleusercontent.com`.
- Above-the-fold images use `priority`. The map iframe uses `loading="lazy"`. Google Analytics loads `afterInteractive`.

## 4. Backend Architecture

**Not Applicable.** The repository contains:

- no `src/app/api` route handlers,
- no `route.js` files,
- no server actions (`"use server"`),
- no `middleware.js` or `proxy.js`,
- no services, models or controllers.

The only server-side logic is Next.js rendering, generating metadata, the sitemap and robots files, and the `/jj-marine` redirect.

## 5. Security and Authentication

| Topic | Status in JJ Marine |
|---|---|
| Authentication / login | **Not Found.** All pages are public. |
| Sessions / tokens / cookies | **Not Found** in application code. Google Analytics sets its own cookies. |
| Password handling | Not Applicable |
| Role-based authorisation / protected routes | Not Applicable |
| Input validation | HTML5 `required` / `type=email` only. Input is URL-encoded before being placed in the WhatsApp link. No input reaches a server. |
| XSS surface | Form values are rendered nowhere. The only `dangerouslySetInnerHTML` is the static JSON-LD built from constants in `layout.js`. |
| API security | Not Applicable (no APIs) |
| External links | `target="_blank"` links use `rel="noopener noreferrer"` |
| Security headers / CSP | **Not configured.** No `headers()` in `next.config.mjs` and no middleware. |
| Environment secrets | Not needed. The only env vars are public `NEXT_PUBLIC_*` values (site URL, GA ID, Search Console verification token). `.env*` files are git-ignored, and none are present in the workspace. |
| Hard-coded values | `layout.js` contains a fallback Google Search Console verification token. It is not a secret, because it is published in page HTML by design. |
| Data privacy | The site stores no personal data. Form contents go to WhatsApp (Meta) only when the visitor chooses to send them. |

## 6. Error Handling

- Framework defaults apply for 404s and runtime errors.
- The clipboard copy in the footer has no `.catch()`. If the Clipboard API is unavailable, for example on insecure origins, nothing happens and an unhandled promise rejection is logged.
- If WhatsApp fails to open (pop-up blocked), the user gets no feedback.

## 7. UI/UX & Design System

### 7.1 Colour Tokens ([globals.css](../src/app/globals.css) `@theme inline`)

| Token | Value | Usage |
|---|---|---|
| `marine-primary` | `#0f3d3e` | Main brand teal: text, dark sections, theme colour |
| `marine-secondary` | `#1e6f5c` | Secondary green-teal, gradients |
| `marine-gold` | `#d4af37` | Accent: active nav, CTAs, highlights |
| `marine-gold-soft` | `#eed27e` | Gold gradient end |
| `marine-surface` | `#f8f9fa` | Page background |
| `marine-panel` | `#dae0dc` | Panels |
| `marine-panel-deep` | `#0d4a43` | Deep panels |
| `marine-text` | `#314342` | Body text |
| `marine-border` | `rgba(255,255,255,0.2)` | Borders on dark backgrounds |

Many components also use raw hex values (for example `#f0f4f4`, `#1e292b`, `#0a2728`, `#165647`) instead of tokens.

### 7.2 Typography

- `--font-display`: Montserrat → Trebuchet MS → Segoe UI → sans-serif. Used for headings (`.font-display`).
- `--font-body` / `--font-sans`: Inter → Segoe UI → Arial. Used for body text (`.font-body`).
- No web font is actually loaded: there is no `next/font` and no Google Fonts `<link>`. Fonts fall back to system fonts unless installed locally.

### 7.3 Utility Classes and Animations

| Class | Effect |
|---|---|
| `.animate-float` | 4 s vertical float (hero highlight cards, careers panels) |
| `.animate-fadeIn`, `.animate-scaleUp` | Modal entrance |
| `.glass-card` | Frosted translucent white card |
| `.horizon-gradient` | Teal 135° gradient |
| `.gold-gradient` | Gold horizontal gradient |
| `.service-module`, `.service-expand-btn` | Hover lift and gold underline |

`html { scroll-behavior: smooth }` makes in-page anchor scrolling smooth.

### 7.4 Component Patterns

- **Cards:** rounded (`rounded-2xl` and larger), white or glass background, shadow, hover lift. Used for services, team, industries and legal sections.
- **Buttons:** gold-gradient primary CTAs; outline or white secondary buttons; rounded-full or rounded-lg.
- **Modals:** one modal, the Dubai expansion announcement.
- **Forms:** two forms. Labelled inputs, a select with a custom ▼ indicator, and radio pills on Careers.
- **Tables:** none in the UI.
- **Dark mode:** `globals.css` changes `--background` and `--foreground` under `prefers-color-scheme: dark`. Every page sets its own light background, so the site always renders in light mode.

### 7.5 Navigation Structure

```mermaid
flowchart TD
    Home["/ Home"] --> About["/about-us"]
    Home --> Services["/services"]
    Home --> Careers["/careers"]
    Home --> Contact["/contact-us"]
    Footer["Footer (all pages)"] --> Privacy["/privacy-policy"]
    Footer --> Terms["/terms-of-service"]
    Footer --> Services
    Footer --> WA["WhatsApp chat"]
    Home -- "Apply for Jobs / Apply Now" --> Careers
    Home -- "Request &lt;Service&gt;" --> Contact
    AboutAlias["/about"] -. same page .-> About
    Legacy["/jj-marine"] -. redirect .-> Home
```
