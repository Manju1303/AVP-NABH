# AVP DigiCare Consulting Services — Corporate Website

**Positioning:** *Complete Healthcare Consulting, Support & Solutions.*  
**Tagline:** *Your Complete Partner in Healthcare Excellence.*

Production-ready corporate healthcare consulting and technology website for **AVP DigiCare Consulting Services** (Kavindapadi, Bhavani Taluk, Erode District, Tamil Nadu, India), hosted statically on GitHub Pages with an optional FastAPI public enquiry API.

---

## Repository Structure

```
avp-digicare/
├── .github/workflows/deploy-pages.yml   # Automated GitHub Pages build & deployment
├── frontend/                            # Next.js (App Router), React, TypeScript, Tailwind CSS
│   ├── app/                             # 9 primary, service, technology, and governance routes
│   ├── components/                      # Editorial UI, navbar, footer, consultation forms, accordions
│   ├── lib/                             # Site data & utility helpers
│   └── public/images/                   # Optimised healthcare & technology photography
├── backend/                             # Optional Python FastAPI public enquiry API
│   ├── app/
│   ├── migrations/
│   └── tests/
└── docs/                                # Deployment & governance documentation
```

---

## Public Website Routes

- `/` — Home (Editorial hero, trust strip, 8 service divisions, NABH spotlight, IT spotlight, second opinion network, about, leadership, methodology & consultation)
- `/about-us` — Company overview, philosophy, mission, vision, values & leadership team
- `/services` — All 8 integrated healthcare & technology divisions + expandable TPA/Insurance/Government Empanelment accordions
- `/it-solutions` — Healthcare IT Solutions & Technology Division (HMS, workflows, dashboards, portals & automation)
- `/second-opinion` — Specialist Doctor Network & Independent Second Opinions
- `/contact` — Contact details & consultation request form
- `/privacy-policy`, `/terms-and-conditions`, `/medical-disclaimer`
- `/sitemap.xml` & `/robots.txt`

---

## Local Development & Verification

### Frontend (Next.js)
```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

### Static Export (GitHub Pages mode)
```bash
cd frontend
GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/AVP-NABH NEXT_PUBLIC_SITE_URL=https://manju1303.github.io/AVP-NABH npm run build
```

### Optional Public Enquiry Backend (FastAPI)
```bash
cd backend
cp .env.example .env
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000
```

Run backend tests:
```bash
cd backend
.\.venv\Scripts\python.exe -m pytest -v tests/test_api.py
```
