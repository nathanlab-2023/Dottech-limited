# Digital Platform Master Roadmap

Six-phase architecture, product, UX, engineering, operations and delivery roadmap.

**Document status:** Active implementation roadmap — updated continuously from repository state, CI verification and production-readiness audits.

**North star:** One digital system should let a visitor discover a capability, understand a relevant solution, begin a consultation, become a qualified lead, transition into a client relationship and continue through project delivery and support.

## 1. Current Platform State — September 2026

The repository has progressed beyond the original foundation-only plan. The current implementation already includes a working monorepo foundation, database-backed public catalogue, CMS/content lifecycle, admin operational areas, project relationships, lead/enquiry/consultation workflows, attribution analytics, notifications, audit logging and CI/deployment automation.

The immediate priority is therefore **hardening and completing Phase 03**, while preparing the data and architecture needed for Phase 04.

### Status legend

- ✅ Implemented
- 🟡 In progress / hardening
- ⬜ Planned
- 🔴 Blocked / requires external configuration

## 2. Source-Aligned Business Model

| Primary service division | Digital expression | Current status |
|---|---|---|
| Technology Infrastructure & Systems Integration | Service pages, capability catalogue, solution bundles, project evidence | 🟡 DB-backed; content depth and project evidence continue to expand |
| Software, Cloud & Digital Solutions | Software/ERP/CRM/cloud solution pages | 🟡 DB-backed; content depth continues to expand |
| Artificial Intelligence & Data Solutions | AI/data capability explorer, insights, case studies | 🟡 DB-backed; content depth continues to expand |
| Cybersecurity Solutions | Security services, posture education, case studies, resource centre | 🟡 DB-backed; content depth continues to expand |
| Interior Design & Smart Workplace Solutions | Workspace storytelling, design services and project galleries | 🟡 DB-backed; naming is being standardized across documentation and UX |
| Technical Training & Capacity Development | Training catalogue, programme pages and learning pathways | 🟡 DB-backed; content depth continues to expand |

The catalogue is now intended to be administered from the database rather than duplicated in website source files. Public service and industry pages consume the API catalogue.

## 3. Delivery Status by Phase

| Phase | Name | Status | Current focus |
|---|---|---|---|
| 01 | Foundation & Design System | 🟡 Substantially implemented | Finish quality/documentation gaps and verification |
| 02 | Public Website | 🟡 Substantially implemented | Complete CMS-driven content coverage, SEO, accessibility and performance QA |
| 03 | CMS & Administration | 🟡 Active implementation | Backend hardening, remaining admin workflows, CMS completeness and operational QA |
| 04 | Client Digital Platform | ⬜ Next major phase | Client auth, portal, documents, approvals, support and project workspace |
| 05 | Intelligence & Automation | ⬜ Planned | Rules-based discovery first, then grounded AI/automation |
| 06 | Enterprise Expansion | ⬜ Planned | Integrations, managed services, reporting and regional scale |

## 4. Phase 01 — Foundation & Design System

### Completed / substantially implemented

- ✅ Monorepo with web, admin and API applications.
- ✅ Shared packages for authentication, database, UI, layouts, types, validators and utilities.
- ✅ Core design-system direction and reusable admin primitives.
- ✅ Application boundaries established for web, admin and API.
- ✅ PostgreSQL/Prisma data model established.
- ✅ Authentication, roles and centralized permission checks established.
- ✅ CI workflow established with dependency installation, Prisma validation/migrations, type checking, linting and build gates.
- 🟡 Architecture documentation is being synchronized with the current implementation.

### Remaining

- 🟡 Complete architecture decision records and ownership metadata.
- 🟡 Complete accessibility/performance baseline measurements.
- 🟡 Establish repeatable staging verification.
- 🟡 Finish production observability and incident-readiness documentation.

## 5. Phase 02 — Public Website

### Implemented

- ✅ Public services catalogue backed by the API/database.
- ✅ Public industries catalogue backed by the API/database.
- ✅ Service detail pages with metadata/canonical URLs.
- ✅ Industry detail pages with metadata/canonical URLs.
- ✅ Consultation multi-step intake with service interest and attribution.
- ✅ Public enquiry workflow.
- ✅ Public testimonials sourced from published CMS content; no fabricated testimonials.
- ✅ Published case-study route architecture.
- ✅ Analytics tracker capturing page views, attribution and session information.
- 🟡 Complete homepage content migration so all business-critical content is CMS-backed.
- 🟡 Complete public SEO, structured-data, accessibility and performance verification.
- 🟡 Complete project/case-study content population.

