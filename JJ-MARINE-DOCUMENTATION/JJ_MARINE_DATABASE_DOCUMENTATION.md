# JJ Marine – Database Documentation

> Part of the JJ Marine documentation set. Main index: [JJ_MARINE_COMPLETE_PROJECT_DOCUMENTATION.md](JJ_MARINE_COMPLETE_PROJECT_DOCUMENTATION.md)

## 1. Database Technology

**Not Found.** JJ Marine does not use a database. These were checked:

- No database client or ORM in [package.json](../package.json): no Prisma, Mongoose, Drizzle, Sequelize, `pg`, `mysql2`, Firebase or Supabase.
- No schema, migration or model files.
- No connection strings or database environment variables.
- No browser persistence: `localStorage`, `sessionStorage`, IndexedDB and cookies are not used by application code.

So there are **no tables, collections, primary or foreign keys, relationships or ER diagram** to document.

## 2. Where Data Lives Today

All content is **hard-coded in source files**. The table below lists the in-code data structures that act as the site's content store.

| Data set | File | Shape (fields) | Records |
|---|---|---|---|
| Navigation items | [site-header.js](../src/components/site-header.js) | `{ label, href }` | 5 |
| Home hero highlights | [hero-section.js](../src/components/hero-section.js) | `{ icon, title, label, delay }` | 2 |
| Company milestones | [about-section.js](../src/components/about-section.js) | `{ step, title, text }` | 3 |
| Services (home accordion) | [services-section.js](../src/components/services-section.js) | `{ title, summary, icon, iconShell, details: [{ title, text }] }` | 7 services × 3 details |
| Leadership team | [LeadershipSection.jsx](../src/app/about-us/components/LeadershipSection.jsx) | `{ name, role, subRole, image, objectPosition?, bio, isFounder?, isAvatar?, initials? }` | 6 |
| Industries served | [IndustriesSection.jsx](../src/app/contact-us/components/IndustriesSection.jsx) | `{ title, description, icon }` | 12 |
| Career form options | [RecruitmentPortal.jsx](../src/app/careers/components/RecruitmentPortal.jsx) | Position list (5), experience bands (3) | – |
| Enquiry form options | [ContactFormSection.jsx](../src/app/contact-us/components/ContactFormSection.jsx) | Service Interest list (12) | – |
| Sitemap entries | [sitemap.js](../src/app/sitemap.js) | `{ url, lastModified, changeFrequency, priority }` | 7 |
| Organisation schema | [layout.js](../src/app/layout.js) | JSON-LD Organization and WebSite | 2 |

Updating any content requires a code change and a redeploy.

## 3. Data Flow of User Submissions

```mermaid
flowchart LR
    U[Visitor fills form] --> S[React component state<br/>in browser memory]
    S -->|submit| M[Formatted text message<br/>encodeURIComponent]
    M --> W[wa.me deep link<br/>opens in new tab]
    W -->|visitor presses Send| I[JJ Marine WhatsApp<br/>+91 99471 92482]
    S -.->|page closed| X[Data discarded]
```

User data exists only in browser memory until the visitor sends it in WhatsApp. After that, it lives only in the company's WhatsApp chat history. The website keeps no record.

## 4. Implications

- There is no searchable record of applications or enquiries, and no reporting.
- There is no audit trail or consent record to support the Privacy Policy's statements.
- Leads that are not sent in WhatsApp are lost.

A future database design, if wanted, is a recommendation only. See [JJ_MARINE_PROJECT_STATUS.md](JJ_MARINE_PROJECT_STATUS.md#future-scope--recommendations).
