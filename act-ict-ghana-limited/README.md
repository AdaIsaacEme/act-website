# ACT-ICT Ghana Limited — website

React 19 + Vite + TypeScript + Tailwind CSS. Live address: **https://act-ict.com**.

The source code (`.tsx` files) is built into a static website (HTML, CSS,
JavaScript and images) in the `dist/` folder. Every page is pre-rendered at build
time (`scripts/prerender.mjs`) so search engines can read it, then React takes over
in the browser. No database, PHP or Node.js server is needed to run the built site.

## Build and hosting instructions

### 1. Requirements (build computer)

- **Node.js 20 or newer** (https://nodejs.org) — includes `npm`
- Internet access for `npm install`

### 2. Build

Run these in this folder (`act-ict-ghana-limited`):

```bash
npm install
npm run build
```

The finished website is now in the **`dist/`** folder. `npm run build` also checks
the code for errors and stops if it finds any.

To preview the built site on the build computer before uploading:

```bash
npm run preview
```

### 3. Upload

Upload **everything inside `dist/`** (not the `dist` folder itself) into the web
root for act-ict.com, usually `public_html`. Back up the old site first.

`dist/` contains two hidden items that must be uploaded too (turn on "show hidden
files" in the file manager or FTP program):

- **`.htaccess`** — server settings: HTTPS, `www` → non-`www`, clean page addresses
  (`/about` instead of `/about.html`), the 404 page, security headers, caching, and
  redirects from the old WordPress addresses (e.g. `/contact-us/` → `/contact`).
  Its source is `public/.htaccess`.
- **`.well-known/security.txt`** — security contact file.

### 4. Server requirements

- **Apache or LiteSpeed**, with `.htaccess` enabled (`AllowOverride All`) and the
  `mod_rewrite` and `mod_headers` modules (standard on most hosting).
- An **SSL certificate** for act-ict.com; the site sends all visitors to HTTPS.
- **Nginx** does not read `.htaccess`: the rules in `public/.htaccess` would need
  converting to Nginx configuration.

Email for @act-ict.com is not affected by uploading the website, as long as the
domain's email (MX) records are left unchanged.

### 5. Check after upload

- https://act-ict.com — home page loads
- https://act-ict.com/about — loads (no `.html` in the address)
- https://act-ict.com/contact-us/ — forwards to `/contact`
- https://act-ict.com/anything-else — shows the "Page not found" page

### Building for a different address

The site's address is used in page links for search engines, the sitemap,
robots.txt and social share previews. It defaults to `https://act-ict.com`. To
build for another address (e.g. a test server):

```bash
VITE_SITE_URL=https://test.example.com npm run build
```

On Windows Command Prompt: `set "VITE_SITE_URL=https://test.example.com" && npm run build`.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Local dev server on http://localhost:3000 |
| `npm run build` | Type-check, build, pre-render every page into `dist/` |
| `npm run preview` | Serve the built `dist/` locally |
| `npm run images` | Convert any new JPG/PNG in `public/images` to resized WebP (strips GPS/camera data) |

## Where things live

- `context/ContentContext.tsx` — hero slides, contact details, projects, solutions/products, partners.
- `pages/Projects.tsx` — the long project write-ups shown in the pop-up.
- `seo.ts` — page titles and descriptions, and the site address.
- `public/.htaccess` — server settings for Apache/LiteSpeed hosting.
- `vercel.json` — the same settings for Vercel (used only by the test site).

If you change the security policy, change it in **both** `public/.htaccess` and
`vercel.json`.

## Adding images

Drop the original JPG/PNG into the right folder under `public/images/`, run
`npm run images`, then reference the `.webp` file in the code.
When you REPLACE an existing image, give it a new file name (e.g. `-v2`):
browsers keep images for a day, so a reused name can show the old picture. Never commit
photos straight from a camera or phone: they can contain GPS coordinates.

## Contact form

The form opens the visitor's own email app with their message filled in, addressed
to office@act-ict.com (set as `OFFICE_EMAIL` in `pages/Contact.tsx`). No outside
form service is used: the company mail server blocks them.

## Accessibility

Animations use Framer Motion with `MotionConfig reducedMotion="user"`, and CSS
animations stop under `prefers-reduced-motion`. Text colours use
`var(--accent-text)` so they pass contrast in both themes; buttons use `bg-brand`
(#0077B6). Keep to these when adding new UI.
