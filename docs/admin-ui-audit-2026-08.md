# Dot Tech Admin Panel — UI Audit

Date: 2026-08-25
Scope: `apps/admin` only
Reference: codebase review without Figma

## Executive assessment

The Admin panel has a coherent dark visual direction and the major routes are present, but the UI is not yet a unified operations console. The largest problems are repeated page-specific styling, inconsistent table behavior, inconsistent status semantics, overly dense desktop-oriented data views, browser-native prompts for important workflow actions, and incomplete mobile interaction patterns.

The most important remediation is to establish a small shared Admin UI system and make all operational pages consume it. The first remediation pass now centralizes status styling, improves the shared toolbar, makes `AdminTable` responsive with a mobile-card representation, improves loading/empty/error states, and adds a reusable `AdminPageHeader` primitive.

## Severity scale

- P0: broken or blocks a core workflow
- P1: major usability/responsive problem
- P2: design-system inconsistency or avoidable friction
- P3: polish

## Global findings

### P1 — Tables are desktop-first
Most operational screens render wide tables. `AdminTable` previously enforced `min-w-[720px]`, which caused mobile users to scroll horizontally through dense records. The shared table now switches to a stacked record/card representation below the `md` breakpoint while retaining the full table on larger screens.

Affected: Content, Leads, Organizations, Contacts, Enquiries, Consultations, Projects, Notifications, Users, Audit.

### P1 — Shared controls were inconsistent
Search/filter controls, buttons, badges and loading states were implemented repeatedly with slightly different padding, borders, colors and focus behavior. This made the panel feel like multiple applications.

Remediation: shared `AdminTable`, `QueueToolbar`, `AdminLoading`, `AdminError`, `AdminEmpty`, `StatusBadge`, and `AdminPageHeader` primitives.

### P1 — Mobile navigation required explicit shell behavior
The shell has a mobile drawer and overlay, but page content also needed independent responsive handling. The shell is now supported by overflow-safe global styles and touch-sized controls.

### P1 — Important workflows use browser `prompt()`
Content publishing/unpublishing, content change requests, lead/user destructive actions and similar flows rely on `window.prompt`. These are functional but visually inconsistent, inaccessible to a polished application design system, and difficult to validate on mobile.

Recommendation: replace prompts with a shared confirmation/reason modal supporting title, explanation, required reason, cancel and confirm states.

### P2 — Status semantics were duplicated
`admin-ui.tsx` and `components/status-badge.tsx` had different status-to-color mappings. The same business state could therefore appear differently depending on the page.

Remediation: `components/status-badge.tsx` now delegates to the shared implementation.

### P2 — Error and loading presentation is page-specific
Many pages use inline amber boxes and simple `Loading...` text instead of the shared primitives. This creates inconsistent vertical rhythm and makes perceived quality vary by route.

Recommendation: migrate all page-level loading/error states to shared primitives.

### P2 — Page headers are duplicated
Most pages manually implement eyebrow/title/description/action layouts. They are visually similar but not structurally identical.

Recommendation: migrate all pages to `AdminPageHeader`.

### P2 — Dense actions compete with record information
Content, leads and users place several actions beside dense data. On narrow screens this becomes difficult to scan. The responsive table pass improves the situation, but action groups should eventually become a single overflow/menu or contextual action area.

### P2 — Native selects and inputs lack a complete field system
Inputs share some styles through `.admin-input`, but selects, textareas and inline controls still use page-specific Tailwind classes.

Recommendation: create shared `AdminField`, `AdminSelect`, `AdminTextarea`, `AdminButton`, and `AdminModal` primitives.

## Page-by-page audit

### Dashboard
Status: functional, visually strong relative to other pages.

Findings:
- KPI cards are clear and responsive.
- Work queues have good hierarchy.
- System pulse is useful but visually similar to KPI content.
- The final three informational cards repeat information already exposed above.
- Dashboard lacks a compact mobile summary hierarchy and explicit date/range control.
- Refresh is a standalone action without a visible last-updated timestamp.

Priority:
- P1: add last-updated state and mobile summary ordering.
- P2: remove/reframe repeated lower cards.
- P2: add explicit period selector when analytics scope expands.

### Content
Status: high-value workflow, visually dense.

