# Development status
Branch preview/advanced-completion, draft PR #6. No production merge, external service activation or public deployment.

- Foundation: 26 fictional properties, public catalog and search, protected owner/agent/customer accounts, property CRUD/status, saved properties sync, CRM, appointment conflict checks, private receipts, profile and preferences, account provisioning/password reset/session revocation and audit.
- Visual: procedural Three.js villa, collision-aware first-person walking and mobile controls, GLB viewer, synthetic panoramas and visual hotspot editor, dimension-based local floor plan and GLB export, non-generative photo adjustment and before/after, private source/output review, published media gallery/lightbox.
- Media and management: S3 adapter, private staging, approval/publish, rename/order/archive/restore, batch upload/compression/progress, cover and captions, short MP4 range playback, separate document vault with explicit grants/expiry/review/access audit, transactional draft CSV import, export, owner search/pagination, agent reports and calendar.
- Growth: campaign links/UTM, printable brochure, rule-based multi-turn Hindi/English catalog assistant with optional validated OpenAI filter interpreter, branding, PWA metadata, isolated two-hour server-backed practice workspace, local automation simulation with consent/opt-out, job history and internal follow-up rules.
- Optional real Meshy adapter (owner only; explicit consent, status/credits, private GLB import); optional OpenAI Responses API filter adapter (sign-in, opt-in, 10/user and 50/org attempts per UTC day). Neither is enabled or live-tested. Never treat synthetic geometry as a verified reconstruction.
- CI 45825079526 passed on code commit 74e13b27472a23926d15b080975adf5091ae4496: 32 unit, 11 database integration and 16 browser tests, repeated migrations/seed, TypeScript, production build and HTTP smoke. Subsequent changes are documentation only.

## Remaining live dependencies
Dedicated Neon connection unavailable through connector; Vercel project creation previously returned 403. No S3 bucket/credentials configured. No actual Meta, WhatsApp, Instagram or calling integrations; only simulation/internal attribution. Actual provider calls, large media uploads, verified property photographs, accurate measured reconstruction, native device/PWA installation and comprehensive security/accessibility audit remain unverified. Preview code is not a live production deployment.

## December 1 release hardening
Rechecked Vercel team and repo: no matching project; project creation denied (403). Neon list/search connector methods unavailable. New readiness checks and request guards added in preview; no live provisioning or paid provider requests.

- Added owner storage usage inventory, shared quota across document/media/provider routes, bounded object reads, draft duplication and atomic bulk status changes with audit (migration 016). Latest browser and integration checks pending at this update.

- Added local CI-only filesystem object store, with loopback disposable database and temporary directory enforcement, plus actual binary upload/publish/permission browser workflow. This is not a live S3 connection.

## December 1 customer catalog expansion
- Streaming multipart bounds and explicit validation diagnostics for media and documents; fixed browser test waiting for the actual property UUID.
- Migration 017 records changes to asking price and purpose; public views only show changes between published fictional listings, never draft prices.
- Added per-square-foot asking price, ranked similar properties, customer preference recommendations, saved-property updates and cleanup of unavailable saved references.
- Added catalog-derived locality overview and individual pages for 10 areas; sale and rental medians are separate and explicitly fictional. Keyword search, maximum area, minimum bathrooms, same-purpose unit price sort, individual browser saved-search removal.
- No deployment or external provider activity in this batch. CI status recorded separately; cloud storage remains unverified.

Verified full CI 46656324344 on 19f5f18: 43 unit + 14 DB + 20 browser tests passed, including actual disposable-file upload workflow and saved updates. Latest search revision 301f814 passed unit/DB/typecheck/build; browser result not yet verified at documentation time. No Vercel operation performed in this batch.
