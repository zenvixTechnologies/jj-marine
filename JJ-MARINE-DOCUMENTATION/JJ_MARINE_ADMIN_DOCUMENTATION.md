# JJ Marine – Admin Documentation

> Part of the JJ Marine documentation set. Main index: [JJ_MARINE_COMPLETE_PROJECT_DOCUMENTATION.md](JJ_MARINE_COMPLETE_PROJECT_DOCUMENTATION.md)

## 1. Admin Panel Status

**Not Found / Not Applicable.** The JJ Marine codebase has no admin panel. These do not exist:

| Admin capability | Status |
|---|---|
| Admin authentication / login | Not Found |
| Admin dashboard | Not Found |
| CRUD management screens (services, jobs, team, content) | Not Found |
| User management | Not Applicable (there are no user accounts) |
| Reports and analytics inside the app | Not Found. Analytics is external, in Google Analytics. |
| Settings screens | Not Found |
| Permission management | Not Applicable |

No route, component or API in `src/` provides administrative functions.

## 2. How the Site Is Administered Today

These operational tasks happen **outside** the website:

| Task | How it is done | Where |
|---|---|---|
| Receive job applications | Read WhatsApp messages titled "New Job Application from JJ Marine Careers" | WhatsApp account for +91 99471 92482 |
| Receive service enquiries | Read WhatsApp messages titled "New Enquiry from JJ Marine Website" | same |
| Respond to visitors | Reply in WhatsApp, by phone or by email (info.hr@jjmarinelogistics.com) | Company channels |
| Edit page content (services, team, text, images) | Change the source files and redeploy | `src/**`, `public/images/**` |
| Change form options (positions, service interests) | Edit the `<option>` lists | [RecruitmentPortal.jsx](../src/app/careers/components/RecruitmentPortal.jsx), [ContactFormSection.jsx](../src/app/contact-us/components/ContactFormSection.jsx) |
| Change the contact number for form submissions | Edit `wa.me/919947192482` | Both form components and [site-footer.js](../src/components/site-footer.js) |
| Update the leadership team | Edit the `teamMembers` array and add the photo to `public/images/team/` | [LeadershipSection.jsx](../src/app/about-us/components/LeadershipSection.jsx) |
| Update the Dubai announcement | Edit or remove `<DubaiExpansionModal />` | [about-us/page.js](../src/app/about-us/page.js) |
| Traffic reporting | Google Analytics dashboard (needs `NEXT_PUBLIC_GA_ID`) | analytics.google.com |
| Search visibility | Google Search Console (verification meta tag in layout) | search.google.com/search-console |

## 3. Content Maintenance Workflow

```mermaid
flowchart LR
    A[Content change requested] --> B[Developer edits JSX data / text<br/>or adds image to public/images]
    B --> C[npm run lint, npm run build locally]
    C --> D[Commit and push to GitHub<br/>zenvixTechnologies/jj-marine]
    D --> E[Redeploy on hosting platform]
    E --> F[Change live on jjmarinelogistics.com]
```

The hosting and redeploy mechanism is not defined in the repository. Confirm it with whoever runs the production deployment.

## 4. Recommendation

If non-technical staff need to manage content or view applications, consider adding a headless CMS or a small authenticated admin area with a database. **This is a proposal only.** See [JJ_MARINE_PROJECT_STATUS.md](JJ_MARINE_PROJECT_STATUS.md).