Findings:
- Good lifecycle/status model and clear primary CTA.
- Summary cards + toolbar + table create three stacked layers before the records begin.
- Action column can become crowded.
- Browser prompts are used for reasons.
- Content detail uses raw JSON for the body, which is technically useful but not a polished editorial preview.
- New/edit content forms are structurally simple but need a proper editor/preview split for production use.

Priority:
- P1: shared workflow confirmation modal.
- P1: editorial detail preview.
- P2: reduce redundant summary density.

### Leads
Status: operationally rich but dense.

Findings:
- Bulk selection and assignment are useful.
- Add Lead modal is functional but needs a consistent modal primitive.
- Required fields are marked textually but validation/error placement is basic.
- Bulk action is visually separated from the table rather than acting as a contextual selection bar.
- Mobile table density was a major issue; shared responsive table now addresses this.

Priority:
- P1: responsive selection/action pattern.
- P1: proper modal + validation.
- P2: status pipeline visualization.

### Organizations
Status: directory-focused.

Findings:
- Useful relationship counts.
- No prominent organization summary metrics.
- Search is the only meaningful control.
- Table was not mobile-friendly before the shared table remediation.
- Organization detail/create workflows should be checked for parity with the directory.

Priority:
- P1: mobile record presentation.
- P2: add useful summary metrics and organization actions.

### Contacts
Status: directory-focused.

Findings:
- Good relationship counts.
- Contact information is dense and not action-oriented.
- Phone/email should become direct actions on desktop/mobile where appropriate.
- No obvious create/edit action from the list.

Priority:
- P1: responsive presentation.
- P2: contact quick actions.

### Enquiries
Status: read-heavy operational queue.

Findings:
- Requirement text is truncated in the table.
- There is no obvious quick-open/detail interaction in the row.
- Lead state is shown, but the next operational action is not prominent.

Priority:
- P1: detail drawer/page for full enquiry message.
- P2: actionable conversion to lead.

### Consultations
Status: read-heavy queue.

Findings:
- Search and status filtering are present.
- Objective is truncated.
- No obvious row-level scheduling/assignment action.
- Status lifecycle needs a clearer visual workflow.

Priority:
- P1: mobile/detail representation.
- P2: operational next-action controls.

### Projects & milestones
Status: useful but overly dense.

Findings:
- Inline milestone selects are powerful but create a very wide row.
- Progress is useful.
- Up to four milestones are shown directly in the table, creating vertical and horizontal density.
- A project detail page should own milestone management rather than making the directory a mini-project-management screen.

Priority:
- P1: move milestone editing into project detail/drawer.
- P1: mobile milestone presentation.
- P2: project health indicators.

### Analytics
Status: functional but basic.

Findings:
- KPI cards and event/path lists provide a useful overview.
- Uses `any` heavily.
- No charts/visual trend representation.
- No visible period controls despite the page describing a 30-day view.
- Operational health uses numeric strings as status badges, which is semantically incorrect.

Priority:
- P1: proper period selector.
- P1: semantic metric presentation instead of numeric status badges.
- P2: trend charts.

### Notifications
Status: operationally useful.

Findings:
- Retry is available for failed notifications.
- Last error can be too long for the table.
- Retry lacks a busy/disabled state.
- Delivery status and failure diagnostics should be clearer on mobile.

Priority:
- P1: retry state/feedback.
- P2: diagnostic drawer/detail.

### Audit history
Status: structurally strong, governance-critical.

Findings:
- Pagination exists.
- Search and dynamic action filter exist.
- Filter values are derived from the current page, so filtering is not a complete global taxonomy.
- Reason and target information can become unreadable in a wide table.
- Audit records should have a detail view/drawer for metadata.

Priority:
- P1: detail drawer.
- P1: server-side/global action taxonomy.
- P2: metadata viewer.

### Users & roles
Status: security-sensitive and operational.

Findings:
- User lifecycle actions are present.
- Invite form is functional.
- Password entry is visually basic and there is no strength/confirmation workflow.
- Disable uses a browser prompt.
- Role permissions are not visible from the list.
- The user table is dense on mobile.

Priority:
- P1: confirmation modal and reason field.
- P1: responsive user records.
- P2: role/permission detail.

### Settings
Status: relatively coherent.

