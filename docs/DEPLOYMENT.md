# Production Deployment Guide (Vercel + Render + Supabase)

## 1. Database & Private Medical Storage (Supabase)

1. Create a new Supabase project.
2. Copy the PostgreSQL connection URI (`postgresql+psycopg2://postgres:<PASSWORD>@db.<PROJECT>.supabase.co:5432/postgres?sslmode=require`).
3. Create a **private** Storage bucket named `medical-documents` (ensure public access is **disabled**).
4. Run Alembic migrations against the Supabase PostgreSQL database:
   ```bash
   cd backend
   DATABASE_URL="postgresql+psycopg2://..." alembic upgrade head
   ```

## 2. Backend Deployment (Render)

1. Deploy `backend/` as a Python Web Service (or use `backend/render.yaml`).
2. Start command:
   ```bash
   alembic upgrade head && uvicorn app.main:app --host 0.0.0.0 --port $PORT
   ```
3. Configure required environment variables:
   - `ENVIRONMENT=production`
   - `DEBUG=false`
   - `DATABASE_URL` (Supabase Postgres URI)
   - `JWT_SECRET_KEY` (64+ random characters)
   - `FIELD_ENCRYPTION_KEY` (valid Fernet key generated via `python -c "from cryptography.fernet import Fernet; print(Fernet.generate_key().decode())"`)
   - `ALLOWED_ORIGINS=https://your-domain.com`
   - `STORAGE_PROVIDER=supabase`
   - `SUPABASE_URL` & `SUPABASE_SERVICE_KEY`
   - `RESEND_API_KEY` & `EMAIL_FROM`
   - `SEED_DEMO_DATA=false`
   - `RAZORPAY_ENABLED=false` (enable only after legal and clinical approvals are completed)

## 3. Frontend Deployment (Vercel)

1. Import repository in Vercel with Root Directory set to `frontend`.
2. Configure environment variables:
   - `NEXT_PUBLIC_API_URL=https://api.your-domain.com/api/v1`
   - `NEXT_PUBLIC_SITE_URL=https://your-domain.com`
   - `NEXT_PUBLIC_GA_MEASUREMENT_ID` (optional)
   - `NEXT_PUBLIC_GSC_VERIFICATION` (optional)
3. Deploy and verify `https://your-domain.com/sitemap.xml` and `https://your-domain.com/robots.txt`.
