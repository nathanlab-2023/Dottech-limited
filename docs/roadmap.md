# Digital Platform Master Roadmap

Six-phase architecture, product, UX, engineering, operations and delivery roadmap.

**Document status:** Interactive working document — editable, updated throughout discovery, design, build, QA and launch.

**One Partner. Complete Solutions.** — Working architecture document
DOT TECH LIMITED | DIGITAL PLATFORM

## 1. Executive Definition

This master roadmap defines the full Dot Tech digital platform from foundational design through enterprise-scale digital services. It treats the public website as the primary digital front door and connects it to a CMS, lead/consultation workflows, administration, analytics, client portal capabilities and future automation.

**North-star experience:** One digital system should let a visitor discover a capability, understand a relevant solution, begin a consultation, become a qualified lead, transition into a client relationship and continue through project delivery and support.

## 2. Source-Aligned Business Model

| Primary service division | Digital expression | Cross-platform role |
|---|---|---|
| Technology Infrastructure & Systems Integration | Service pages, capability catalogue, solution bundles, project evidence | Infrastructure assessments, project requests, delivery workspaces |
| Software, Cloud & Digital Solutions | Software/ERP/CRM/cloud solution pages | Consultation, proposal, implementation and support workflows |
| Artificial Intelligence & Data Solutions | AI/data capability explorer, insights, case studies | Future recommendation/automation layer |
| Cybersecurity Solutions | Security services, posture education, case studies, resource centre | Security consultation and support pathways |
| Smart Workplace Design & Interior Solutions | Interactive workspace storytelling and project galleries | Design/fit-out enquiries and project workspaces |
| Technical Training & Capacity Development | Training catalogue, programme pages and learning pathways | Training registration and client learning workflows |

Source basis: *Dot Tech Website Final Proposal & Agreement.pdf* and *DOT Tech Profile.pdf*. The profile defines Dot Tech as an end-to-end technology and workplace transformation partner and establishes the six service divisions above.

## 3. Six-Phase Delivery Model

| Phase | Name | Primary outcome | Key interfaces |
|---|---|---|---|
| 01 | Foundation & Design System | A production-ready visual, technical and architectural foundation | Design system, repo, architecture, UX foundations |
| 02 | Public Website | Premium public-facing Dot Tech website | www site, SEO, content, lead CTAs |
| 03 | CMS & Administration | Content and operational management | Admin, CMS, CRM-lite, analytics |
| 04 | Client Digital Platform | Client relationship and project workspace | Portal, projects, documents, support |
| 05 | Intelligence & Automation | Recommendation, automation and AI-assisted journeys | Service finder, workflows, AI assistant |
| 06 | Enterprise Expansion | Scale into managed digital services | Integrations, managed service workflows, ecosystem |

## 4. Master Architecture

```
Internet
  │
  ├── Public Website ───────────────┐
  ├── Client Portal ────────────────┤
  └── Admin / CMS ──────────────────┤
                                    ▼
                              Application API
                                    │
                ┌───────────────────┼───────────────────┐
                │                   │                   │
             Auth/RBAC          Content/CRM         Workflows
                │                   │                   │
                └───────────────────┼───────────────────┘
                                    │
                ┌───────────────────┼───────────────────┐
                ▼                   ▼                   ▼
             PostgreSQL           Redis             Object Storage
                │                                       │
                └───────────────────┬───────────────────┘
                                    ▼
                             Integrations
                     Email • Analytics • Notifications
```

## 5. Monorepo End State

```
dottech-platform/
├── apps/
│   ├── web/
│   ├── admin/
│   └── api/
├── packages/
│   ├── ui/
│   ├── design-system/
│   ├── layouts/
│   ├── auth/
│   ├── database/
│   ├── cms/
│   ├── analytics/
│   ├── email/
│   ├── validators/
│   ├── types/
│   └── utils/
├── content/
├── database/
├── infrastructure/
├── docs/
├── scripts/
└── .github/workflows/
```

