# AVP DigiCare Consulting Services — Full-Stack Healthcare Platform

**Tagline:** *Healthcare Excellence. Technology. Better Patient Care.*

Production-ready corporate healthcare consulting, NABH readiness self-assessment, hospital IT enquiry, specialist second-opinion network, and protected RBAC operations console for **AVP DigiCare Consulting Services** (Kavindapadi, Bhavani Taluk, Erode District, Tamil Nadu, India).

---

## Architecture Overview

```
avp-digicare/
├── frontend/          # Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion
├── backend/           # Python FastAPI, SQLAlchemy, Alembic, Pydantic, Argon2, JWT, ReportLab
│   ├── app/
│   ├── migrations/    # PostgreSQL / SQLite Alembic schema migrations
│   └── tests/         # Pytest end-to-end API & RBAC test suite
└── docs/              # Deployment, Security & Compliance documentation
```

---

## Key Modules Implemented

1. **Corporate Website & 8 Business Divisions**
   - Home (`/`), About Us (`/about-us`), Our Services (`/services`), Projects (`/projects`, `/projects/[slug]`), Clients (`/clients`), Blog (`/blog`, `/blog/[slug]`), Contact (`/contact`), Book Consultation (`/book-consultation`).
   - All 8 Divisions: `/nabh-accreditation`, `/hospital-management`, `/insurance-empanelment`, `/healthcare-digital-marketing`, `/it-solutions` (+ `/hospital-software`, `/custom-software`, `/ai-automation`), `/second-opinion`, `/hospital-training-hr`, `/hospital-signage`.
   - 6 Distinct Regional SEO Pages: `/nabh-consultant-chennai`, `/nabh-consultant-erode`, `/nabh-consultant-coimbatore`, `/nabh-consultant-salem`, `/nabh-consultant-namakkal`, `/nabh-consultant-tamil-nadu`.
   - Technical SEO: `sitemap.xml`, `robots.txt`, canonical tags, Open Graph metadata, Breadcrumb & Organization JSON-LD schemas, GA4 & Search Console environment hooks.

2. **Interactive NABH Readiness Self-Assessment (`/nabh-readiness-assessment`)**
   - Facility registration & version-controlled templates (`ENTRY_LEVEL`, `SHCO`, `FULL_NABH`).
   - Weighted compliance scoring, missing document indicators, improvement recommendations, and downloadable preliminary PDF report (`/api/v1/nabh/assessments/{id}/pdf`).
   - Explicitly labeled as a preliminary self-assessment (not an official NABH evaluation).

3. **Second Opinion & Specialist Directory (`/second-opinion`, `/doctors`, `/portal/patient`, `/portal/doctor`)**
   - Admin-verified specialist directory across 10 specialties.
   - Patient account registration, explicit informed consent logging, private medical file upload (`PDF`, `PNG`, `JPG`, `WEBP`), encrypted clinical notes, and consultation status tracking.
   - Doctor onboarding with medical council registration submission, availability scheduling, assigned case viewing, and human-clinician-authored medical opinion submission.

4. **Protected Admin Console (`/admin`)**
   - RBAC (`SUPER_ADMIN`, `BUSINESS_ADMIN`, `DOCTOR`, `PATIENT`, `CONTENT_EDITOR`).
   - Lead & Booking status pipelines (`NEW` → `CONTACTED` → `QUALIFIED` → `CONFIRMED` → `COMPLETED` / `CANCELLED`), IT Service Requests, NABH Assessments, Doctor Verification, Consultation Assignment, Testimonials verification, Blog CMS, Configurable Business Settings (phone numbers, WhatsApp, email, feature flags), and Audit Logs.

---

## Local Development Setup

### 1. Backend (FastAPI)

```bash
cd backend
cp .env.example .env
# Activate virtual environment (or use d:\AVP\.toolchain + backend\.venv)
.\.venv\Scripts\activate
alembic upgrade head
uvicorn app.main:app --reload --port 8000
```

> **Note:** On Windows with the portable toolchain installed in `d:\AVP\.toolchain`, use:
> `d:\AVP\avp-digicare\backend\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000`

### 2. Frontend (Next.js)

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`. Backend API docs are available at `http://localhost:8000/docs`.

### 3. Running Automated Tests

```bash
cd backend
.\.venv\Scripts\python.exe -m pytest -v
```

```bash
cd frontend
npm run typecheck
npm run build
```

---

## Provisional Business & Admin Defaults (Development Only)

- Set `SEED_DEMO_DATA=false` in production `.env` and configure `ADMIN_SEED_EMAIL` / `ADMIN_SEED_PASSWORD` securely.
- Development seed admin account (when `SEED_DEMO_DATA=true`): `admin@avpdigicare.com` / `Admin@AVP2026!` (change immediately in production).
- Business telephone numbers and WhatsApp numbers are intentionally blank until verified and configured inside **Admin Dashboard → Business Settings**.