Findings:
- Category navigation is clear on desktop.
- On mobile, the left navigation should become a horizontal/scrollable segmented control or stacked selector.
- Save state is only shown as text near the button.
- Boolean settings need clearer accessible pressed state and visible state text.

Priority:
- P1: mobile settings navigation.
- P2: explicit save status/dirty indicator.
- P2: accessibility semantics for toggles.

## Responsive requirements

### Mobile <768px
- Drawer navigation.
- Single-column page layout.
- Mobile card records instead of wide tables.
- Full-width primary actions where appropriate.
- 44px minimum controls.
- Stacked form fields.
- Dialogs become bottom-sheet/full-width panels where appropriate.
- Long values wrap or become expandable.
- No page-level horizontal scrolling.

### Tablet 768–1023px
- Collapsible sidebar.
- Two-column KPI grids.
- Tables may remain horizontal when card representation would lose important comparison context.
- Toolbars use two-column control layout.

### Desktop >=1024px
- Persistent navigation.
- Full tables.
- Multi-column operational layouts.
- Contextual action groups.

## Accessibility audit

Current strengths:
- `focus-visible` styling exists globally.
- Navigation uses `aria-current`.
- Mobile drawer buttons have labels.
- Some dialogs use `aria-modal` and labels.

Gaps:
- Native `prompt()` workflows are not application-accessible.
- Toggle controls should expose pressed/checked state explicitly.
- Table actions and dense controls need stronger keyboard grouping.
- Loading states should expose `aria-busy` consistently.
- Error states should consistently use `role="alert"`.
- Icon-like buttons should always have accessible names.

## Design-system target

Use these shared layers:

1. `AdminShell`
2. `AdminPageHeader`
3. `AdminToolbar` / `QueueToolbar`
4. `AdminTable`
5. `AdminCard`
6. `StatusBadge`
7. `AdminButton`
8. `AdminInput` / `AdminSelect` / `AdminTextarea`
9. `AdminModal`
10. `AdminConfirmModal`
11. `AdminLoading`
12. `AdminEmpty`
13. `AdminError`
14. `AdminDrawer`

## Current remediation completed in this pass

- Unified status badge behavior.
- Added responsive mobile card representation to `AdminTable`.
- Improved pagination layout for mobile.
- Improved `QueueToolbar` responsive behavior.
- Added stronger shared focus/touch/input styling.
- Added `AdminPageHeader` primitive for subsequent page migrations.
- Improved shared loading/error/empty states.
- Preserved desktop table behavior for data-dense operational screens.

## Remaining implementation backlog

### P0
- None identified as a universal UI blocker after the auth/build fixes already completed.

### P1
- Replace browser prompts with Admin confirmation/reason modals.
- Migrate all page headers to `AdminPageHeader`.
- Migrate page loading/error states to shared primitives.
- Add detail drawers for enquiries, consultations, notifications and audit events.
- Move project milestone editing into project detail/drawer.
- Improve mobile settings navigation.
- Add semantic analytics period controls and metric cards.

### P2
- Standardize all buttons and form controls.
- Add table row action menus.
- Add empty-state illustrations/visual hierarchy.
- Add analytics trends/charts.
- Add role/permission visibility.
- Improve editorial preview.

### P3
- Fine typography/spacing polish.
- Micro-interactions.
- Motion refinement.
- More sophisticated responsive table/card transitions.

## Verification checklist

- [ ] Admin shell desktop
- [ ] Admin shell mobile
- [ ] Dashboard desktop/mobile
- [ ] Content list/detail/create/edit desktop/mobile
- [ ] Leads list/detail desktop/mobile
- [ ] Organizations desktop/mobile
- [ ] Contacts desktop/mobile
- [ ] Enquiries desktop/mobile
- [ ] Consultations desktop/mobile
- [ ] Projects desktop/mobile
- [ ] Analytics desktop/mobile
- [ ] Notifications desktop/mobile
- [ ] Audit desktop/mobile
- [ ] Users desktop/mobile
- [ ] Settings desktop/mobile
- [ ] Keyboard navigation
- [ ] Focus states
- [ ] Loading states
- [ ] Empty states
- [ ] Error states
- [ ] Modal/drawer behavior
- [ ] No horizontal page overflow
- [ ] Production build
