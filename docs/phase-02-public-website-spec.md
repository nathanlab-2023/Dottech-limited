# Phase 02 — Public Website Functional Specification

Detailed Content, Interaction, Component and Workflow Specification

**Purpose:** Translate the approved Phase 1 foundation into the complete public Dot Tech web experience, from first visit through service discovery, credibility building, consultation submission and post-submission acknowledgement.

**One Partner. Complete Solutions.**
DOT TECH LIMITED | PHASE 02 FUNCTIONAL SPECIFICATION

## 1. Phase 2 Scope and Source Alignment

This phase covers the public-facing digital experience. The supplied Dot Tech profile establishes six service divisions: Technology Infrastructure & Systems Integration; Software, Cloud & Digital Solutions; Artificial Intelligence & Data Solutions; Cybersecurity Solutions; Smart Workplace Design & Interior Solutions; and Technical Training & Capacity Development. The public website must represent these accurately. The website proposal/agreement remains the project-specific requirements source.

| Area | Phase 2 responsibility | Out of scope unless separately approved |
|---|---|---|
| Brand experience | Public visual identity, page hierarchy, interaction language | Unapproved brand changes |
| Content experience | Service, solution, industry, project, insight and resource presentation | Invented service claims |
| Lead capture | Enquiry, consultation and contact workflows | Full CRM automation |
| Public search | Search and discovery across published content | Private client data |
| Client access | Entry point/link to portal where applicable | Full client portal implementation |
| Admin operations | Content consumed from the CMS foundation | Full admin implementation |

## 2. Site Information Architecture

```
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
```

### 2.1 Global navigation

| Navigation item | Primary intent | Secondary interaction |
|---|---|---|
| Home | Understand Dot Tech positioning | Explore services/solutions |
| About | Trust and company story | Mission, vision, values, edge |
| Services | Understand what Dot Tech provides | Browse six divisions |
| Solutions | Understand what Dot Tech can solve | Problem/outcome discovery |
| Industries | Understand sector relevance | Recommended services |
| Projects | See proof | Filter/case studies |
| Insights | Learn | Search/filter/read |
| Resources | Download/reference | Search/filter/download |
| Contact | Start conversation | Route by enquiry type |
| Request a Consultation | High-intent conversion | Structured intake |

## 3. Homepage Functional Structure

```
HEADER
  ↓
HERO
  ↓
DOT / CAPABILITY NAVIGATOR
  ↓
SIX SERVICE DIVISIONS
  ↓
INTEGRATED SOLUTIONS
  ↓
INDUSTRIES
  ↓
TRANSFORMATION PROCESS
  ↓
FEATURED PROJECTS
  ↓
WHY DOT TECH
  ↓
QUALITY / RISK / TRUST
  ↓
INSIGHTS / RESOURCES
  ↓
PRIMARY CTA
  ↓
FOOTER
```

| Section | Content | Interaction | Conversion role |
|---|---|---|---|
| Hero | One Partner. Complete Solutions. positioning | Primary/secondary CTAs | Immediate orientation |
| DOT navigator | Six service connections | Hover/focus/tap/select | Service discovery |
| Service divisions | Six approved divisions | Cards → service detail | Capability exploration |
| Solutions | Outcome/problem-led groups | Browse → solution detail | Cross-service discovery |
| Industries | Sectors served | Select sector | Relevance |
| Process | Consult → design → implementation → training/support story | Scroll/step reveal | Reduce uncertainty |
| Projects | Selected evidence | Carousel/filter | Trust |
| Why Dot Tech | One partner, end-to-end, integrated, future-ready, etc. | Expand/detail | Differentiation |
| Insights | Articles/resources | Read/related | Education |
| CTA | Consultation/contact | Form entry | Conversion |

## 4. Signature DOT Interaction