### Next actions

1. Audit every public route for hardcoded business claims/content.
2. Ensure all service, industry, testimonial and case-study relationships resolve from the database.
3. Add structured metadata/schema where appropriate.
4. Verify sitemap, robots, canonical URLs and social metadata.
5. Run responsive/accessibility/performance QA.

## 6. Phase 03 — CMS & Administration

**Current active phase.**

### Implemented

- ✅ CMS content types and lifecycle foundations.
- ✅ Draft/review/approval/publish/unpublish/archive workflow.
- ✅ Testimonial structured content and consent gate.
- ✅ Service catalogue administration.
- ✅ Industry catalogue administration.
- ✅ Service ↔ industry relationships.
- ✅ Project ↔ service and project ↔ industry relationships.
- ✅ Case-study ↔ project relationship.
- ✅ Lead queue and lead workflow.
- ✅ Enquiry and consultation operational queues.
- ✅ Project progress/milestone administration.
- ✅ Notifications queue/retry/diagnostics.
- ✅ Analytics dashboard with attribution, service-interest and operational-health views.
- ✅ Audit log foundation.
- ✅ Role/permission checks on administrative mutations.

### Backend hardening in progress

- 🟡 Stronger request payload limits and validation.
- 🟡 Public intake and analytics abuse controls/rate limiting.
- 🟡 Consistent API error mapping without leaking internal errors.
- 🟡 Security headers and state-changing request/origin protections.
- 🟡 Finite/range-safe pagination and analytics query parameters.
- 🟡 Resource-level authorization audit for every mutation.
- 🟡 Session lifecycle, login abuse protection and authentication hardening.
- 🟡 API decomposition: move business rules out of the monolithic HTTP router into domain modules.
- 🟡 CRM type-safety and security cleanup.
- 🟡 Automated API contract/security regression tests.

### Remaining admin UX work

- ⬜ Replace remaining browser prompts with confirmation/reason dialogs.
- ⬜ Complete standardized page headers and loading/error/empty states.
- ⬜ Add detail drawers for enquiries, consultations, notifications and audit records.
- ⬜ Complete project milestone editing UX.
- ⬜ Complete mobile settings navigation.
- ⬜ Expand analytics controls and conversion reporting.
- ⬜ Improve bulk actions and operational feedback consistency.

### Phase 03 acceptance criteria

- [ ] Staff can manage all public catalogue and CMS content without code changes.
- [ ] Publishing is permission-controlled, auditable and versioned.
- [ ] Public intake is validated, abuse-resistant and attributable.
- [ ] Every important administrative mutation is authorized and audited.
- [ ] API contract/security tests cover critical public and protected routes.
- [ ] CI passes cleanly on a production-equivalent build.
- [ ] Deployment reaches the server and completes migration/health checks.

## 7. Phase 04 — Client Digital Platform

**Start after Phase 03 reaches production-ready acceptance.**

- ⬜ Client authentication and organization membership.
- ⬜ Client/project dashboard.
- ⬜ Project milestones and progress visibility.
- ⬜ Documents and controlled file access.
- ⬜ Approvals and change requests.
- ⬜ Support requests.
- ⬜ Client notifications.
- ⬜ Meeting and communication history.
- ⬜ Client preferences/profile.
- ⬜ Resource-level authorization and tenant isolation.

### Phase 04 architectural prerequisite

The existing organization/contact/project model should become the foundation for a proper tenant-aware client portal. Client authorization must be based on organization membership and resource ownership, not merely a global authenticated-user check.

## 8. Phase 05 — Intelligence & Automation

The platform should introduce deterministic workflows before AI-dependent features.

- ⬜ Rules-based service finder.
- ⬜ Lead qualification rules.
- ⬜ Automated lead routing.
- ⬜ Follow-up reminders.
- ⬜ Content recommendations.
- ⬜ AI assistant grounded only in approved Dot Tech content.
- ⬜ Proposal/brief preparation support.
- ⬜ Operational workflow automation.
- ⬜ Analytics-based insight generation.

