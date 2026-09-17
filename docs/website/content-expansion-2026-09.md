# Dot Tech website content expansion — September 2026

## Implemented

- Interior Design is now a first-class service at `/services/interior-design`.
- Services catalogue explicitly includes Interior Design & Smart Workplace Solutions.
- Industry catalogue now includes Hospitality, NGOs & Development Organizations, and Banking, Financial Services & Insurance (BFSI), alongside government, enterprise, healthcare, education, manufacturing and SMEs.
- Dedicated dynamic industry landing pages are available under `/industries/[slug]`.
- Homepage now gives Interior Design a dedicated feature section and links services/industries to their landing pages.
- Public `/testimonials` landing page added without fabricated client quotes.
- Admin `/testimonials` workflow added on top of the existing versioned Content model. New testimonials are created as `TESTIMONIAL` content and follow the existing editorial lifecycle.
- Admin navigation now groups Testimonials under Website.

## Testimonial content shape

The current Content model is used deliberately to avoid an immediate database migration. Testimonial records store structured JSON in `Content.body`:

```json
{
  "personName": "...",
  "jobTitle": "...",
  "organization": "...",
  "quote": "...",
  "consentConfirmed": true
}
```

Only real, approved client quotes should be entered. The admin creation form requires a consent confirmation before submission.

## Next implementation stage

1. Add a public API endpoint that returns only published `TESTIMONIAL` content.
2. Replace the public testimonial empty states with live published testimonial cards.
3. Add industry/service/project relationships to testimonial records.
4. Add media fields and the media library integration.
5. Move Services and Industries from static site data into database-managed CMS entities.
6. Add homepage section management in Admin → Website → Homepage.
7. Add source industry/service attribution to consultation and lead records.
8. Add automated E2E coverage for content publishing and public rendering.