```
                AI & DATA
                    │
CYBERSECURITY ──── ● DOT ● ──── SOFTWARE
                    │
             SMART WORKPLACE
                    │
              INFRASTRUCTURE
                    │
                 TRAINING
```

### 4.1 Interaction states

| State | Behavior |
|---|---|
| Idle | Central DOT visible with subtle motion where motion is allowed. |
| Hover/focus service | Service label/capability panel appears; related connection is emphasized. |
| Tap/click service | Navigate to corresponding service detail page. |
| Keyboard focus | Visible focus ring and equivalent readable content. |
| Reduced motion | No continuous motion; static visual hierarchy retained. |
| Mobile | Convert diagram into a selectable service navigator rather than relying on hover. |

### Workflow 1 — DOT service exploration

1. Visitor reaches the DOT navigator.
2. System supports pointer, touch and keyboard interaction.
3. Selected service becomes visually dominant.
4. Capability summary appears.
5. Visitor chooses Explore Service.
6. System routes to the canonical service page while preserving selected service context.
7. Related solution, industry and project links appear in the same context.

## 5. Service Architecture

### 5.1 Six service divisions

| Service division | Capability content from source profile |
|---|---|
| Technology Infrastructure & Systems Integration | Enterprise Network Design & Deployment; Structured Cabling Systems; Data Centre Design & Setup; Server & Storage Solutions; CCTV Surveillance Systems; Access Control & Biometric Systems; Point of Sale (POS) Systems; Enterprise Hardware Supply; Internet & Connectivity Solutions; IoT Device Deployment; Systems Integration; Infrastructure Upgrades; Hardware Lifecycle Management. |
| Software, Cloud & Digital Solutions | Custom Software Development; Mobile Applications; ERP Solutions; CRM Systems; Business Process Automation; Systems Integration; API Development; Cloud Migration; Cloud Infrastructure Management; Multi-Cloud Solutions; Software Licensing; Digital Transformation Consulting. |
| Artificial Intelligence & Data Solutions | Artificial Intelligence Solutions; Machine Learning Applications; Business Intelligence Dashboards; Data Analytics; Data Warehousing; AI Assistants; Predictive Analytics; Workflow Automation. |
| Cybersecurity Solutions | Security Risk Assessments; Penetration Testing; Identity & Access Management; Endpoint Security; Security Monitoring; Governance & Compliance Advisory; Digital Forensics; Incident Response; Security Awareness Training. |
| Smart Workplace Design & Interior Solutions | Office Space Planning; Interior Design; Workspace Layout Design; Office Furniture Supply & Installation; Server Room Planning; ICT Room Design; Cable Ducting & Trunking; Structured Cable Management; Boardroom Design; Smart Office Integration; Workplace Renovations; Technology Fit-Outs. |
| Technical Training & Capacity Development | Professional Technical Certification Programs; End-User Training; Executive Technology Briefings; Technology Adoption Programs; Cybersecurity Awareness Training; Corporate Technical Workshops; Customized Capacity Building Programs. |

### 5.2 Service detail template

```
/services/[service-slug]
├── Hero
├── Service overview
├── Capabilities
├── Service approach
├── Technology / solution ecosystem
├── Industries
├── Featured projects
├── Related insights
├── FAQ
└── Consultation CTA
```

### Workflow 2 — service page journey

1. Visitor opens a service page.
2. Hero communicates service value and scope.
3. Visitor browses capabilities.
4. Visitor expands detailed capability cards or anchors.
5. Visitor views approach/process.
6. Visitor views sector relevance and project evidence.
7. Visitor opens related insights/resources.
8. Visitor chooses consultation; form opens with the service preselected.
9. On submission, the service context is included in the enquiry/consultation record.

## 6. Solutions Architecture

Solutions are cross-service groupings that explain how several capabilities can combine around a business outcome. They must not replace or rename the six source-defined service divisions.