## 9. Phase 06 — Enterprise Expansion

- ⬜ CRM/ERP/finance integrations where required.
- ⬜ Managed-service workflows.
- ⬜ Advanced project/service management.
- ⬜ Partner ecosystem integrations.
- ⬜ Advanced reporting and BI.
- ⬜ Multi-organization capabilities.
- ⬜ Regional/localization support.
- ⬜ Enterprise SSO where required.
- ⬜ Disaster recovery and resilience improvements.

## 10. Cross-Phase Interactive Workflows

| Workflow | Current state | Target state |
|---|---|---|
| Visitor → service/industry discovery | ✅ DB-backed catalogue | Rules-based discovery and richer solution mapping |
| Visitor → consultation | ✅ Implemented | 🟡 Production QA and abuse protection |
| Consultation → lead | ✅ Implemented | 🟡 Qualification and routing automation |
| Enquiry → lead | ✅ Implemented | 🟡 Qualification and assignment automation |
| Lead → proposal | 🟡 Data foundation exists | ⬜ Commercial workflow |
| Project → case study | 🟡 Relationship implemented | ⬜ Complete content production workflow |
| Client → project | 🟡 Project model exists | ⬜ Client portal |
| Project → support | ⬜ Planned | ⬜ Support workflow |
| Visitor → recommendation | ⬜ Planned | ⬜ Rules/AI service discovery |
| Delivery → managed service | ⬜ Planned | ⬜ Long-term service relationship |

## 11. Data & Domain Architecture Priorities

### Current core domains

- Authentication and authorization
- Organizations and contacts
- Leads
- Enquiries
- Consultations
- Services
- Industries
- Projects and milestones
- CMS content and versions
- Notifications
- Analytics events and attribution
- Audit logs

### Next domain improvements

1. Establish clear domain-service boundaries around these entities.
2. Keep HTTP transport concerns out of business workflows.
3. Standardize validation and error types.
4. Enforce resource-level authorization.
5. Make transactions explicit around multi-record business operations.
6. Add indexes based on observed query patterns.
7. Define retention policies for analytics and audit data.
8. Establish tenant boundaries before client-portal rollout.

## 12. API Architecture Target

Current API routing is centralized in `apps/api/src/index.ts`. The target architecture is:

```text
HTTP / Transport
      │
      ├── Auth
      ├── CMS
      ├── Catalogue
      ├── Intake
      ├── Leads
      ├── Projects
      ├── Analytics
      └── Notifications
             │
             ▼
      Domain services
             │
      ┌──────┴──────┐
      ▼             ▼
 Validators     Authorization
      │             │
      └──────┬──────┘
             ▼
       Database workflows
             │
       Transactions
       Audit/versioning
```

The API router should eventually become a thin transport layer. This is an architectural refactor, not a prerequisite for every feature, and should be performed incrementally with contract tests protecting behavior.

## 13. Security & Operational Roadmap

### P0 / release blockers

- 🔴 Production deployment requires valid VPS deployment secrets/configuration; the current GitHub deployment workflow has previously failed at SSH because the server host input was missing.
- 🟡 CI must complete successfully before production promotion.
- 🟡 Database migrations must run before application rollout and be verified.
- 🟡 Production health checks must verify API and web availability.

### P1

- 🟡 Public endpoint rate limiting/abuse controls.
- 🟡 Strict request-size and field validation.
- 🟡 Security headers.
- 🟡 Centralized error mapping and server-side structured logging.
- 🟡 Authentication/session hardening.
- 🟡 Resource-level authorization audit.
- 🟡 Secret/configuration separation between build and runtime.
- 🟡 Backup verification and restore testing.

### P2

- ⬜ Distributed rate limiting when multiple API instances require it.
- ⬜ Centralized observability/metrics.
- ⬜ Formal retention and deletion policies.
- ⬜ Disaster-recovery exercises.

## 14. Quality Gates

| Gate | Current status | Minimum standard |
|---|---|---|
| Design | 🟡 | Consistent tokens, states, spacing and responsive rules |
| Accessibility | 🟡 | Keyboard operability, focus handling, semantics, contrast and reduced-motion support |
| Security | 🟡 | Validation, secure headers, RBAC, resource authorization and auditability |
| Performance | 🟡 | Optimized assets, caching and measured page performance |
| Content | 🟡 | Database-controlled, approved Dot Tech content; no invented capabilities |
| Engineering | 🟡 | Lint, typecheck, tests and production build pass |
| Operations | 🔴/🟡 | Deployment secrets, backups, migrations, health checks and rollback verified |

