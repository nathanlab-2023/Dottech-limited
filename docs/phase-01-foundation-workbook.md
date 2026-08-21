# Phase 01 — Foundation & Design System Workbook

Detailed interactive implementation document

**Document status:** Interactive working document — editable, updated throughout discovery, design, build, QA and launch.

**One Partner. Complete Solutions.** — Working architecture document
DOT TECH LIMITED | DIGITAL PLATFORM

## 1. Purpose

Phase 01 establishes the architecture and design foundation on which every later phase will depend. It is not simply a visual design phase: it defines the repository, application boundaries, design tokens, reusable components, information architecture, data boundaries, accessibility, quality gates and deployment conventions.

**Phase 1 principle:** Design once, codify once, reuse everywhere. The public website, admin system and client portal must consume the same foundational design language.

## 2. Phase 1 Scope Map

| Workstream | Outputs | Decision owner | Status |
|---|---|---|---|
| Product definition | North-star journey, audiences, goals | Product owner | ☐ |
| Information architecture | Navigation, taxonomy, URL strategy | Product + Design | ☐ |
| UX architecture | Page templates, core flows, interaction rules | Design lead | ☐ |
| Design system | Tokens, components, patterns, motion | Design lead | ☐ |
| Monorepo | Apps/packages/workspace conventions | Technical lead | ☐ |
| Application architecture | Web/admin/API domains | Technical lead | ☐ |
| Data model | Core entities and relationships | Technical lead | ☐ |
| Security baseline | Auth, RBAC, secrets and audit requirements | Technical lead | ☐ |
| QA baseline | Test strategy and CI gates | QA lead | ☐ |
| Deployment | Staging/production topology | Operations | ☐ |

## 3. Product Goals

- [ ] Create a premium, credible technology-company experience.
- [ ] Express the One Partner. Complete Solutions. proposition consistently.
- [ ] Make six source-defined service divisions easy to discover.
- [ ] Turn exploration into meaningful consultation requests.
- [ ] Build a foundation reusable by admin and client portal applications.
- [ ] Make future solution recommendation and automation possible without changing the core architecture.

## 4. Information Architecture

```
PUBLIC
/
├── about/
├── services/
│   ├── technology-infrastructure/
│   ├── software-cloud-digital/
│   ├── artificial-intelligence-data/
│   ├── cybersecurity/
│   ├── smart-workplace/
│   └── technical-training/
├── solutions/
├── industries/
├── projects/
├── insights/
├── resources/
├── careers/
├── contact/
└── request-a-consultation/

SYSTEM
├── portal/
└── admin/
```

- [ ] Validate labels against company profile.
- [ ] Approve navigation depth.
- [ ] Approve URL naming convention.
- [ ] Identify pages that need reusable templates.
- [ ] Identify SEO landing pages.

## 5. Signature Experience — The DOT

The design system should use the Dot motif as a recurring interaction device. It represents the central point where strategy, technology, implementation and support come together. The interaction should remain functional, not decorative.

```
                   AI & DATA
                       │
CYBERSECURITY ─────── DOT ─────── SOFTWARE
                       │
                SMART WORKPLACE
                       │
                 INFRASTRUCTURE
                       │
                    TRAINING
```

| Interaction | Trigger | Response | Reduced-motion fallback |
|---|---|---|---|
| Service focus | Hover/tap/focus | Central DOT updates service title and capabilities | Static capability panel |
| Service selection | Click/tap | Navigate to service detail | Standard link |
| Scroll | Viewport entry | Subtle connection-line reveal | Instant reveal |
| Keyboard | Focus | Visible focus state and readable panel | Same information without animation |

## 6. Design Tokens

| Token group | Define | Example decision |
|---|---|---|
| Brand colour | Primary, secondary, accent, neutral, state colours | Must be captured from approved brand assets before final lock |
| Typography | Display, heading, body, label, code | Large editorial hero + compact technical labels |
| Spacing | 4/8-point rhythm and section spacing | Predictable vertical rhythm |
| Radius | Card, input, modal, pill | Use a restrained radius system |
| Shadow | Card, floating, modal | Subtle, not glass-heavy everywhere |
| Motion | Duration, easing, reveal distance | Respect reduced-motion |
| Breakpoints | Mobile, tablet, desktop, wide | Content-driven, not device-driven |