| Solution archetype | Possible service composition | User question answered |
|---|---|---|
| Digital transformation | Software + Cloud + AI/Data + Training | How do we modernize our operations? |
| Smart office | Smart Workplace + Infrastructure + Cybersecurity + Software/IoT | How do we create a technology-enabled workplace? |
| Secure enterprise | Cybersecurity + Infrastructure + Software/Identity | How do we protect our organization? |
| Business automation | Software + AI/Data + Integration | How do we reduce repetitive work? |
| Technology modernization | Infrastructure + Cloud + Software + Security | How do we upgrade legacy environments? |

### Workflow 3 — solution discovery

1. Visitor selects a business outcome or challenge.
2. Solution page explains the challenge in business language.
3. Page maps the outcome to relevant Dot Tech service capabilities.
4. Visitor inspects contributing service areas.
5. Project evidence and industry examples appear where available.
6. Visitor selects one or more relevant areas.
7. Consultation form receives the solution context and selected services.

## 7. Industry Experience

| Industry from profile | Website behavior |
|---|---|
| Government and Public Institutions | Present approved infrastructure, cybersecurity, digital transformation and training relevance. |
| Corporate Organizations | Present integrated workplace, software, infrastructure, security and transformation relevance. |
| Financial Institutions | Present approved security, infrastructure, software and data relevance. |
| Educational Institutions | Present digital infrastructure, connectivity, software, smart workplace and training relevance. |
| Healthcare Providers | Present supported secure infrastructure, systems, connectivity and compliance-related relevance. |
| Manufacturing Companies | Present infrastructure, automation, IoT, data and workplace relevance where approved. |
| Telecommunications Companies | Present infrastructure, systems integration and security relevance. |
| NGOs and Development Organizations | Present scalable infrastructure, digital solutions, training and support relevance. |
| Commercial Enterprises | Present business systems, infrastructure, security and automation relevance. |
| SMEs and Growing Businesses | Present scalable infrastructure and software/cloud/digital relevance. |
| Hospitality Industry | Present smart workplace, connectivity, security and systems relevance. |
| Industrial Facilities | Present infrastructure, security, IoT and integration relevance. |

### Workflow 4 — industry discovery

1. Visitor chooses an industry.
2. System presents approved industry-specific challenges and Dot Tech capabilities.
3. Visitor explores related services/solutions.
4. Relevant public projects are shown where available.
5. Visitor opens consultation with industry context preselected.

## 8. Projects & Case Studies

### 8.1 Project index

| Feature | Behavior |
|---|---|
| Search | Keyword search across approved public project metadata |
| Industry filter | Filter by sector |
| Service filter | Filter by Dot Tech service division |
| Tag filter | Filter by technology/theme |
| Featured projects | Curated editorial selection |
| Project detail | Challenge → solution → implementation → approved results/evidence |
| Gallery | Responsive imagery with meaningful alt text |
| CTA | Connect project to relevant service/consultation |

### Workflow 5 — project discovery

1. Visitor opens Projects.
2. System shows featured/recent/curated public projects.
3. Visitor filters by industry or service.
4. Results update while preserving filter state.
5. Visitor opens project detail.
6. Project links back to involved service divisions and related industries.
7. Visitor can start consultation from the project context.

### 8.2 Case-study content structure

```
Project
├── title
├── client/sector (public-safe)
├── challenge
├── requirements
├── solution
├── services involved
├── implementation narrative
├── technology/tools (approved)
├── outcomes/results (approved)
├── gallery
├── related services
├── related industries
└── CTA
```

## 9. Insights and Resources

### 9.1 Insights

| Content type | Core behavior |
|---|---|
| Technology insight | Article + related services |
| Cybersecurity insight | Article + security CTA |
| AI/data insight | Article + AI/data CTA |
| Infrastructure insight | Article + infrastructure CTA |
| Smart workplace insight | Article + workplace CTA |
| Training insight | Article + programme CTA |
| Company news | Article + relevant company CTA |

### Workflow 6 — reader to lead

