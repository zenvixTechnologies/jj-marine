# JJ Marine – Project Overview

> Part of the JJ Marine documentation set. Main index: [JJ_MARINE_COMPLETE_PROJECT_DOCUMENTATION.md](JJ_MARINE_COMPLETE_PROJECT_DOCUMENTATION.md)

| Item | Value |
|---|---|
| Project name | `jj-marine` (see [package.json](../package.json)) |
| Product | Official corporate website of **JJ Marine Logistics & HR Solutions Pvt. Ltd.** |
| Production domain (from code) | `https://jjmarinelogistics.com` ([src/app/layout.js](../src/app/layout.js)) |
| Application type | Public, informational marketing website. Lead capture goes through WhatsApp. |
| Framework | Next.js 16.2.9 (App Router), React 19.2.4, Tailwind CSS 4 |
| Backend / database | **None.** No API routes, server actions, database or authentication exist. |
| Source repository | Git remote `zenvixTechnologies/jj-marine` on GitHub |
| Development period (git history) | 2026-06-11 (initial commit) to 2026-09-09 (latest commit), 23 commits |
| Documentation date | 2026-11-22 |

---

## 1. Project Overview

JJ Marine is the public website for JJ Marine Logistics & HR Solutions Pvt. Ltd. The company is a maritime logistics and human-resources firm. Its headquarters are at E4 Tower, First Floor, Pacha-Edathua, Kuttanad, Alappuzha, Kerala 689573, India.

The website presents the company, its services, leadership and the industries it serves. Visitors can reach the company in three ways:

1. A **job application form** on the Careers page.
2. A **service enquiry form** on the Contact Us page.
3. Direct **phone, email and WhatsApp** links.

Neither form stores data. On submit, each form builds a pre-filled WhatsApp message to the company number (+91 99471 92482) and opens WhatsApp in a new tab. The visitor then sends that message themselves.

## 2. Business Purpose

The site works as a digital brochure and lead-generation channel for these business lines. They are described on the site in [src/components/services-section.js](../src/components/services-section.js) and the Services page.

| Business line | What the site says the company offers |
|---|---|
| Marine Logistics | Fleet management, supply chain, warehousing, export/import, freight forwarding, customs clearance, vessel agency, weather and route advisory, spare-parts delivery |
| HR Solutions | Talent strategy, payroll and admin, training, executive and temporary staffing, HR consulting, visa and travel assistance |
| Marine Recruitment | Officer and crew staffing, vetting and screening (STCW compliance), deployment and manning |
| Houseboat Services | Operator training, vessel inspection, LSA/FFA safety-equipment support |
| River & Canal Dredging Support | Channel dredging logistics, waterway operations, equipment and crewing |
| Seafarers Insurance Support | Medical cover, P&I/liability guidance, claims assistance |
| Student Placements | Internships, career counselling, university tie-ups, campus and overseas placements |

## 3. Project Objectives

These objectives are inferred from what is implemented:

- Establish an official online presence and brand identity for the company.
- Build trust through leadership profiles, the Director's Message, mission statement, testimonials and compliance claims (MLC 2006).
- Generate leads from two audiences: **candidates** (job seekers and students) and **corporate clients** (service enquiries).
- Rank in search engines. The site includes metadata, Open Graph and Twitter cards, JSON-LD Organization schema, `sitemap.xml`, `robots.txt`, Google Search Console verification and Google Analytics.
- Announce the planned expansion to Dubai, UAE (About Us pop-up).

## 4. Problems Addressed

| Problem | How the website addresses it |
|---|---|
| Prospective clients cannot find or evaluate the company online | Service catalogue, industries list, leadership team, HQ map |
| Candidates need a simple way to apply | Careers form that sends structured details over WhatsApp |
| The company needs a fast enquiry channel without running back-office software | WhatsApp hand-off: no server, database or inbox needed |
| Search visibility | SEO metadata, sitemap, robots rules, structured data |

## 5. Target Audience

| Audience | What they use on the site |
|---|---|
| Seafarers and maritime job seekers (officers, engineers, ratings) | Careers page, "Apply Now" / "Apply for Jobs" buttons |
| Students and fresh graduates | Student Placements content, Careers form |
| Shipping companies, fleet operators, offshore and logistics firms | Services, Industries We Serve, Contact enquiry form |
| Houseboat operators and inland waterway stakeholders (Kerala) | Houseboat and dredging service descriptions |
| General public, partners and search engines | About Us, Privacy Policy, Terms of Service |

## 6. Major Capabilities (Implemented)

- 7 public content pages, plus 1 alias route (`/about`) and 1 redirect route (`/jj-marine`).
- Responsive header with active-link highlighting and a mobile slide-in drawer.
- Expandable service accordion on the home page.
- Expandable ("Read More") Director's Message.
- Auto-closing Dubai expansion announcement modal with a 5-second countdown.
- Two WhatsApp-based forms: job application and service enquiry.
- Embedded Google Map of the HQ.
- Floating WhatsApp chat button and a copy-website-link button in the footer.
- SEO and analytics setup.

## 7. Overall Scope

**In scope (implemented):** static marketing pages, client-side interactivity, WhatsApp lead hand-off, SEO and analytics.

**Not in scope (Not Found in code):** user accounts, login or registration, admin panel, CMS, database, server APIs, email sending, file or CV upload, job-listing management, payments and automated tests.

See [JJ_MARINE_PROJECT_STATUS.md](JJ_MARINE_PROJECT_STATUS.md) for gaps and recommendations.
