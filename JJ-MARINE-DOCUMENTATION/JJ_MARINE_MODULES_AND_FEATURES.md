# JJ Marine – Modules and Features

> Part of the JJ Marine documentation set. Main index: [JJ_MARINE_COMPLETE_PROJECT_DOCUMENTATION.md](JJ_MARINE_COMPLETE_PROJECT_DOCUMENTATION.md)

Every module below was checked against the source code. The site has no backend, so for every module:

- **Admin interactions:** Not Applicable (no admin panel exists).
- **API connections:** None, unless the module says otherwise.
- **Database interactions:** None.

Status legend: ✅ Complete · ⚠️ Partially complete (has non-functional elements or defects) · 💤 Present but not used.

---

## Module Summary

| # | Module | Route / location | Status |
|---|---|---|---|
| M1 | Global Layout, SEO & Analytics | [src/app/layout.js](../src/app/layout.js) | ⚠️ |
| M2 | Site Header & Navigation | [src/components/site-header.js](../src/components/site-header.js) | ✅ |
| M3 | Site Footer & WhatsApp Button | [src/components/site-footer.js](../src/components/site-footer.js) | ⚠️ |
| M4 | Home Page | `/` – [src/app/page.js](../src/app/page.js) | ✅ |
| M5 | About Us Page | `/about-us` – [src/app/about-us/page.js](../src/app/about-us/page.js) | ✅ |
| M6 | Dubai Expansion Announcement | [DubaiExpansionModal.jsx](../src/app/about-us/components/DubaiExpansionModal.jsx) | ✅ |
| M7 | Services Page | `/services` – [src/app/services/page.js](../src/app/services/page.js) | ⚠️ |
| M8 | Careers & Job Application Portal | `/careers` – [src/app/careers/page.js](../src/app/careers/page.js) | ⚠️ |
| M9 | Contact Us & Service Enquiry | `/contact-us` – [src/app/contact-us/page.js](../src/app/contact-us/page.js) | ✅ |
| M10 | Legal Pages (Privacy, Terms) | `/privacy-policy`, `/terms-of-service` | ✅ |
| M11 | Sitemap & Robots | [src/app/sitemap.js](../src/app/sitemap.js), [src/app/robots.js](../src/app/robots.js) | ✅ |
| M12 | Route Aliases & Redirects | `/about`, `/jj-marine` | ✅ |
| M13 | Icon Libraries | [src/components/icons.js](../src/components/icons.js), [src/app/services/components/icons.js](../src/app/services/components/icons.js) | ✅ |
| M14 | Design System (global CSS) | [src/app/globals.css](../src/app/globals.css) | ✅ |
| M15 | Legacy / unused components | several files, listed below | 💤 |

---

## M1 – Global Layout, SEO & Analytics

- **Purpose:** The root HTML shell that every page shares. It holds the site-wide SEO metadata and the analytics script.
- **File:** [src/app/layout.js](../src/app/layout.js)
- **Functionality:**
  - Default and template page titles (`%s | JJ Marine Logistics & HR Solutions`), description and keywords.
  - Open Graph and Twitter card metadata. Both use `/images/hero.png`.
  - Robots directives (index/follow, large image previews).
  - Google Search Console verification meta tag. The value comes from the env var `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, with a hard-coded fallback.
  - Viewport and theme colour `#0f3d3e`.
  - JSON-LD `@graph` with `Organization` (name, logo, email, phone, founder, postal address) and `WebSite` entries.
  - Preconnect hints for Google Fonts and a DNS prefetch for Google Analytics.
  - Google Analytics (gtag.js) loaded with `next/script` using `strategy="afterInteractive"`.
- **Business logic:** `siteUrl` defaults to `https://jjmarinelogistics.com` when `NEXT_PUBLIC_SITE_URL` is not set.
- **Issue (⚠️):** `NEXT_PUBLIC_GA_ID` falls back to the placeholder `G-MEASUREMENT_ID`. If the variable is not set in production, analytics loads with an invalid ID and records nothing.
- **Note:** The `<head>` preconnects to Google Fonts, but no font stylesheet is loaded. The CSS asks for "Montserrat" and "Inter" and falls back to system fonts unless those fonts are installed locally.

