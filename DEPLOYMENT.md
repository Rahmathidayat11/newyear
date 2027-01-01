# Deployment & Private Access

"A New Year, Still You" is a static Vue 3 + Vite single-page site. The production build is a
folder of static files (`dist/`) that can be hosted on any static host or CDN. The site has no
backend, database, or runtime secrets.

## 1. Build

Requirements: Node.js 20 LTS (or any version supported by Vite 6) and npm.

```bash
npm ci
npm run build
npm run preview   # optional local check of the production build
```

- `npm run build` runs the TypeScript check (`vue-tsc --noEmit`) and then `vite build`.
- Output: `dist/` (`index.html`, hashed JS/CSS in `dist/assets/`, and everything copied from
  `public/`).
- `npm run typecheck` runs only the type check.
- There is no lint script configured in this project.

Deploy the contents of `dist/` — never deploy the project root or `node_modules/`.

## 2. Assets before going live

| Asset | Expected path | If missing |
| --- | --- | --- |
| Background music | `public/audio/background-music.mp3` ("Piano Memories" by Jeff Gus) | Music button shows "Background music unavailable"; no crash. |
| Gallery photos | `public/images/gallery/photo-1.jpg` … `photo-6.jpg` | Gallery shows styled placeholders. |

The gallery ships with six bundled photos and its layout intentionally has six slots: the first
photo is the featured tile, the last photo is the wide tile, and the four between them fill the
side tiles. To change the photos:

1. Replace the image files under `public/images/gallery/` (`photo-1.jpg` … `photo-6.jpg`).
2. Update the `photos` array in `src/components/PhotoGallery.vue` (each entry has `src`, `alt`,
   `caption`, and an optional `position` for `object-position` crop anchoring).
3. Rebuild and redeploy.

If a gallery image is missing or fails to load, that tile gracefully falls back to the styled
placeholder (with the entry's `label`).

The site ships with `public/audio/background-music.mp3` ("Piano Memories" by Jeff Gus). To
change the track, replace that file with another MP3 and rebuild. Playback starts
automatically inside the "Open Your Letter" click (so browsers treat it as a user gesture),
and the visitor can pause, resume, mute, or change the volume with the music pill in the
bottom-right corner.

## 3. Deploy to Cloudflare Pages (recommended)

1. Push the repository to GitHub or GitLab.
2. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Build settings:
   - Framework preset: Vite (or none)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node version: set `NODE_VERSION=20` (or newer) in environment variables if needed.
4. Deploy, then add a **custom domain** (for example `keepsake.example.com`) in the Pages
   project's **Custom domains** tab. The domain must be active on Cloudflare (proxied/orange
   cloud), which is required for Cloudflare Access.

Direct-upload alternative:

```bash
npm ci
npm run build
npx wrangler pages deploy dist --project-name a-new-year-still-you
```

## 4. Restrict access with Cloudflare Access (Zero Trust)

Access is enforced at Cloudflare's edge before any file in `dist/` is served, so visitors
without an authenticated session never receive the HTML, JS, CSS, audio, or photos.

1. In Cloudflare dashboard open **Zero Trust** → **Access** → **Applications**.
2. **Add an application** → **Self-hosted**.
   - Application name: `A New Year, Still You`
   - Session duration: e.g. 1 week (or shorter)
   - Application domain: `keepsake.example.com` (the custom domain from step 3)
3. Add a policy:
   - Action: **Allow**
   - Include: **Emails** → add the specific email address(es) allowed to open the site, or an
     email domain / group if using an identity provider.
4. Under **Identity providers**, enable **One-time PIN** (email code, no extra setup) or connect
   Google / GitHub / your own IdP. Visitors will verify with that provider first.
5. Save. Open the site in a private browsing window: you should be redirected to the Cloudflare
   Access login page. `curl -I https://keepsake.example.com` should return a redirect to
   `*.cloudflareaccess.com` (or a 401/403), never the app HTML.
6. After signing in, confirm the site loads and the music and gallery paths resolve.

Important notes:

- Protect the custom domain you actually share. Cloudflare Pages preview deployments
  (`*.pages.dev` and preview URLs) are publicly reachable by default — do not rely on them
  being secret. Disable preview deployments or do not put private content in previews unless
  you have separately verified that an Access policy covers those hostnames.
- Access can also be combined with **Cloudflare Tunnel** if you later self-host the static
  files on another machine.
- Access is a hosting-level gate. Anyone who passes it can download the static bundle, so
  never place passwords, API keys, or other secrets in frontend files or `VITE_*` variables.
- Do not add a frontend-only password screen: a client-side gate can be bypassed by reading
  the JavaScript or fetching `dist/` files directly, so it provides no real privacy.

## 5. Alternative hosting with private access

- **Vercel**: deploy the same build (Framework: Vite, output `dist`) and enable **Deployment
  Protection** (Vercel Authentication or Password Protection) on the production deployment.
- **Netlify**: deploy `dist` and use **Password protection** (paid feature) or put the site
  behind an identity-aware proxy.
- **Self-hosted Nginx/Caddy**: serve `dist/` over HTTPS and require HTTP Basic Auth:

  ```nginx
  server {
    listen 443 ssl;
    server_name keepsake.example.com;

    auth_basic "Private";
    auth_basic_user_file /etc/nginx/.htpasswd;

    root /var/www/a-new-year-still-you;
    index index.html;

    location /assets/ {
      expires 1y;
      add_header Cache-Control "public, immutable";
    }

    location / {
      try_files $uri $uri/ /index.html;
    }
  }
  ```

  Generate credentials with `htpasswd -c /etc/nginx/.htpasswd someone` and use a real TLS
  certificate (for example from Let's Encrypt). The `.htpasswd` file stays on the server.

## 6. Post-deploy checklist

- [ ] Unauthenticated request is blocked by the hosting/Access gate.
- [ ] Authenticated visit shows the envelope; clicking "Open Your Letter" reveals the
      navigation, the seven sections, and the floating music control.
- [ ] Navigation links scroll to each section and highlight the active one; the mobile menu
      opens, closes with Escape/outside click, and its links are tappable.
- [ ] Music play/pause, mute, and volume slider work; missing audio is handled gracefully.
- [ ] Gallery shows placeholders or the supplied photos without broken-image icons.
- [ ] Garden button reveals the message and flowers bloom.
- [ ] No horizontal scrolling on a small phone; controls do not cover content.
- [ ] `prefers-reduced-motion` disables entrance/looping animations.
- [ ] Browser console is free of errors.

## 7. Updating the site

```bash
npm ci
npm run build
# deploy dist/ again (Cloudflare Pages redeploys automatically on git push)
```

The site is a single page, so no SPA route rewrites are required beyond serving `index.html`.