## 15. Immediate Execution Backlog

### Sprint A — Backend hardening

1. Complete API request validation and body-size controls.
2. Add public endpoint abuse/rate controls.
3. Normalize pagination and date-range parameters.
4. Centralize API error handling.
5. Add security headers and request-origin protections.
6. Audit every admin mutation for resource-level authorization.
7. Expand API contract/security tests.

### Sprint B — Admin completion

1. Replace prompts with dialogs.
2. Complete detail drawers.
3. Finish project milestone workflows.
4. Finish mobile settings UX.
5. Improve analytics conversion reporting.
6. Standardize operational feedback.

### Sprint C — Website/content completion

1. Remove remaining hardcoded business catalogue content.
2. Populate approved service/industry content.
3. Populate approved testimonials and case studies.
4. Complete project/case-study relationships.
5. Finish SEO/schema/accessibility/performance QA.

### Sprint D — Production readiness

1. Resolve GitHub deployment configuration.
2. Run clean CI.
3. Run database migrations against staging.
4. Verify backups and restore procedure.
5. Deploy to production.
6. Execute API/web health checks.
7. Perform smoke test of consultation → lead → admin workflow.

### Sprint E — Client platform foundation

1. Define tenant/organization membership model.
2. Define client authorization matrix.
3. Design portal information architecture.
4. Build project dashboard.
5. Add secure documents and approvals.

## 16. Master Status Board

| Area | Status | Next action |
|---|---|---|
| Repository foundation | ✅ | Close remaining documentation gaps |
| Design system | 🟡 | Complete QA/accessibility verification |
| Information architecture | 🟡 | Reconcile naming and navigation against DB catalogue |
| Public website | 🟡 | Complete CMS migration and QA |
| CMS/Admin | 🟡 | Backend hardening + remaining admin UX |
| Backend/API | 🟡 | Security, validation, decomposition and contract tests |
| Analytics/attribution | 🟡 | Add conversion/medium reporting and validate data quality |
| Client portal | ⬜ | Begin architecture after Phase 03 gate |
| Automation/AI | ⬜ | Start with deterministic service/lead workflows |
| Enterprise expansion | ⬜ | Plan after client platform foundations |
| Production deployment | 🔴 | Configure VPS secrets and verify deployment |

## 17. Phase Dependencies

```text
Foundation
   │
   ├── Public Website ─────────┐
   │                           ▼
   └── CMS/Admin ───────> Production-ready platform
                               │
                               ▼
                        Client Platform
                               │
                               ▼
                     Intelligence/Automation
                               │
                               ▼
                      Enterprise Expansion
```

## 18. Definition of Done for the Current Release

- [ ] All six service divisions are consistently represented in database, UI, documentation and consultation taxonomy.
- [ ] Public catalogue is database-driven.
- [ ] Staff can manage catalogue and CMS content without code changes.
- [ ] Testimonials require consent and follow the content lifecycle.
- [ ] Case studies can be linked to projects and catalogue relationships.
- [ ] Consultation and enquiry submissions create attributable operational records.
- [ ] Analytics reports acquisition and service-interest data accurately.
- [ ] Critical administrative mutations are permission-controlled and audited.
- [ ] Public endpoints have strict validation and abuse controls.
- [ ] CI passes cleanly.
- [ ] Production deployment succeeds with migrations and health checks.
- [ ] Smoke tests cover the visitor → consultation → lead → admin path.

## 19. Definition of Done for the Whole Platform

- [ ] A visitor can understand Dot Tech's positioning quickly.
- [ ] All six source-defined service divisions are represented accurately.
- [ ] Visitors can discover solutions by service, problem or industry.
- [ ] Visitors can submit consultation requests and receive references.
- [ ] Staff can manage content and operational workflows without code changes.
- [ ] Clients can securely access projects, documents and support.
- [ ] Automation and AI operate on governed, approved data and content.
- [ ] The design system keeps web, admin and portal experiences consistent.
- [ ] Security, accessibility, performance, backup, monitoring and recovery controls are documented and tested.