1. Visitor reaches an article.
2. Article provides useful content and context.
3. Related services are presented contextually.
4. Related project/resource evidence appears where available.
5. Reader can request a consultation or continue to related content.
6. Conversion context can be associated with analytics and, where approved, the resulting enquiry.

### 9.2 Resources

```
/resources
├── company-profile
├── brochures
├── service-catalogues
├── guides
├── whitepapers
├── case-studies
└── downloads
```

### Workflow 7 — resource download

1. Visitor opens resource detail.
2. System displays title, type, summary and access requirement.
3. If unrestricted, the file is delivered securely.
4. If gated, required fields are collected and validated.
5. Approved conversion analytics are recorded.
6. Visitor receives next-step content or consultation options.

## 10. Contact and Conversion System

| Route | Required information | Destination |
|---|---|---|
| General enquiry | Name, organization, contact, message | General enquiries |
| Request consultation | Need, organization, challenge, timing, contact | Consultation workflow |
| Request proposal | Requirement/project context, organization, contact | Commercial queue |
| Technical support | Relationship/issue details | Support pathway or portal |
| Training | Programme interest, participant/context, contact | Training workflow |
| Partnership | Organization, proposition, contact | Partnership pathway |
| Careers | Candidate information and attachments | Recruitment process |

## 11. Detailed Consultation Workflow

### 11.1 Form steps

| Step | UI | Validation | Persistent data |
|---|---|---|---|
| 1. Need | Select service area(s) or 'Not sure' | At least one selection unless not sure | Service context |
| 2. Organization | Company/organization + contact | Required/format checks | Organization/contact |
| 3. Objective | Business challenge/outcome description | Meaningful description | Requirement summary |
| 4. Timing | Timeframe + engagement preference | Valid options | Preferences |
| 5. Review | Summary + edit | All required data complete | Submission payload |
| 6. Confirmation | Reference + next-step information | Submission successful | Reference/timestamp |

### Workflow 8 — successful submission

1. User opens consultation.
2. User selects service need.
3. User enters organization/contact details.
4. User explains objective/challenge.
5. User provides timing/preferences.
6. User reviews complete request.
7. Server performs final validation and idempotency check.
8. System creates consultation with a unique reference.
9. System links to existing contact/organization where appropriate.
10. System applies initial routing metadata.
11. Visitor receives acknowledgement.
12. Internal queue receives notification.
13. Conversion event is recorded.

### Workflow 9 — validation failure

1. Required/invalid field is detected.
2. User is returned to the relevant field/step.
3. Error describes exactly what must be corrected.
4. Valid entries remain preserved.
5. Submit remains disabled or rejected until required validation passes.

### Workflow 10 — technical failure

1. Server-side submission fails.
2. User sees an actionable recovery message without exposing infrastructure details.
3. Retry is allowed.
4. Idempotency prevents duplicate consultations from repeated submissions.
5. If notification fails after successful persistence, the consultation remains valid and enters notification retry/exception handling.

## 12. Search and Discovery

```
Global Search
├── Services
├── Solutions
├── Industries
├── Projects
├── Insights
└── Resources
```

### Workflow 11 — public search

1. User opens global search.
2. Search input receives focus.
3. User enters query.
4. Published public content is searched.
5. Results appear grouped by content type.
6. User can refine or select a result.
7. Empty result state suggests relevant categories or related terms.
8. Search failure provides retry and normal-navigation fallback.

| Search state | Required behavior |
|---|---|
| Idle | Prompt + searchable scope |
| Loading | Accessible loading state |
| Results | Grouped results + clear type labels |
| No results | Useful alternatives |
| Error | Retry + navigation fallback |
| Keyboard | Full keyboard operation |

## 13. Global Component Requirements

