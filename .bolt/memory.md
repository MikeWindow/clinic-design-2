# Project memory

## Product intent & audience

- Single-page premium marketing site for Singh Homeopathic Clinic, Ludhiana (Dr. Devinder Singh, BHMS (Pb), 21+ yrs, homeopathic physician).
- Audience: local patients in New Model Town / Kochar Market, Ludhiana seeking homeopathic consultation; mobile-heavy, appointment-driven.
- Key conversions: phone calls (`tel:+911612425853`) and appointment requests; secondary: Google Maps directions.

## Brand personality & voice

- Warm, trustworthy, editorial, botanical-natural healthcare identity.
- Voice: professional, caring, concise; no hype or unverifiable claims.
- Honest/ethical constraints: never claim bookings are confirmed or sent; never fabricate Google ratings, reviews, testimonials, or profile IDs. State "confirmed only after direct confirmation from the clinic."

## Visual design & UX direction

- Palette: deep forest green, sage green, warm ivory/cream backgrounds, terracotta accents. Explicitly avoid the previous navy-blue look.
- Typography: Playfair Display (headings) + Manrope (body), elegant editorial layouts, botanical line icons, organic blob-shaped images.
- Components built: sticky header w/ leaf logo + mobile dropdown; hero w/ floating doctor card; About; 6 consultation-area cards; 3-step horizontal "Our Approach" timeline; "Why Visit" sage/cream feature blocks; dark forest-green appointment section (left info / right white form card); Clinic Hours split card; Google Business Profile section w/ maps embed; FAQ accordion; full-width forest-green contact; forest-green footer with medical disclaimer.
- Mobile: fixed bottom action bar (CALL NOW / BOOK APPOINTMENT) — must not obscure form or footer; tested 360–1440px, no horizontal overflow, touch-friendly targets.
- Accessibility/responsiveness: proper heading hierarchy (one H1), alt attributes, working accordion on mobile/desktop.

## Decisions, constraints & rationale

- Appointment form: client-side validation (name, phone, date, time slot), Sunday and past dates blocked, only 10 AM–2 PM / 5–8 PM slots; submit shows review screen with CALL CLINIC TO CONFIRM button, not a false booking confirmation; structured to accept a future backend or WhatsApp integration (a secure insert-only DB table was added for storing requests).
- Google Business Profile URL kept in a central config file; temporarily uses a Google Maps search URL; maps embed uses Plus Code VRXQ+3G5 query; View on Google / Get Directions buttons point to real verified links only.
- Stock photos used as placeholders for doctor/herbal imagery — to be replaced with real clinic photos.
- SEO: LocalBusiness + Physician structured data, Open Graph, canonical URL, targeted local keywords ("Singh Homeopathic Clinic Ludhiana" etc.).

## Open questions & assumptions

- No confirmed booking backend or verified WhatsApp number yet — integration pending.
- Real Google Business Profile share URL not yet available; placeholder link must be swapped in config.
- Doctor's actual portrait and authentic clinic photography pending replacement of stock images.
- Timings assumed stable (Mon–Sat, two sessions; Sunday closed) — verify if clinic changes hours.