## 7. Component Inventory

| Component | Purpose | States | Phase 1 acceptance |
|---|---|---|---|
| Button | Primary/secondary actions | default, hover, focus, disabled, loading | All states defined |
| Service Card | Service discovery | default, hover, focus | Keyboard accessible |
| Capability Grid | Capability browsing | default, selected | Responsive |
| Hero | Page introduction | image, video/static fallback | Responsive and performant |
| Navigation | Global routing | desktop, tablet, mobile | Keyboard/touch |
| Modal/Drawer | Focused actions | open, closing | Focus trap |
| Accordion | FAQs/details | open/closed | Accessible |
| Form Field | Lead data capture | default, error, success | Validation states |
| Status Badge | Workflow status | success, warning, error, neutral | Contrast-safe |
| Data Card | Admin/client metrics | loading, populated, error | Skeleton strategy |
| Command Search | Global navigation/search | open, results, empty | Keyboard shortcut |
| Toast | Transient feedback | success, error, info | Non-blocking |

## 8. Page Template System

| Template | Used by | Required blocks |
|---|---|---|
| Marketing landing | Home, About, Solution landing | Hero, narrative, proof, CTA |
| Service detail | Six service divisions | Hero, capabilities, approach, proof, FAQ, CTA |
| Industry detail | Industry pages | Challenges, recommended capabilities, projects, CTA |
| Project detail | Case studies | Challenge, solution, implementation, outcomes, gallery |
| Article | Insights | Header, body, related content, CTA |
| Resource | Downloads | Summary, metadata, access/download, related |

## 9. Monorepo Foundation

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
└── .github/workflows/
```

- [ ] Fresh checkout installs successfully.
- [ ] All apps compile independently.
- [ ] Shared packages can be imported by web/admin/API where appropriate.
- [ ] No application imports private implementation details from another application.
- [ ] Environment variables are centrally documented.
- [ ] Build and typecheck commands are deterministic.

> Repo note: already scaffolded (see [monorepo package.json](../package.json) and [docs/architecture/overview.md](architecture/overview.md)), with `packages/icons`, `packages/animations` and `packages/config` added beyond this list.

## 10. Application Boundaries

| Application | Owns | Must not own |
|---|---|---|
| web | Public experience, marketing pages, consultation UI | Admin-only business operations |
| admin | Content operations, leads, projects, analytics | Public presentation logic |
| api | Business rules, persistence, auth integration, events | Visual UI |

## 11. Core Data Model

```
Organization
 ├── Contact[]
 ├── Enquiry[]
 ├── Consultation[]
 ├── Proposal[]
 └── Project[]
      ├── ProjectMilestone[]
      ├── ProjectDocument[]
      └── SupportRequest[]

Content
 ├── Service
 ├── ServiceCapability
 ├── Solution
 ├── Industry
 ├── ProjectCaseStudy
 ├── Article
 ├── Resource
 ├── FAQ
 └── Media