| Component | Required states |
|---|---|
| Header | Desktop, mobile, scrolled, menu open, focus |
| Hero | Media/static fallback, CTA hover/focus, responsive |
| Button | Default, hover, focus, pressed, disabled, loading |
| Service card | Default, hover/focus, selected |
| Tabs | Default, active, focus, overflow |
| Accordion | Collapsed, expanded, focus |
| Form field | Default, focus, filled, error, disabled |
| Select | Closed, open, selected, error |
| Toast | Success, error, info |
| Modal/drawer | Opening, open, closing, focus management |
| Carousel | Idle, active, touch/keyboard, reduced motion |
| Search | Idle, loading, results, empty, error |
| Breadcrumb | Desktop/mobile responsive |

## 14. Responsive Architecture

| Pattern | Desktop | Tablet | Mobile |
|---|---|---|---|
| Navigation | Full navigation + CTA | Condensed | Drawer + CTA |
| Hero | Immersive/split | Stacked when necessary | Single column |
| Service grid | 3–6 cards | 2–3 cards | 1–2 cards/swipe |
| DOT | Visual diagram | Simplified visual | Selectable service navigator |
| Projects | Grid/carousel | 2-column | Single column/swipe |
| Forms | Multi-column where logical | 2-column where useful | Single column |
| Comparisons | Table/grid | Scroll | Card transformation |

## 15. Accessibility

- [ ] Every primary interaction has a keyboard path.
- [ ] Hover-only information also appears on focus/tap.
- [ ] Focus remains visible and logically ordered.
- [ ] Forms have explicit labels, descriptions and errors.
- [ ] Interactive DOT visualization exposes equivalent text information.
- [ ] Reduced-motion preferences are respected.
- [ ] Colour is not the only state indicator.
- [ ] Images carry meaningful alt text rules.
- [ ] Public resources and downloads receive accessible metadata.

## 16. SEO and Public Content Rendering

| Page type | Requirements |
|---|---|
| Service | Unique title/description, canonical URL, structured headings, internal links |
| Solution | Outcome-oriented metadata, service cross-links |
| Industry | Sector relevance, breadcrumb, capability cross-links |
| Project | Canonical metadata, image metadata, public-safe project content |
| Insight | Title, author/date/topic, related content |
| Resource | Type, summary, metadata, canonical URL |
| Consultation | Explicit indexing decision to avoid duplicate/thin content |

## 17. Analytics and Conversion Events

| Event | Purpose |
|---|---|
| page_view | Content traffic |
| service_view | Service interest |
| solution_view | Solution interest |
| industry_view | Industry interest |
| project_view | Proof engagement |
| resource_view | Resource engagement |
| resource_download | High-intent action |
| consultation_start | Funnel entry |
| consultation_step_complete | Drop-off detection |
| consultation_submit | Primary conversion |
| contact_submit | Contact conversion |
| search | Search demand |
| search_no_result | Content gap identification |

## 18. Performance

- [ ] Optimize and size imagery for actual display dimensions.
- [ ] Lazy-load non-critical media.
- [ ] Code-split heavy interactive components.
- [ ] Reserve media dimensions to reduce layout shift.
- [ ] Cache public content where safe.
- [ ] Keep the consultation path usable on slow connections.
- [ ] Third-party analytics must not block core content.
- [ ] Measure page and interaction performance during QA.

## 19. Public-Site Security

| Area | Requirement |
|---|---|
| Forms | Server-side validation, rate limiting and abuse controls |
| Client bundle | No secrets or privileged tokens |
| Uploads/gated files | Validate access and file controls |
| Headers | HTTPS + appropriate security headers |
| Logs | Do not log sensitive free-text form contents unnecessarily |
| Abuse | Bot/automation controls where required |
| Admin boundary | Public app never relies on client-side role checks |

## 20. End-to-End QA Journeys

