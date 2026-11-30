# Security, Privacy & Clinical Governance Controls

1. **Password Security:** Argon2 (`argon2-cffi`) password hashing for all user accounts.
2. **Authentication & RBAC:** JWT Bearer authentication with role enforcement (`SUPER_ADMIN`, `BUSINESS_ADMIN`, `DOCTOR`, `PATIENT`, `CONTENT_EDITOR`).
3. **Sensitive Data Protection:**
   - Patient chief complaints, clinical questions, and doctor medical opinions are encrypted before storage via Fernet (`FIELD_ENCRYPTION_KEY`).
   - Medical documents are stored in private buckets (`STORAGE_PROVIDER=supabase` or private local storage), validated by extension (`.pdf`, `.png`, `.jpg`, `.jpeg`, `.webp`), MIME type, and 10 MB size cap.
   - Document downloads require authenticated ownership verification (patient owner, assigned verified specialist, or admin).
4. **Rate Limiting & Audit Trails:** `slowapi` rate limits authentication and public lead/booking forms; security and clinical events are written to `audit_logs`.
5. **NABH & Telemedicine Guardrails:**
   - NABH assessments carry explicit preliminary self-assessment notices and never claim official NABH affiliation or guarantee accreditation.
   - Doctors remain `PENDING` and hidden from public `/doctors` until an Admin verifies their medical registration.
   - `authored_by_human_clinician=True` is enforced on medical opinions; AI is never presented as medical judgement.