## M2 – Site Header & Navigation

- **File:** [src/components/site-header.js](../src/components/site-header.js) (client component)
- **Used on:** all 7 pages.
- **Functionality:**
  - Fixed, translucent header with the logo and the "JJ Marine / Logistics & HR Solutions Pvt. Ltd." wordmark. The logo links to `/`.
  - Nav items: Home, About Us, Services, Careers, Contact Us.
  - Active-link highlighting through `usePathname()`. The active item gets a gold underline.
  - "Apply Now" button that links to `/careers`. It shows on desktop only (`hidden md:inline-flex`).
  - Mobile: a hamburger button opens a right-side drawer with a backdrop. Body scrolling is locked while the drawer is open (`useEffect`). The drawer closes when you tap a link or the backdrop.
- **State:** `isDrawerOpen` (local `useState`).
- **Note:** The mobile drawer has no "Apply Now" button. Mobile users reach the form through the "Careers" nav item.

## M3 – Site Footer & WhatsApp Button

- **File:** [src/components/site-footer.js](../src/components/site-footer.js) (client component)
- **Functionality:**
  - Brand block with a tagline and two buttons: **Copy website link**, which uses `navigator.clipboard` and shows "Link Copied!" for 2 seconds, and **Email** (`mailto:`).
  - **Services** link list with 7 links to `/services#<anchor>`.
  - **Contact** block: address, phone (`tel:`), email (`mailto:`) and website link.
  - Bottom bar: © 2026 notice (hard-coded) with links to the Privacy Policy and Terms of Service.
  - **Floating WhatsApp button** that links to `https://wa.me/919947192482` in a new tab. It renders as part of the footer, so it appears on every page.
- **Issue (⚠️):** Only 3 of the 7 anchors exist on `/services`: `#marine-logistics`, `#hr-solutions` and `#student-placements`. These 4 links open the top of the Services page instead of a section: `#marine-recruitment`, `#houseboat-services`, `#dredging-support` and `#seafarers-insurance`.

## M4 – Home Page (`/`)

Composition in [src/app/page.js](../src/app/page.js): Header → Hero → About → Director's Message → Services → Footer.

| Section | File | Content and behaviour |
|---|---|---|
| Hero | [src/components/hero-section.js](../src/components/hero-section.js) | Full-width background (`hero.png`), headline, CTAs **Apply for Jobs** (`/careers`), **Request Services** (`/services`) and **Contact Us** (`/contact-us`), a shipping image and two floating highlight cards ("Leadership – Active Officer Expertise", "End-to-End – Crewing & Logistics") |
| About | [src/components/about-section.js](../src/components/about-section.js) | HQ image card, "Navigating Your Success With JJ Marine", 3-step timeline (Inception → Global Expansion → Industry Leadership), link to `/about-us` |
| Director's Message | [src/components/directors-message-section.js](../src/components/directors-message-section.js) | Portrait and profile of Jobin Joseph (Managing Director and Founder; Second Officer, tanker fleet, Synergy Marine Group). The letter has a **Read More / Read Less** toggle (`isExpanded` state) and a sign-off. |
| Services accordion | [src/components/services-section.js](../src/components/services-section.js) | 7 service cards from a `services` data array. Clicking a card expands it to show 3 sub-services and a "Request <Service> →" link to `/contact-us`. Only one card is open at a time (`openIndex` state). Ends with an "Explore All Services & Solutions" link to `/services`. |

Content defects: the Director's Message has text errors. The subtitle contains "commitment to Customers and clients mathy not seafarers" (line 28), and the body contains "dependanble" (line 110).

## M5 – About Us Page (`/about-us`)

Composition in [src/app/about-us/page.js](../src/app/about-us/page.js): Dubai Modal → Header → AboutHero → Mission/Vision → Leadership → Footer.