| Journey | Test | Pass condition |
|---|---|---|
| Home → Service | Navigate through hero/service navigator | Canonical service page reached |
| Service → Consultation | Preselect service | Context carried into form |
| Industry → Solution | Find sector capability | Relevant links resolve |
| Projects | Filter and open case | Filters persist and detail loads |
| Insights | Article → related service | Related links relevant and functional |
| Resources | Download resource | Correct file delivered / correct gate |
| Search | Valid/no-result/error queries | All states usable |
| Consultation | Submit complete request | Unique reference created |
| Consultation failure | Retry after technical error | No duplicate record |
| Keyboard | Navigate key journeys | No inaccessible blocker |
| Mobile | Complete conversion path | No essential function missing |

## 21. Content Governance Workflow

### Workflow 12 — content preparation and publication

1. Content owner drafts or imports content.
2. Service/capability terminology is checked against the approved Dot Tech source profile.
3. Claims, project outcomes, credentials and customer references are verified.
4. Accessibility and SEO fields are completed.
5. Reviewer approves or requests changes.
6. Publisher releases the content.
7. Published version and date are recorded.
8. Content is periodically reviewed for continued accuracy.
9. Outdated content is updated or archived rather than silently left stale.

**Source rule:** The supplied DOT Tech Profile is the authoritative source for the service-division names and listed capabilities. Where the public website needs information not present in the source documents, it should be supplied through an explicit approved content process rather than inferred as fact.

## 22. Phase 2 Implementation Backlog

| ID | Work item | Priority | Status | Acceptance evidence |
|---|---|---|---|---|
| P2-001 | Global web shell/navigation | High | ☐ | |
| P2-002 | Homepage | High | ☐ | |
| P2-003 | Six service pages/templates | Critical | ☐ | |
| P2-004 | Solutions pages | High | ☐ | |
| P2-005 | Industry pages | High | ☐ | |
| P2-006 | Projects/case studies | Medium | ☐ | |
| P2-007 | Insights/resources | Medium | ☐ | |
| P2-008 | Consultation workflow | Critical | ☐ | |
| P2-009 | Contact routes | High | ☐ | |
| P2-010 | Public search | Medium | ☐ | |
| P2-011 | SEO/sitemap/metadata | High | ☐ | |
| P2-012 | Analytics events | Medium | ☐ | |
| P2-013 | Accessibility QA | High | ☐ | |
| P2-014 | Responsive QA | High | ☐ | |
| P2-015 | E2E conversion testing | Critical | ☐ | |
| P2-016 | Production release review | Critical | ☐ | |

## 23. Phase 2 Exit Criteria

- [ ] Homepage communicates Dot Tech's positioning clearly.
- [ ] All six source-defined service divisions are represented accurately.
- [ ] Service pages connect capabilities to relevant public proof.
- [ ] Solutions provide cross-service outcome narratives without replacing official service terminology.
- [ ] Industry pages connect sectors with approved capabilities.
- [ ] Projects/case studies support discovery where content exists.
- [ ] Insights/resources have usable discovery.
- [ ] Consultation workflow creates a reference and survives common error scenarios.
- [ ] Contact routes are distinct and traceable.
- [ ] Search supports results, empty, loading and error states.
- [ ] Core desktop/mobile journeys work.
- [ ] Accessibility baseline passes.
- [ ] SEO and canonical structure are verified.
- [ ] Core conversion analytics are verified.
- [ ] No valid consultation is lost because of notification or third-party service failure.

## 24. Phase 2 Review Record

| Reviewer | Role | Decision | Blocking issue | Date |
|---|---|---|---|---|
| | Product/Business | | | |
| | Design | | | |
| | Engineering | | | |
| | QA | | | |
| | Content | | | |
| | Operations | | | |

## 25. Source Alignment Note

This Phase 2 specification uses the supplied DOT Tech Profile for the official service divisions and capability names and the supplied website proposal/agreement as the project-specific requirements source. Detailed interaction mechanics, analytics, QA, search and consultation implementation are presented as implementation architecture and should be validated against the signed project scope before being treated as contractual deliverables.
