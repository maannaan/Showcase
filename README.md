# Deplot Showcase App

Minimal **Next.js + FastAPI + PostgreSQL + Valkey + Typesense** monorepo for testing [Deplot AI](https://github.com/maannaan/Deplot) with a **real GitHub URL** (not demo mode).

## Stack (what Deplot should detect)

| Layer | Tech |
|-------|------|
| Frontend | Next.js 15 (`frontend/`) |
| API | FastAPI (`backend/`) |
| Database | PostgreSQL via Prisma |
| Cache | Valkey / Redis (`ioredis`) |
| Search | Typesense |

## Push to your own GitHub repo

```powershell
cd showcase/deplot-showcase
git init
git add .
git commit -m "Initial Deplot showcase app"
git branch -M main
git remote add origin https://github.com/YOUR_USER/deplot-showcase.git
git push -u origin main
```

Use the public URL in Deplot: `https://github.com/YOUR_USER/deplot-showcase`

## Test with Deplot (live)

1. Deplot `.env` has `ZEROPS_API_TOKEN`, `ZEROPS_DEPLOY_PROJECT_ID` (sandbox ≠ platform project).
2. Open Deplot wizard — **Scripted demo OFF**.
3. Paste your GitHub URL → **Analyze Repository** → walk the wizard through **Deploy**.
4. In Zerops GUI, open the **deploy sandbox** project — services `{slug}-web`, `{slug}-api`, `{slug}-postgres`, etc.
5. Enable **subdomain access** on `{slug}-web` and `{slug}-api` if URLs are not public yet.

## Local smoke test (optional)

```powershell
# Backend
cd backend
pip install -r requirements.txt
$env:DATABASE_URL="postgresql://localhost:5432/showcase"
uvicorn app.main:app --reload --port 8000

# Frontend (new terminal)
cd frontend
npm install
$env:NEXT_PUBLIC_API_URL="http://localhost:8000/api/v1"
npm run dev
```

Open http://localhost:3000 — the page calls `/api/v1/health` on the API.
