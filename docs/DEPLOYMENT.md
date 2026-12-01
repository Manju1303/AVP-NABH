# Deployment Guide (GitHub Pages + Optional Enquiry API)

## 1. Frontend on GitHub Pages

The workflow `.github/workflows/deploy-pages.yml` automatically builds `frontend/` with:
- `GITHUB_PAGES=true` (`output: "export"`, `basePath: "/AVP-NABH"`, `trailingSlash: true`)
- `NEXT_PUBLIC_BASE_PATH=/AVP-NABH`
- `NEXT_PUBLIC_SITE_URL=https://manju1303.github.io/AVP-NABH`

Live URL: `https://manju1303.github.io/AVP-NABH/`

## 2. Optional Public Enquiry Backend (Render + PostgreSQL)

If you want form submissions stored in PostgreSQL and emailed via Resend instead of opening the pre-filled email fallback:
1. Deploy `backend/` to Render using `backend/render.yaml`.
2. Set `DATABASE_URL`, `ALLOWED_ORIGINS`, `RESEND_API_KEY`, `BUSINESS_EMAIL`, and verified `BUSINESS_PHONE` / `WHATSAPP_NUMBER` environment variables.
3. Add a GitHub Repository Variable `NEXT_PUBLIC_API_URL` pointing to `https://your-render-api.onrender.com/api/v1` and update `.github/workflows/deploy-pages.yml` to pass it during build.
