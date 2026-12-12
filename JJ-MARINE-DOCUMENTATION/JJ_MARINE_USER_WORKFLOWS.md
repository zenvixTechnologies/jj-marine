# JJ Marine – User Workflows

> Part of the JJ Marine documentation set. Main index: [JJ_MARINE_COMPLETE_PROJECT_DOCUMENTATION.md](JJ_MARINE_COMPLETE_PROJECT_DOCUMENTATION.md)

## 1. User Roles

JJ Marine has **one role: the anonymous public visitor**. There is no login, registration, user dashboard or role-based access.

The visitor can be in one of these business personas. All of them see the same pages.

| Persona | Primary goal on the site | Main path |
|---|---|---|
| Job seeker / seafarer | Apply for a maritime role | Home → Careers → application form → WhatsApp |
| Student / graduate | Learn about placements and apply | Home or Services → Careers → form |
| Corporate client | Request a service | Home or Services → Contact Us → enquiry form → WhatsApp |
| General visitor / partner | Learn about the company | Home → About Us |

The company's staff receive submissions in WhatsApp. They have no role inside the application. See [JJ_MARINE_ADMIN_DOCUMENTATION.md](JJ_MARINE_ADMIN_DOCUMENTATION.md).

## 2. Entry Points

- Direct visit to `https://jjmarinelogistics.com/` (home).
- Search engine results. All 7 public pages are in the sitemap and have their own titles and descriptions.
- Social or messaging shares. Open Graph and Twitter cards use `hero.png`.
- Legacy URLs: `/jj-marine` redirects to `/`, and `/about` shows the About Us content.

## 3. Overall Navigation Flow

```mermaid
flowchart TD
    Start([Visitor arrives]) --> Home[Home /]
    Home --> Hero{Hero CTA}
    Hero -->|Apply for Jobs| Careers[/careers/]
    Hero -->|Request Services| Services[/services/]
    Hero -->|Contact Us| Contact[/contact-us/]
    Home --> Acc[Services accordion:<br/>expand a service]
    Acc -->|Request service| Contact
    Acc -->|Explore All Services| Services
    Home -->|Discover Our Full Story| About[/about-us/]
    About --> Modal[Dubai announcement modal<br/>auto-closes in 5 s]
    Header[Header nav, every page] --> Home & About & Services & Careers & Contact
    Header -->|Apply Now, desktop only| Careers
    FooterWA[Floating WhatsApp button] --> WA[(WhatsApp chat)]
    Careers --> AppForm[Job application form] --> WA
    Contact --> EnqForm[Enquiry form] --> WA
```

## 4. Workflow A – Job Application (Careers)

**Files:** [src/app/careers/page.js](../src/app/careers/page.js), [RecruitmentPortal.jsx](../src/app/careers/components/RecruitmentPortal.jsx)

| Step | Visitor action | System behaviour |
|---|---|---|
| 1 | Opens `/careers` from the nav, "Apply Now" or "Apply for Jobs" | Page renders the hero, the "Elite Career Portal" form and Pillars of Excellence |
| 2 | Enters Full Name, Email and Phone | Values are held in React state |
| 3 | Chooses Target Position (5 options) and Years of Experience (3 radio options) | Defaults are "Deck Officer" and "1-3 Years" |
| 4 | Clicks **Submit Application** | The browser checks `required` fields and the email format. If any fail, the browser shows its native message and stops. |
| 5 | – | `handleSubmit` builds the formatted message, encodes it and opens `wa.me/919947192482?text=…` in a new tab |
| 6 | Sees the pre-filled message in WhatsApp Web or the app and presses **Send** | The message reaches the company's WhatsApp |
| 7 | Returns to the site | The form keeps its values. No confirmation is shown on the site. |

```mermaid
sequenceDiagram
    actor C as Candidate
    participant F as Careers form (browser)
    participant W as WhatsApp
    participant H as JJ Marine HR (WhatsApp)
    C->>F: Fill name, email, phone, position, experience
    C->>F: Submit Application
    F->>F: HTML5 validation (required, email)
    alt invalid
        F-->>C: Native browser error tooltip
    else valid
        F->>W: window.open(wa.me/919947192482?text=...)
        C->>W: Press Send
        W->>H: Application message delivered
        H-->>C: Follow-up handled manually (outside the website)
    end
```

**Final outcome:** the application exists only as a WhatsApp message. No CV is attached; the upload field was removed in commit `4a303fb`. No email confirmation is sent.

## 5. Workflow B – Service Enquiry (Contact Us)

**Files:** [src/app/contact-us/page.js](../src/app/contact-us/page.js), [ContactFormSection.jsx](../src/app/contact-us/components/ContactFormSection.jsx)

| Step | Visitor action | System behaviour |
|---|---|---|
| 1 | Opens `/contact-us`, for example from "Request <Service>" on the home accordion | Page shows Industries We Serve, the enquiry form and the HQ map |
| 2 | Enters Full Name, Organization, Service Interest (12 options) and Message | Values are held in state |
| 3 | Clicks **Submit Enquiry** | HTML5 `required` check |
| 4 | – | Builds the "New Enquiry from JJ Marine Website" message and opens WhatsApp in a new tab |
| 5 | Presses Send in WhatsApp | The enquiry reaches the company |

Note: the "Request <Service>" link does not pre-select the matching Service Interest. The visitor must choose it again.

## 6. Workflow C – Direct Contact

From any page, the footer offers:

- the **floating WhatsApp button**, which opens a chat without a pre-filled message;
- a **phone** link (`tel:+919947192482`);
- an **email** link (`mailto:info.hr@jjmarinelogistics.com`);
- **Copy website link**, which copies `https://jjmarinelogistics.com` and shows "Link Copied!".

The Contact page also embeds a **Google Map** of E4 Tower, Pacha-Edathua.

## 7. Workflow D – Company Discovery (About Us)

1. The visitor opens `/about-us`.
2. After 400 ms, the **Dubai expansion modal** appears with a 5-second countdown bar.
3. The modal closes automatically, or the visitor closes it with X or a backdrop click.
4. The visitor reads the hero metrics, the mission and values, and the leadership cards for 6 people.

This repeats on every visit; no "seen" state is stored.

## 8. Workflow E – Service Exploration

1. **Home accordion:** clicking a service card expands its 3 sub-services. Opening another card closes the first.
2. **Services page:** sections for Marine Logistics, Corporate HR, Student Placements, Overseas Placements and Training.
3. **Footer service links:** these jump to anchors on `/services`. Four of the seven anchors do not exist, so those links land at the top of the page.
4. These Services page buttons have **no action**: "Consult Our Experts" and "Start Your Growth Journey".

## 9. Mobile Navigation

1. Tap the ☰ icon to open the 280 px drawer from the right. A backdrop appears and page scrolling is locked.
2. Tap a link to navigate and close the drawer. Tapping the backdrop or ✕ only closes it.

## 10. Authentication Workflow

**Not Applicable.** No login, registration, password reset or session exists.