> Repo note: the scaffolded monorepo in this repository extends this list with `packages/icons`, `packages/animations` and `packages/config` (see [docs/architecture/overview.md](architecture/overview.md)).

## 6. Phase 01 — Foundation & Design System

**Goal:** establish the single source of truth for visual language, information architecture, repository conventions, domain boundaries, data contracts and quality gates.

- [ ] Repository initialized with package manager, workspace and task runner conventions.
- [ ] Application boundaries defined for web, admin and API.
- [ ] Design tokens defined for typography, colour, spacing, radius, shadows and motion.
- [ ] Core component inventory approved.
- [ ] Navigation and page taxonomy approved.
- [ ] Accessibility baseline defined.
- [ ] Responsive breakpoints and interaction rules approved.
- [ ] Core data entities and relationships modelled.
- [ ] Environment/secrets strategy documented.
- [ ] CI quality gates documented.
- [ ] Staging and production topology documented.
- [ ] Phase 1 acceptance review completed.

### Phase 01 deliverables

| Deliverable | Acceptance signal |
|---|---|
| Design system specification | Tokens, components, states and usage rules are documented |
| Information architecture | Navigation, page hierarchy and URLs approved |
| Monorepo foundation | Apps/packages build successfully from a clean checkout |
| Architecture decision record set | Key decisions have rationale and owners |
| Prototype flows | Home, services, consultation and responsive navigation flows are testable |
| Engineering quality baseline | Lint/typecheck/test/build checks run in CI |

## 7. Phase 02 — Public Website

**Goal:** deliver the premium brand experience and the primary visitor-to-consultation journey.

- [ ] Homepage with signature DOT interaction
- [ ] About and company narrative
- [ ] All six service divisions
- [ ] Solution architecture and solution landing pages
- [ ] Industry pages
- [ ] Projects and case studies
- [ ] Insights and resources
- [ ] Contact and consultation workflows
- [ ] Global search
- [ ] SEO, structured metadata and sitemap
- [ ] Responsive/mobile experience
- [ ] Accessibility and performance verification

| Primary page | Core interactions |
|---|---|
| Home | Service explorer, capability navigator, project carousel, CTA routing |
| Services | Filter, compare, browse capabilities, related industries |
| Service detail | Capability tabs, approach timeline, project evidence, consultation CTA |
| Solutions | Business-problem-to-capability mapping |
| Industries | Sector challenges, recommended capabilities, projects |
| Projects | Search/filter, case-study details, galleries |
| Insights | Search, categories, article detail, related content |
| Consultation | Multi-step intake, service selection, confirmation/reference |

## 8. Phase 03 — CMS & Administration

**Goal:** remove the need for developers to manage everyday website content and create an operational command centre.

- [ ] CMS content types created
- [ ] Draft/review/publish workflow defined
- [ ] Media library available
- [ ] Service and solution catalogues manageable
- [ ] Project/case-study management available
- [ ] Lead/enquiry/consultation queues available
- [ ] Roles and permissions implemented
- [ ] Analytics dashboard available
- [ ] Notification templates manageable
- [ ] Audit log enabled

## 9. Phase 04 — Client Digital Platform

**Goal:** turn a successful enquiry into an ongoing client workspace.

- [ ] Client authentication
- [ ] Organization and contact profiles
- [ ] Project dashboard
- [ ] Milestones and progress
- [ ] Documents
- [ ] Approvals and change requests
- [ ] Support requests
- [ ] Notifications
- [ ] Meeting/communication history
- [ ] Client profile and preferences

## 10. Phase 05 — Intelligence & Automation

**Goal:** make the platform actively assist visitors, sales teams and delivery teams while remaining grounded in the approved Dot Tech service catalogue.

