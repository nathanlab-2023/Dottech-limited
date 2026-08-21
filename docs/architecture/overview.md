> Condensed reference. Full architecture discussion lives in project chat history; expand each phase from detailed documentation as it is provided.

# Dot Tech Digital Platform — Architecture Overview

**Core proposition:** One Partner. Complete Solutions.

## Interfaces
- **Public Website** (`www`) — brand, service/solution/industry discovery, projects, insights, resources, consultation requests.
- **Client Portal** (`portal`) — client dashboard, project workspaces, documents, support.
- **Admin / CMS** (`admin`) — content, CRM (leads/enquiries/consultations), projects, analytics, users.
- **API / Platform** (`api`) — business logic, auth, CMS, CRM, notifications, integrations.

## Six service divisions
Technology Infrastructure, Software/Cloud/Digital, AI & Data, Cybersecurity, Smart Workplace, Technical Training.

## Core journey
Discover (services/solutions/industries/projects) → Engage (consultation → lead → qualification → proposal) → Deliver (client → project workspace → support) → Long-term partnership.

## Monorepo layout
`apps/{web,admin,api}`, `packages/*` (ui, design-system, layouts, icons, animations, validators, types, config, auth, database, cms, analytics, email, utils), `content/`, `database/`, `infrastructure/`, `scripts/`.

## Implementation phases
1. Design system & foundation
2. Public website
3. CMS & administration
4. Client digital platform
5. Intelligence & automation
6. Enterprise expansion
