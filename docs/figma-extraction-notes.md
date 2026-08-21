# Figma extraction notes

## Overview

The exported Figma file contains three canvases:

1. 01 Foundations
2. 02 Website
3. 03 Enterprise

The extraction confirmed the repository is aligned to a premium dark-charcoal brand system with green accent highlights and a strong services/industry marketing structure.

## Design language extracted from Figma

### Color system

Primary palette discovered in the export:

- Charcoal: `#171919`
- Accent green: `#04BA78`
- Bright green: `#04E9A3`
- White: `#FFFFFF`
- Muted grey: `#666B6B`
- Light panel grey: `#EDEDED`

This matches the design tokens already present in the repo and validates the visual direction in the design system foundation.

### Type system

The Figma text nodes are primarily set in `Inter` with regular weight and a range of UI/body sizes:

- 13px: metadata, labels, micro-copy
- 14px: eyebrow labels
- 17-18px: body/subtitle
- 20px: sector or card titles
- 24px: secondary heading / feature labels
- 48px: large hero and section titles

### Layout patterns

The designs currently show a consistent marketing structure:

- large full-width hero sections
- dark background with white foreground text
- green accents for labels, highlights, and CTA emphasis
- card grids for services and industries
- side-by-side modular sections with clear headings and supporting copy

## Page-level findings

### 01 Foundations

This canvas is a token board / foundation sheet.

Observed patterns:

- core colors defined at the brand level
- structure designed for reuse across web/admin/portal
- likely the design source for shared tokens, spacing and brand rules

### 02 Website

This canvas shows the public-facing website direction.

Observed components and sections:

- Services Hub header
- `End-to-End Solutions for Modern Organizations`
- `Six connected service divisions. One accountable transformation partner.`
- service grid with rows:
  - Infrastructure
  - Software & Cloud
  - AI & Data
  - Cybersecurity
  - Smart Workplace
  - Training & Capacity
- website-style marketing structure aligned to the service architecture in the Phase 2 specification

### 03 Enterprise

This canvas appears to extend the public website with more enterprise-facing content and visual patterns, likely supporting broader dotted brand storytelling and sector positioning.

## Key product implications

The extracted design indicates the public site should prioritize:

1. Service-first discovery
2. Sector relevance and trust-building
3. Strong conversion paths from service/industry exploration into consultation
4. High-contrast dark theme with green accent visual hierarchy
5. Reusable card, section, and headline patterns across multiple marketing pages

## Recommendation for the next implementation pass

Use this extraction as the source of truth for the following:

- design tokens
- hero and section layout conventions
- services card grid structure
- industry card patterns
- CTA and accent styling

The repository already has the token foundation; the next step is to map the extracted Figma page patterns into actual reusable web components and page templates for the public marketing experiences.
