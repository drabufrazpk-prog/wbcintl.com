# Hostinger Deployment Guide (www.wbcintl.com)

Two ready-to-upload packages are available in the project root:

- **Node.js Web App:** `wbcintl-hostinger-nodejs.zip`
- **Static Hosting (`public_html`):** `wbcintl-hostinger-upload.zip`

---

## Option A — Hostinger Node.js Web App (`wbcintl-hostinger-nodejs.zip`)

This package contains `server.js`, a lightweight production `package.json` (`express` only), and the pre-built `dist/` website (HTML, CSS, JS, images, and video).

1. Open **Hostinger hPanel** → **Websites** → **Add Website** (or manage `wbcintl.com`) → choose **Node.js** web app (or open **Files → File Manager** for your Node.js app root directory).
2. Upload **`wbcintl-hostinger-nodejs.zip`** into your Node.js app root folder and **Extract** it directly there (so `server.js`, `package.json`, and `dist/` sit in the app root).
3. Delete the `.zip` file after extracting.
4. In **Hostinger Node.js settings**, confirm:
   - **Node.js Version:** `20.x` or `22.x` (LTS)
   - **Application Startup File:** `server.js`
   - **Start Command:** `npm start`
   - **Install Command:** `npm install` (installs `express`)
   - **Build Command:** `npm run build` (no-op; `dist/` is already pre-built)
5. Click **Deploy / Restart**.
6. Enable **SSL (HTTPS)** under **Security → SSL** and open `https://www.wbcintl.com`.
7. Optional health check: `https://www.wbcintl.com/api/health` returns `{"status":"ok","site":"www.wbcintl.com"}`.

---

## Option B — Hostinger Static Hosting (`wbcintl-hostinger-upload.zip`)

1. Open **Hostinger hPanel** → **Websites** → **Manage** `wbcintl.com` → **Files → File Manager** → `public_html`.
2. Back up and remove any placeholder file (such as `default.php`).
3. Upload and **Extract** **`wbcintl-hostinger-upload.zip`** directly into `public_html` (so `index.html`, `.htaccess`, and `assets/` sit inside `public_html/`).
4. Delete the `.zip` file and enable **SSL (HTTPS)**.

## Rebuild Later
- Run `npm run build` to rebuild `dist/`, then run `npm start` (`node server.js`) to test the Node.js server locally or re-zip `server.js`, `package.json`, and `dist/`.
