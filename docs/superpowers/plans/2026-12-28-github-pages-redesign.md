# GitHub Pages redesign

**Goal:** a simple, lightly animated personal site led by research, hosted on GitHub Pages.

**Approaches:** GitHub Pages (static, free, no booking or cron) or GitHub + Vercel (keeps booking,
needs a database). GitHub Pages was chosen.

**Decisions**
- Next.js static export. Booking, availability and the Canvas digest are removed; contact is by email.
- Home: photo, intro, research, papers, experience, projects, contact. `/cv`: printable CV.
- One typeface, one accent colour. No cards, pills or gradients.
- Motion is CSS only and off for `prefers-reduced-motion`. Content is visible without it.
- No personal location or phone number.