| Section | File | Content |
|---|---|---|
| AboutHero | [AboutHero.jsx](../src/app/about-us/components/AboutHero.jsx) | Heading, intro, three metric tiles ("100% Compliance & Integrity", "Global Fleet Reach", "24/7 Operations Support"), hero image with a "Trusted Partner" quote |
| Mission & Vision | [MissionVisionSection.jsx](../src/app/about-us/components/MissionVisionSection.jsx) | Mission statement (marine logistics, manpower recruitment, HR support, visa assistance, travel solutions), four value pillars (Professionalism, Integrity, Customer Satisfaction, Dependability), "Our Core Commitment" card |
| Leadership | [LeadershipSection.jsx](../src/app/about-us/components/LeadershipSection.jsx) | Data-driven grid of 5 team members, listed below. The founder card has a gold border. Members flagged `isAvatar` show a generic user icon instead of a photo. |

Leadership data (from the `teamMembers` array):

| Name | Role | Display |
|---|---|---|
| Jobin Joseph | Founder & Managing Director (Operation Head) | Photo |
| Manu Murugan | Marine Head | Photo |
| Capt. Sooraj Andiyan | Logistics Head | Photo |
| Nishanth M | Marine Manager | Photo |
| Dr. Juby Jobin | HR and Accounts Head | Avatar icon (`isAvatar`) |

## M6 – Dubai Expansion Announcement

- **File:** [src/app/about-us/components/DubaiExpansionModal.jsx](../src/app/about-us/components/DubaiExpansionModal.jsx). It is rendered only on `/about-us` and `/about`.
- **Behaviour:**
  1. Opens 400 ms after the page loads.
  2. A progress bar counts down over 5 seconds, updating every 50 ms. The modal closes automatically when it reaches zero.
  3. The user can close it early with the X button or by clicking the backdrop.
  4. It shows again on every visit. There is no "seen" flag in storage.
- **Content:** "Expanding Soon to Dubai, UAE", GCC regional expansion statement, badges "Dubai Hub" and "GCC Region".
- An inline banner version, [DubaiExpansionBanner.jsx](../src/app/about-us/components/DubaiExpansionBanner.jsx), exists but is **not used** (M15).

## M7 – Services Page (`/services`)

Composition in [src/app/services/page.js](../src/app/services/page.js): Header → Hero → (HeroFeature, MultiCardGrid, Training) → Footer.

| Section | File | Anchor | Content |
|---|---|---|---|
| Hero | [hero-section.js](../src/app/services/components/hero-section.js) | – | "World-Class Maritime Solutions & Excellence" over `service.png` |
| Marine Logistics | [hero-feature-section.js](../src/app/services/components/hero-feature-section.js) | `#marine-logistics` | 6 features: Export/Import, Freight Forwarding, Customs Clearance, Vessel Agency, Weather & Route Advisory, Spare Parts Delivery. The image is loaded from `lh3.googleusercontent.com`. |
| Corporate HR Solutions | [multi-card-grid.js](../src/app/services/components/multi-card-grid.js) | `#hr-solutions` | Executive Staffing, Managed Payroll, Temporary Staffing, HR Consulting, Visa & Travel Assistance |
| Crewing quote | same file | – | Image (`Maritime.png`) with a quote block |
| Student Placements | same file | `#student-placements` | Global Internships, Campus Placements, Interview Training |
| Overseas Placements | same file | – | Gulf Region, European Union, Singapore, Australia, Canada |
| Training & Career Development | [training-section.js](../src/app/services/components/training-section.js) | – | Career Counseling, Soft Skills, Leadership |
| Why Partners Choose JJ Marine | [why-partners-section.js](../src/app/services/components/why-partners-section.js) | – | **Imported but commented out** in `page.js`, so it is not rendered |

**Issues (⚠️):**