- [ ] Rules-based service finder
- [ ] Lead qualification workflow
- [ ] Automated lead routing
- [ ] Follow-up reminders
- [ ] Content recommendations
- [ ] AI assistant grounded on approved content
- [ ] Proposal/brief preparation support
- [ ] Operational workflow automation
- [ ] Analytics-based insight generation

## 11. Phase 06 — Enterprise Expansion

**Goal:** evolve the platform into an extensible digital operating layer for broader managed services, integrations and regional growth.

- [ ] CRM/ERP/finance integrations where required
- [ ] Managed-service workflows
- [ ] Advanced project/service management
- [ ] Partner ecosystem integrations
- [ ] Advanced reporting and BI
- [ ] Multi-organization capabilities
- [ ] Regional/localization support
- [ ] Enterprise SSO where required
- [ ] Disaster recovery and resilience improvements

## 12. Cross-Phase Interactive Workflows

| Workflow | Phase introduced | Final state |
|---|---|---|
| Visitor → consultation | 01–02 | Multi-step consultation with routing |
| Consultation → lead | 02–03 | Tracked qualification pipeline |
| Lead → proposal | 03 | Commercial workflow |
| Client → project | 04 | Client workspace |
| Project → support | 04 | Support workflow |
| Visitor → recommendation | 05 | Rules/AI service discovery |
| Delivery → managed service | 06 | Long-term service relationship |

## 13. Quality Gates

| Gate | Minimum standard |
|---|---|
| Design | Consistent tokens, states, spacing and responsive rules |
| Accessibility | Keyboard operability, focus handling, semantics, contrast and reduced-motion support |
| Security | Secret hygiene, validation, secure headers, RBAC and auditability |
| Performance | Optimized images, code splitting, caching strategy and measured page performance |
| Content | Approved Dot Tech services only; no invented capabilities |
| Engineering | Lint, typecheck, tests and production build pass |
| Operations | Logging, backup, monitoring and rollback approach documented |

## 14. Governance

| Role | Primary responsibility |
|---|---|
| Business owner | Approves scope, priorities and commercial messaging |
| Product owner | Owns backlog, acceptance criteria and release priorities |
| Design lead | Owns design system and experience consistency |
| Technical lead | Owns architecture and engineering quality |
| Content owner | Owns service, project and insight content |
| QA lead | Owns release verification |
| Operations | Owns deployment, monitoring, backup and incident readiness |

## 15. Interactive Master Status Board

| Area | Status | Owner | Next action | Evidence / link |
|---|---|---|---|---|
| Repository foundation | ☐ Not started | | | |
| Design system | ☐ Not started | | | |
| Information architecture | ☐ Not started | | | |
| Prototype | ☐ Not started | | | |
| Public website | ☐ Not started | | | |
| CMS/Admin | ☐ Not started | | | |
| Client portal | ☐ Not started | | | |
| Automation/AI | ☐ Not started | | | |
| Enterprise expansion | ☐ Not started | | | |

## 16. Phase Dependencies

```
Phase 01
  ├── unlocks Phase 02
  ├── defines reusable foundation for Phase 03
  └── establishes data contracts for Phase 04+

Phase 02 ──> lead / content requirements for Phase 03
Phase 03 ──> client/project data for Phase 04
Phase 04 ──> workflow data for Phase 05
Phase 05 ──> automation capability for Phase 06
Phase 06 ──> enterprise integrations and managed services
```

## 17. Definition of Done for the Whole Platform

- [ ] A visitor can understand Dot Tech's positioning within seconds.
- [ ] All six source-defined service divisions are represented accurately.
- [ ] A visitor can discover a solution by service, problem or industry.
- [ ] A visitor can submit a consultation request and receive a reference.
- [ ] Internal staff can manage content and enquiries without code changes.
- [ ] Clients can access projects, documents and support in the portal.
- [ ] The system can support future automation and AI without re-architecting the core.
- [ ] The design system keeps web, admin and portal experiences visually consistent.
- [ ] The platform has documented security, accessibility, performance and operational controls.
