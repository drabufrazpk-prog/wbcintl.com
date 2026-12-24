/**
 * WBC International (www.wbcintl.com) — Production Node.js Server for Hostinger
 * Serves the pre-built React + Vite application from ./dist using Express.
 * All forms, bookings, and registrations are handled exclusively on www.wbcportal.com.
 *
 * Hostinger Node.js App Settings:
 *   Startup file : server.js
 *   Start script : npm start (node server.js)
 *   Port         : Automatically provided via process.env.PORT (defaults to 3000)
 */

import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const distDir = path.join(__dirname, 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');

// Trust reverse proxy headers (Hostinger / Nginx / Cloudflare)
app.set('trust proxy', 1);
app.disable('x-powered-by');

// Baseline security headers
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  next();
});

// Simple health check endpoint
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', site: 'www.wbcintl.com' });
});

// Serve static production files from dist/
app.use(
  express.static(distDir, {
    index: false,
    dotfiles: 'ignore',
    setHeaders: (res, filePath) => {
      if (filePath.endsWith('.html')) {
        res.setHeader('Cache-Control', 'no-cache');
      } else if (/\.(js|css|webp|png|jpe?g|svg|mp4|woff2)$/i.test(filePath)) {
        res.setHeader('Cache-Control', 'public, max-age=2592000');
      }
    },
  })
);

// SPA fallback: return dist/index.html for all page routes
app.get('*', (_req, res) => {
  if (!fs.existsSync(indexHtmlPath)) {
    res
      .status(503)
      .send('Build output not found. Please run "npm run build" before starting the server.');
    return;
  }
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(indexHtmlPath);
});

app.listen(PORT, HOST, () => {
  console.log(`WBC International server running on http://${HOST}:${PORT}`);
});
