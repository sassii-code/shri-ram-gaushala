# Shri Ram Gaushala Trust – Website Brief

Client website for Shri Ram Gaushala Trust (contact: Raj Ingole). Paid project, delivery **Sunday 6 Dec 2026**. Built by Tanishka Saini.

## Reference
Layout and feel are based on https://vaidicpujas.org/gaushala. Open it and follow its section style, spacing and overall look, but build ONLY the sections listed below.

## Tech
- Static site: one `index.html`, one `styles.css`, one `script.js`, plus an `assets/` folder. No framework, no backend.
- Mobile-first and responsive. Most visitors will be on phones.
- Deploy on Vercel from GitHub (same setup as my estate-listings project).
- English only. No language toggle.
- Colours taken from the logo (warm, earthy, saffron-type tones unless the logo says otherwise). Clean, calm, devotional feel.

## Page structure (one scrolling page)
Top menu: **Home · About · Gallery · Members** (smooth-scroll to sections), plus a Donate Now button in the menu.

1. **Hero (Home)**
   - Background video: `assets/video/hero.mp4`, muted, autoplay, loop, `playsinline`, dark overlay so text is readable. Show a poster image while it loads.
   - Logo, NGO name, small label "गौ सेवा", heading + tagline, **Donate Now** button (scrolls to the Donate block).
2. **Stats band**: numbers count up when scrolled into view (breeds, cows, years, gausevaks etc. – figures from client).
3. **About**: who they are and what they do, with 1–2 photos.
4. **Key Activities**: 3 cards (image, title, one line).
5. **Know the Breeds**: breed cards with photo + name.
6. **Moments with Our Cows**: 2 videos + a row of photos. Tapping any item opens the gallery lightbox.
7. **Gallery**: grid of all photos + the 2 videos. Tap opens a full-screen lightbox with swipe/arrows.
8. **Members**:
   - Adhyaksh and Upadhyaksh: 2 large cards with photo, name, designation.
   - 11 other members: simple grid, name + designation only, no photos.
9. **FAQ**: accordion, these 5 questions (answers from client):
   1. What is Shri Ram Gaushala?
   2. How can I contribute?
   3. Can I adopt a cow?
   4. Are school or college visits allowed?
   5. Can I celebrate my birthday or auspicious day at the Gaushala?
10. **Reviews**: 2 cards with quote, name, city, 5 stars.
11. **Donate block**: UPI QR image, UPI ID, bank details (account name, number, IFSC, bank), 80G line if applicable.
12. **Footer**: logo, short line about the trust, address with "Get directions" link to the map, social buttons, and a small "Website by Tanishka Saini" credit.

Also: a floating WhatsApp button (bottom right) on every screen.

## Do NOT build
Language selector, sign in, location picker, "Become a Gau Sevak" section, Adopt a Cow / Donate Fodder / Buy Products cards, big footer menus, payment gateway, admin panel.

## Links
- Instagram: https://www.instagram.com/shriramgaushalatrust
- Facebook: https://www.facebook.com/share/1FEGDHqr52/
- WhatsApp: https://wa.me/917219136780
- Google Maps (location / directions): https://maps.app.goo.gl/bH6Cc1EKpAvRz2c36
- Call button: `tel:` number – TODO, confirm with client

## Media
- Raw files go in `assets/raw/`. Do not commit raw videos.
- Compress videos with ffmpeg before use:
  - Hero: 720p, H.264, no audio track, aim under 5 MB, ~10–20 sec loop → `assets/video/hero.mp4`, plus a poster frame `assets/img/hero-poster.jpg`.
  - Gallery videos: 720p, H.264, keep audio, aim under 8 MB each → `assets/video/moment-1.mp4`, `moment-2.mp4`, each with a poster frame. Use `preload="none"`.
- Photos: resize to max 1600px wide, compress to WebP or JPG ~80% quality, lazy-load everything below the hero.

## Content still pending from client
Mark each with a visible placeholder (e.g. `[TODO: ...]`) so nothing is missed before delivery:
logo, stats figures, About text, 3 activities, breed names + photos, FAQ answers, 2 reviews, Adhyaksh/Upadhyaksh names + photos, 11 member names + designations, gallery photos, UPI ID/QR, bank details, 80G status, call number.

## Rules
- Keep it simple. This is a fixed-scope ₹1,500 job; do not add sections or features beyond this brief.
- Page must load fast on mobile data: check total page weight and Lighthouse performance before deploy.
- Work step by step and confirm with me before deploying.
