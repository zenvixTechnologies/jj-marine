# JJ Marine – Setup and Deployment

> Part of the JJ Marine documentation set. Main index: [JJ_MARINE_COMPLETE_PROJECT_DOCUMENTATION.md](JJ_MARINE_COMPLETE_PROJECT_DOCUMENTATION.md)

## 1. Prerequisites

| Requirement | Detail |
|---|---|
| Node.js | **>= 20.9.0** (the `engines` requirement of Next.js 16.2.9 in `package-lock.json`) |
| Package manager | npm. The repository ships `package-lock.json` (lockfileVersion 3). |
| Git | To clone `https://github.com/zenvixTechnologies/jj-marine.git` |
| Database / other services | None required |

## 2. Installation

```bash
git clone https://github.com/zenvixTechnologies/jj-marine.git
cd jj-marine
npm ci          # or: npm install
```

`node_modules/` is not committed. At the time of documentation it was also not present in the workspace.

## 3. Environment Configuration

There is no `.env.example` in the repository, and `.env*` files are git-ignored. All variables are optional and public (`NEXT_PUBLIC_*`), so they are embedded into client-side code at build time.

| Variable | Used in | Purpose | Default if unset |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | [layout.js](../src/app/layout.js), [sitemap.js](../src/app/sitemap.js), [robots.js](../src/app/robots.js) | Canonical base URL for metadata, JSON-LD, sitemap and robots | `https://jjmarinelogistics.com` |
| `NEXT_PUBLIC_GA_ID` | [layout.js](../src/app/layout.js) | Google Analytics 4 Measurement ID | `G-MEASUREMENT_ID` (placeholder, so analytics will not work) |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | [layout.js](../src/app/layout.js) | Google Search Console verification meta tag | A hard-coded token in `layout.js` |

Example `.env.local` (values are placeholders):

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

The WhatsApp number, email and phone are hard-coded in components, not configured through env vars.

## 4. Commands (from [package.json](../package.json))

| Command | Script | Purpose |
|---|---|---|
| `npm run dev` | `next dev` | Start the development server on http://localhost:3000 |
| `npm run build` | `next build` | Production build |
| `npm run start` | `next start` | Serve the production build |
| `npm run lint` | `eslint` | Lint with the Next.js core-web-vitals rules |
| Tests | – | **No test script or test framework is configured** |

## 5. Deployment & Production

| Topic | Finding |
|---|---|
| Hosting environment | **Not defined in the repository.** There is no `vercel.json`, Dockerfile, CI workflow (`.github/`) or `output: 'export'`. `.gitignore` ignores `.vercel`, and the README is the default create-next-app text, which mentions Vercel. |
| Production domain | `jjmarinelogistics.com`, from the JSON-LD, metadata, footer and sitemap defaults |
| Build output | Standard Next.js server build (`.next/`). Image optimisation via `/_next/image` needs a Next.js-capable runtime, such as Vercel or a Node server running `next start`. |
| Static export | Not configured. A static export would need `images.unoptimized` or a custom image loader. |
| Production env vars | Set `NEXT_PUBLIC_GA_ID` (required for analytics). Optionally set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`. Rebuild after changing them, because they are inlined at build time. |
| Third-party production settings | Google Analytics property; Google Search Console property for the domain; the WhatsApp account on +91 99471 92482 must be active; the Google Maps embed needs no key |
| Remote images | `lh3.googleusercontent.com` must stay reachable for the Services page image |

### Typical Deployment Flow

```mermaid
flowchart LR
    Dev[Local dev<br/>npm run dev] --> Lint[npm run lint]
    Lint --> Build[npm run build]
    Build --> Push[git push to GitHub]
    Push --> Host[Hosting platform build<br/>next build]
    Host --> Live[https://jjmarinelogistics.com]
```

The host platform and its automation are not recorded in the repo. Confirm them with the current maintainers (zenvixTechnologies).

### Deployment Considerations

- Set a real `NEXT_PUBLIC_GA_ID` before going live.
- Make sure the domain's DNS points to the host, and that HTTPS is enabled (the Clipboard API needs a secure context).
- After deploy, submit `https://jjmarinelogistics.com/sitemap.xml` in Google Search Console.
- Consider adding security headers (CSP, HSTS, X-Frame-Options); none are configured today.