- These buttons have no click handler or link, so they do nothing:
  - "Consult Our Experts" ([multi-card-grid.js:50](../src/app/services/components/multi-card-grid.js#L50))
  - "Start Your Growth Journey" ([training-section.js:54](../src/app/services/components/training-section.js#L54))
- The "Explore Global Opportunities" label and the Student Placements item rows are not links.
- Marine Recruitment, Houseboat, Dredging and Insurance appear on the home page and in the footer, but this page has no sections for them.
- The Marine Logistics image depends on an external Google-hosted URL. If that URL is removed, the image breaks.

## M8 – Careers & Job Application Portal (`/careers`)

Composition in [src/app/careers/page.js](../src/app/careers/page.js): Header → CareersHero → Recruitment Portal → Pillars of Excellence → Footer.

| Section | File | Content |
|---|---|---|
| CareersHero | [CareersHero.jsx](../src/app/careers/components/CareersHero.jsx) | "Navigating Careers Across the Horizon", world map with floating Canada, Singapore and India HQ panels |
| Elite Career Portal (form) | [RecruitmentPortal.jsx](../src/app/careers/components/RecruitmentPortal.jsx) (exports `CareerPortal`) | Job application form and a "Why JJ Marine?" panel |
| Pillars of Excellence | [PillarsExcellence.jsx](../src/app/careers/components/PillarsExcellence.jsx) | 4 cards: Experienced Team, Global Network, 100% Compliance, Swift Placement |

**Application form fields:**

| Field | Input type | Required | Default / options |
|---|---|---|---|
| Full Name | `text` | Yes | – |
| Email Address | `email` | Yes (browser email-format check) | – |
| Phone Number | `tel` | Yes (no format check) | – |
| Target Position | `select` | – | Deck Officer (default), Marine Engineer, Logistics Coordinator, Fleet Manager, HSE Supervisor |
| Years of Experience | `radio` | – | 1-3 Years (default), 4-7 Years, 8+ Years |

**Submit logic (`handleSubmit`, lines 16-31):**

1. Calls `preventDefault()` so the page does not reload.
2. Builds a formatted message headed "New Job Application from JJ Marine Careers".
3. URL-encodes the message.
4. Opens `https://wa.me/919947192482?text=…` in a new tab.

Nothing is stored. The application is sent only if the candidate presses Send in WhatsApp. The form is not cleared afterwards. Git history shows the CV upload field was deliberately removed (commit `4a303fb`).

**Issues (⚠️):**

- The hero buttons "Explore Global Openings" and "Our Reach" have no action.
- The hero badge reads "Global Operations 2024".
- Marketing claims are not backed by any implementation: "offices in 6 countries" and "optimized matching algorithms".
- `Image` is imported in `RecruitmentPortal.jsx` but never used.

## M9 – Contact Us & Service Enquiry (`/contact-us`)

Composition in [src/app/contact-us/page.js](../src/app/contact-us/page.js): Header → Industries → Enquiry Form + Testimonials → Map/Contact → Footer.

| Section | File | Content |
|---|---|---|
| Industries We Serve | [IndustriesSection.jsx](../src/app/contact-us/components/IndustriesSection.jsx) | 12 industry cards from a data array |
| Consult Our Experts (form) | [ContactFormSection.jsx](../src/app/contact-us/components/ContactFormSection.jsx) | Enquiry form and 2 anonymous testimonials |
| Connect With Us | [ContactMapSection.jsx](../src/app/contact-us/components/ContactMapSection.jsx) | HQ address, phone, email and an embedded Google Maps iframe (E4 Tower), labelled "Active 24/7 Operations" |

The 12 industries are: Shipping; Marine & Offshore; Tourism & Houseboat Assistance; River & Canal Dredging Support; Logistics & Transportation; Oil & Gas; Construction; Hospitality; Healthcare; Information Technology; Manufacturing; Education.

**Enquiry form fields:**

| Field | Type | Required | Options |
|---|---|---|---|
| Full Name | `text` | Yes | – |
| Organization | `text` | Yes | – |
| Service Interest | `select` | – | The same 12 industries as above (default "Shipping") |
| Message | `textarea` | Yes | – |

**Submit logic:** the same WhatsApp hand-off as M8, with the header "New Enquiry from JJ Marine Website" (lines 15-29).

**Notes:**

- The form does not collect an email address or phone number. The company replies to the sender's WhatsApp number.
- There are unused imports: `Image`, `ChevronLeft` and `ChevronRight` in ContactFormSection, and `FaLinkedin` and `FaTwitter` in ContactMapSection.

## M10 – Legal Pages

| Page | File | Content |
|---|---|---|
| Privacy Policy | [src/app/privacy-policy/page.js](../src/app/privacy-policy/page.js) | Effective July 30, 2026. Data collected, how it is used, protection, third-party sharing, privacy contact. States MLC 2006 and ISO 9001:2015 compliance. |
| Terms of Service | [src/app/terms-of-service/page.js](../src/app/terms-of-service/page.js) | Last updated July 30, 2026. Scope, candidate and client obligations, limitation of liability, governing law (India, courts in Kerala), contact. |

Both pages are static server components with icon cards (lucide-react).

**Note:** The privacy policy lists documents the website does not collect, such as passport, CDC and STCW certificates. These are collected through the company's offline processes, not the site.

## M11 – Sitemap & Robots

- [sitemap.js](../src/app/sitemap.js) serves `/sitemap.xml` with 7 URLs:
  - `/`: weekly, priority 1.0.
  - `/about-us`, `/services`, `/careers` and `/contact-us`: priority 0.8. `/careers` changes weekly; the others monthly.
  - `/privacy-policy` and `/terms-of-service`: yearly, priority 0.4.
  - `lastModified` is the build or request time.
- [robots.js](../src/app/robots.js) serves `/robots.txt`. It allows `/`, disallows `/api/` and `/_next/`, and points to the sitemap.
- Note: `/api/` is disallowed but no API exists. Disallowing `/_next/` can stop crawlers from fetching the CSS and JS they need to render pages.

## M12 – Route Aliases & Redirects

| Route | File | Behaviour |
|---|---|---|
| `/about` | [src/app/about/page.js](../src/app/about/page.js) | Re-exports the About Us page component with its own metadata. It has **no canonical tag** and is not in the sitemap, so it duplicates `/about-us`. |
| `/jj-marine` | [src/app/jj-marine/page.js](../src/app/jj-marine/page.js) | Server-side `redirect("/")` |

## M13 – Icon Libraries

- [src/components/icons.js](../src/components/icons.js) contains hand-written SVG icon components used by the home page, header and footer, for example `AnchorIcon`, `SailIcon`, `WhatsAppIcon` and `ChevronDownIcon`.
- [src/app/services/components/icons.js](../src/app/services/components/icons.js) contains a separate SVG set for the Services page, for example `FreightIcon`, `ImportExportIcon` and `SparePartsIcon`.
- Third-party icons:
  - `lucide-react` is used on the About Us, Careers, Contact, legal pages and in the header.
  - `react-icons` is imported in one place only, and that import is unused.

## M14 – Design System

See [JJ_MARINE_TECHNICAL_ARCHITECTURE.md § Design System](JJ_MARINE_TECHNICAL_ARCHITECTURE.md#7-uiux--design-system).

## M15 – Legacy / Unused Components (💤)

These files exist but are not rendered by any route:

| File(s) | Notes |
|---|---|
| `src/app/jj-marine/components/*` (6 files) | Older copies of the home-page components. 4 are identical to `src/components/*`. The header and footer differ: older footer links point to `/contact-us` for "Cookie Policy" and "Global Compliance". The `/jj-marine` route only redirects. |
| [src/app/services/components/site-header.js](../src/app/services/components/site-header.js), [site-footer.js](../src/app/services/components/site-footer.js) | Older Services-page-specific header and footer |
| [feature-card.js](../src/app/services/components/feature-card.js), [section-shell.js](../src/app/services/components/section-shell.js) | Generic helpers that are never imported |
| [why-partners-section.js](../src/app/services/components/why-partners-section.js) | Imported, but its use is commented out |
| [IndustryCard.jsx](../src/app/contact-us/components/IndustryCard.jsx) | Never imported |
| [DubaiExpansionBanner.jsx](../src/app/about-us/components/DubaiExpansionBanner.jsx) | Never imported |
| Unused images in `public/images` | `captain.jpg`, `client1.jpg`, `client2.jpg`, `directors_message.jpg`, `healthcare.jpg`, `kochi-map.jpg`, `logo-favicon.jpg`, `offshore.jpg`, `tech.jpg` |
| Unused images in `public/images/team` | `captain_sooraj.jpeg`, `founder.jpg`, `founder.png`, `it_manager.png`, `jobin_joseph_studio.png`, `jobin_officer.jpg`, `logistics_head.png`, `marine_head.png`, `sooraj_andiyan.jpg` |
| Unused images in `public/` root | Default Next.js template SVGs: `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg` |
