# JJ Marine – API Documentation

> Part of the JJ Marine documentation set. Main index: [JJ_MARINE_COMPLETE_PROJECT_DOCUMENTATION.md](JJ_MARINE_COMPLETE_PROJECT_DOCUMENTATION.md)

## 1. Summary

**Application REST/GraphQL API: Not Found.**

The JJ Marine codebase defines **no API endpoints**. These were checked and none exist:

| Checked for | Result |
|---|---|
| `src/app/api/**` route handlers | Not present |
| `route.js` / `route.ts` files anywhere in `src/app` | Not present |
| Server Actions (`"use server"`) | Not present |
| `middleware.js` / `proxy.js` | Not present |
| Client-side `fetch` / axios / other HTTP calls | Not present |

[robots.js](../src/app/robots.js) disallows `/api/`, but nothing is served at that path.

This document therefore covers only the HTTP interfaces that exist: framework-generated metadata routes and outbound third-party URLs.

## 2. Framework-Generated Routes (Non-HTML)

### GET `/sitemap.xml`

| Item | Detail |
|---|---|
| Source | [src/app/sitemap.js](../src/app/sitemap.js) |
| Purpose | XML sitemap for search engines |
| Auth | None (public) |
| Request parameters | None |
| Response | XML `<urlset>` with 7 entries: `/`, `/about-us`, `/services`, `/careers`, `/contact-us`, `/privacy-policy`, `/terms-of-service`. Each entry has `lastModified` (generation time), `changeFrequency` and `priority`. |
| Base URL | `NEXT_PUBLIC_SITE_URL`, or `https://jjmarinelogistics.com` if unset |
| Related module | SEO (M11) |

### GET `/robots.txt`

| Item | Detail |
|---|---|
| Source | [src/app/robots.js](../src/app/robots.js) |
| Purpose | Crawler rules |
| Auth | None |
| Response | `User-Agent: *`, `Allow: /`, `Disallow: /api/`, `Disallow: /_next/`, `Sitemap: <baseUrl>/sitemap.xml` |

### GET `/icon.png`

Favicon served from [src/app/icon.png](../src/app/icon.png) through the Next.js file convention.

### GET `/jj-marine`

Server-side redirect to `/` ([src/app/jj-marine/page.js](../src/app/jj-marine/page.js)), using `redirect()` from `next/navigation`.

### GET `/_next/image?url=…&w=…&q=…`

The built-in Next.js image optimiser. It serves local `/images/*` files and remote images from `https://lh3.googleusercontent.com` (allowed in [next.config.mjs](../next.config.mjs)), converted to AVIF or WebP and cached for 1 year.

## 3. Outbound Integration URLs

These are links the browser opens. They are not APIs that the application calls.

### 3.1 WhatsApp click-to-chat – Job Application

| Item | Detail |
|---|---|
| URL | `https://wa.me/919947192482?text=<encoded message>` |
| Method | Browser navigation (`window.open`, new tab) |
| Triggered by | Careers form submit ([RecruitmentPortal.jsx:16-31](../src/app/careers/components/RecruitmentPortal.jsx#L16-L31)) |
| Auth | None. The visitor's own WhatsApp session is used. |
| Payload (the `text` parameter, before encoding) | See below |

```
*New Job Application from JJ Marine Careers*
---------------------------------------
*Name:* {fullName}
*Email:* {email}
*Phone:* {phone}
*Target Position:* {targetPosition}
*Experience:* {experience}
---------------------------------------
```

**Responses / errors:** the app receives none. If a pop-up blocker stops the new tab, nothing visible happens.

### 3.2 WhatsApp click-to-chat – Service Enquiry

| Item | Detail |
|---|---|
| URL | `https://wa.me/919947192482?text=<encoded message>` |
| Triggered by | Contact form submit ([ContactFormSection.jsx:15-29](../src/app/contact-us/components/ContactFormSection.jsx#L15-L29)) |

```
*New Enquiry from JJ Marine Website*
---------------------------------------
*Name:* {fullName}
*Organization:* {organization}
*Service Interest:* {serviceInterest}
*Message:* {message}
---------------------------------------
```

### 3.3 Other Outbound Links

| URL | Where | Purpose |
|---|---|---|
| `https://wa.me/919947192482` | Floating button in [site-footer.js](../src/components/site-footer.js) | Opens a WhatsApp chat with no pre-filled text |
| `mailto:info.hr@jjmarinelogistics.com` | Footer, Contact, legal pages | Email |
| `tel:+919947192482` | Footer, Contact, legal pages | Phone call |
| `https://www.googletagmanager.com/gtag/js?id={GA_ID}` | [layout.js](../src/app/layout.js) | Google Analytics script |
| `https://www.google.com/maps/embed?pb=…` | [ContactMapSection.jsx](../src/app/contact-us/components/ContactMapSection.jsx) | HQ map iframe |

## 4. Recommendation

If the company needs submissions stored or emailed, a future version could add a route handler or server action. One example would be `POST /api/applications` that saves the form to a database or sends an email. **This is a proposal only, not existing functionality.** See [JJ_MARINE_PROJECT_STATUS.md](JJ_MARINE_PROJECT_STATUS.md).
