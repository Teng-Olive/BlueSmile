# PRD: BlueSmile Family Dental Landing Page

- **Goal:** A professional, elegant blue/white landing page for a family dentist with services, pricing, testimonials, a contact map, and an appointment form powered by Resend.

## Requirements
- **Branding:** Blue/white palette; text-based logo.
- **Top Bar:** Social links, phone (0720.123.123), address (Douala Bonaberi, rail 020487).
- **Header:** Sticky with menu items that scroll to sections.
- **Hero:** Headline, value props, and appointment form (name, phone, email, message, Send button).
- **Services:** Grid of core services.
- **Pricing:** 2–3 transparent plans with CTA to book.
- **Testimonials:** Cards with patient photos and quotes. Use images from `public/people/`.
- **Contact/Map:** Embedded map to Douala Bonaberi, rail 020487, contact details.
- **Sticky Call Bar:** Fixed bottom bar: "0720.123.123 — call to make an appointment".
- **Footer:** Copyright.
- **Form Handling:** Resend via `/api/appointment`.
- **Smooth Scroll:** Anchor links for sections.

## Non-Functional
- Next.js 15 (App Router) + Tailwind v4.
- Accessible, responsive, performant.
- Ready for deployment on Vercel (GitHub integration).

## Assets
- Place dentist images under `public/dentist/` from `D:\Dentist web\dentist images`.
- Place people photos under `public/people/` from `D:\Dentist web\people`.

## Acceptance Criteria
- All sections visible and styled in blue/white.
- Sticky top header and bottom call bar.
- Menu links scroll smoothly to the correct section.
- Form submits to `/api/appointment` and returns success with a message (works locally using `onboarding@resend.dev`).
- Map shows Douala Bonaberi location.

## Follow-ups
- Add SEO meta tags and Open Graph.
- Replace `onboarding@resend.dev` with verified domain once DNS is set.
- Configure `RESEND_API_KEY` in `.env.local` and on Vercel.