```

- [ ] Every entity has a stable identifier.
- [ ] Audit fields are defined.
- [ ] Lifecycle/status fields are defined.
- [ ] Public versus private visibility is explicit.
- [ ] Relationships are documented before implementation.

## 12. Consultation UX Specification

| Step | User input | Validation | System action |
|---|---|---|---|
| 1 | What do you need help with? | At least one service/capability | Create draft consultation |
| 2 | Organization and contact details | Required fields | Validate organization/contact |
| 3 | Business challenge/objective | Minimum meaningful description | Attach requirement notes |
| 4 | Preferred engagement/timeframe | Valid option | Store preference |
| 5 | Review & submit | All required fields complete | Create consultation + reference |
| 6 | Confirmation | N/A | Notify user + route internally |

## 13. Accessibility & Inclusive Interaction

- [ ] All interactive components have keyboard states.
- [ ] Focus order is logical.
- [ ] Dialogs and drawers restore focus correctly.
- [ ] Forms expose labels, errors and success messages.
- [ ] Motion can be reduced.
- [ ] Images require meaningful alternative text rules.
- [ ] Charts and visualizations have text equivalents.
- [ ] Colour is not the only indicator of status.

## 14. Responsive UX Rules

| Pattern | Desktop | Mobile behavior |
|---|---|---|
| Header | Full navigation + CTA | Menu drawer + persistent CTA |
| Hero | Large visual + copy | Stacked copy + optimized visual |
| Service grid | 3–6 columns | 1–2 columns/swipe |
| Case studies | Cards/grid | Swipe/stack |
| Forms | Multi-column where useful | Single column |
| Command search | Keyboard + click | Tap + accessible trigger |

## 15. Engineering Quality Gates

- [ ] Lint passes.
- [ ] Typecheck passes.
- [ ] Unit test command is established.
- [ ] Build passes for web, admin and API.
- [ ] E2E smoke test covers homepage and consultation entry.
- [ ] Dependency/security checks run in CI.
- [ ] Production environment variables are documented but secrets are not stored in source.
- [ ] Logging strategy is defined.

## 16. UX Testing Sessions

| Scenario | Success condition | Observed issue | Decision |
|---|---|---|---|
| Find cybersecurity services | User reaches Cybersecurity page in <= 3 actions | | |
| Find help for a new office | User discovers smart workplace + infrastructure solution | | |
| Request consultation | User can submit without assistance | | |
| Find a project | User can filter by service or industry | | |
| Navigate on mobile | User reaches Services, Projects and Contact comfortably | | |

## 17. Architecture Decision Record Template

| Decision | Options | Chosen | Why | Date | Owner |
|---|---|---|---|---|---|
| Frontend framework | Option A / B / C | | | | |
| API architecture | REST / RPC / hybrid | | | | |
| CMS model | Headless / integrated | | | | |
| Database | Relational / other | | | | |
| Storage | Object storage option | | | | |
| Auth | Auth provider / custom boundary | | | | |
| Hosting | Current VPS / cloud target | | | | |

## 18. Phase 1 Implementation Backlog

| ID | Task | Discipline | Priority | Status |
|---|---|---|---|---|
| P1-001 | Initialize monorepo | Technical | High | ☐ |
| P1-002 | Create web/admin/api app shells | Technical | High | ☐ |
| P1-003 | Define design tokens | Design | High | ☐ |
| P1-004 | Build foundational UI primitives | Design/FE | High | ☐ |
| P1-005 | Create navigation taxonomy | Product | High | ☐ |
| P1-006 | Create page-template wireframes | UX | High | ☐ |
| P1-007 | Prototype DOT interaction | UX/FE | Medium | ☐ |
| P1-008 | Define core entity model | Backend | High | ☐ |
| P1-009 | Define auth/RBAC boundary | Backend/Security | High | ☐ |
| P1-010 | Set up CI checks | DevOps | High | ☐ |
| P1-011 | Set up staging conventions | DevOps | Medium | ☐ |
| P1-012 | Run accessibility review | QA/Design | High | ☐ |
| P1-013 | Run responsive review | QA/Design | High | ☐ |
| P1-014 | Phase 1 acceptance review | All | High | ☐ |

> Repo note: P1-001 and P1-002 are already complete from the initial scaffolding pass.

## 19. Phase 1 Exit Criteria

- [ ] The architecture is documented and understood by the implementation team.
- [ ] The monorepo can be cloned, installed and built from scratch.
- [ ] The design system can produce the primary public website page types.
- [ ] The six service divisions are represented in the information architecture.
- [ ] The consultation workflow exists as a testable prototype.
- [ ] Accessibility and responsive behavior are included in component definitions.
- [ ] Data entities required for later CMS/portal phases are documented.
- [ ] Deployment, environment and CI conventions are documented.
- [ ] Open architecture decisions are recorded with owners and deadlines.

## 20. Phase 1 Review Record

| Reviewer | Role | Decision | Notes | Date |
|---|---|---|---|---|
| | Business/Product | | | |
| | Design | | | |
| | Technical | | | |
| | QA | | | |
| | Operations | | | |

## 21. Source Alignment Note

The foundation uses the source profile's documented positioning: Dot Tech is an end-to-end technology and workplace transformation partner, with six service divisions and a lifecycle spanning consultation, design, procurement, implementation, training and ongoing support. The website proposal/agreement is treated as the project-specific requirements source, while the profile is treated as the authoritative service and company-positioning source.
