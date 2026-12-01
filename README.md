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
│   ├── app/                             # 17 clean public, division, and governance routes
│   ├── components/                      # Reusable editorial UI, navbar, footer, forms, accordions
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

- `/` — Home (13-section executive corporate layout + footer)
- `/about-us` — Company introduction, philosophy, mission, vision, values & leadership
- `/services` — All 9 divisions + expandable Empanelment & Insurance accordions
- `/nabh-accreditation` — Service 01: Hospital Accreditation & Quality Consulting
- `/insurance-empanelment` — Service 02: Hospital Empanelment & Insurance Consulting
- `/hospital-management` — Service 03: Hospital Management Consulting
- `/hospital-support` — Service 04: Hospital Support & Integrated Solutions
- `/it-solutions` — Service 05: IT Solutions & Healthcare Technology
- `/healthcare-digital-marketing` — Service 06: Healthcare Digital Marketing
- `/hospital-training-hr` — Service 07: Hospital Training & HR
- `/hospital-signage` — Service 08: Hospital Signage & Infrastructure
- `/second-opinion` — Service 09: Specialist Doctor Network & Second Opinion
- `/projects` — Representative advisory scopes & publication policy
- `/contact` — Contact & consultation enquiry form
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
