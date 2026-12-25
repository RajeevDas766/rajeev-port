# Rajeev Das — MERN Portfolio

Full-stack portfolio built with **React + Vite + Tailwind CSS v4** (`@tailwindcss/vite`, no PostCSS) and a **Node.js + Express + MongoDB (Mongoose)** backend.

## Project Structure

- `src/` — React JSX frontend (`pages/`, `components/`, `components/ui/`, `hooks/`, `lib/api.js`, `data/portfolioData.js`)
- `server/` — Express API and Mongoose models (`config/`, `models/`, `controllers/`, `routes/`, `middleware/`, `utils/`, `scripts/seed.js`, `tests/api.test.js`)
- `.env.example` — Frontend environment template (`VITE_API_BASE_URL`)
- `server/.env.example` — Backend environment template (`NODE_ENV`, `PORT`, `MONGODB_URI`, `CORS_ORIGIN`)

## Local Development Setup

### 1. Install Dependencies

On Windows PowerShell (if `npm.ps1` is blocked), use `npm.cmd`:

```powershell
npm install
npm --prefix server install
```

### 2. Configure Environment Variables

Copy the example files and fill in your values (never commit real secrets):

```powershell
Copy-Item .env.example .env
Copy-Item server/.env.example server/.env
```

In `server/.env`, set `MONGODB_URI` to your local MongoDB instance (e.g. `mongodb://127.0.0.1:27017/rajeev_portfolio`) or a MongoDB Atlas connection string.

### 3. Seed Portfolio Data into MongoDB

```powershell
npm run seed:server
```

### 4. Run Backend and Frontend

In terminal 1 (Express API on `http://localhost:5000`):

```powershell
npm run dev:server
```

In terminal 2 (Vite frontend on `http://localhost:5173`, proxying `/api` to port `5000`):

```powershell
npm run dev
```

## API Endpoints

- `GET /api/health` — Server and MongoDB connection status
- `GET /api/portfolio` — Full portfolio document (reads MongoDB when connected, falls back to seed data when disconnected)
- `GET /api/projects?stack=all|mern|nextjs|mean` — Filtered projects list
- `GET /api/skills?layer=all|frontend|backend|data` — Filtered tech stack breakdown
- `POST /api/assistant/ask` — Grounded portfolio Q&A (`{ question, source }`); logs queries to MongoDB when connected
- `GET /api/inquiries/topics` — Allowed contact form topics
- `POST /api/inquiries` — Validates, sanitizes, and stores contact form messages in MongoDB (returns `503` if MongoDB is offline)

## Verification Commands

```powershell
npm run lint
npm run build
npm run test:server
```

## Deploying Live

### Option C — Netlify (Frontend + Serverless Express Backend Together)

This repository is pre-configured for Netlify via [netlify.toml](netlify.toml), [public/_redirects](public/_redirects), and [netlify/functions/api.js](netlify/functions/api.js). Both the Vite frontend and Express `/api/*` backend run on the same Netlify domain.

1. Push this project to GitHub (make sure `.env` and `server/.env` stay ignored).
2. On Netlify: **Add new site → Import an existing project** and select the repo.
   - Netlify automatically detects **Build command:** `npm run build`, **Publish directory:** `dist`, and **Functions directory:** `netlify/functions`.
3. Add environment variables in **Site configuration → Environment variables**:
   - `MONGODB_URI` = your **MongoDB Atlas** connection string (required for saving Contact form messages and querying MongoDB).
   - `NODE_ENV` = `production`
   - `CORS_ORIGIN` = your Netlify URL (optional when same-origin, e.g. `https://your-site.netlify.app`).
4. Trigger **Deploy site**.
5. *(Optional)* Seed MongoDB Atlas from your machine once:
   ```powershell
   $env:MONGODB_URI="<your Atlas URI>"
   npm.cmd run seed:server
   ```
6. Verify live endpoints:
   - `https://<your-site>.netlify.app/api/health`
   - `https://<your-site>.netlify.app/api/portfolio`
   - `https://<your-site>.netlify.app/api/projects?stack=mern`

### Option A — Single Service (Render / Railway / VPS)

Express automatically serves the built `dist/` frontend alongside `/api` on one origin:

- **Build command:** `npm install && npm --prefix server install && npm run build`
- **Start command:** `npm start`
- **Env vars:** `NODE_ENV=production`, `MONGODB_URI=<your Atlas URI>` (optional: `PORT` is set automatically by the host)

### Option B — Split Hosting (Vercel/Netlify + Render/Railway)

- **Backend host:** Run `server/` with `NODE_ENV=production`, `MONGODB_URI=<Atlas URI>`, `SERVE_FRONTEND=false`, and `CORS_ORIGIN=https://your-frontend-domain.com` (comma-separated for multiple domains; trailing slashes are ignored).
- **Frontend host:** Build with `npm run build` and set `VITE_API_BASE_URL=https://your-backend-domain.com`.

## Notes

- Update `quickLinks` (`GitHub` / `LinkedIn`) in `server/src/data/seedPortfolio.js` and `src/data/portfolioData.js` with your exact profile URLs, then re-run `npm run seed:server`.
- Certificate dates (`Sep 28, 2026`) were preserved verbatim from the source Stitch export; adjust them in the seed data if needed.
