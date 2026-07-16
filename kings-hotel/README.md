# Kings Hotel & Bar — Website

Static site: plain HTML, CSS, and minimal vanilla JS. No frameworks, no build step.

**Deploy:** drag this whole folder onto https://app.netlify.com/drop — done.

---

## ⚠️ CONFIRM BEFORE LAUNCH (facts marked [VERIFY] in the code)

| # | Item | Where used | Current placeholder |
|---|------|------------|---------------------|
| 1 | Street address | Every page footer, home location, contact | 72 Olateju Street, Odi-Olowo, Mushin, Lagos |
| 2 | Phone / WhatsApp number | All CTAs, tel: links, wa.me links | +234 901 143 4406 |
| 3 | Google rating + review count | Home trust bar | "4.5 on Google · 120+ guest reviews" |
| 4 | Standard Room price | Home + rooms page | ₦18,000/night |
| 5 | Superior Room price | Home + rooms page | ₦25,000/night |
| 6 | Executive Suite price | Home + rooms page | ₦40,000/night |
| 7 | Check-in / check-out times | Home FAQ | 2:00 PM in, 12:00 noon out |
| 8 | Breakfast hours | Home FAQ | 7:00 AM – 10:30 AM |
| 9 | Instagram handle | Every page footer | placeholder link to instagram.com |
| 10 | Reviewer first name | Home review section | "Chinedu" — confirm the actual reviewer's first name from Google |
| 11 | Room names/tiers | Whole site | Standard / Superior / Executive Suite — match to the hotel's real tier names |
| 12 | Site base URL / domain | `<link rel="canonical">`, og:url, og:image, twitter:image (every page head) | Currently the Netlify URL (heartfelt-toffee-358a0e.netlify.app). Swap `BASE_URL` in gen-kings.py when a real domain is bought. See VERIFY.md. |


## Image note (v3)

The soft room photos were **upscaled and sharpened** (Lanczos resample + unsharp
mask), not AI super-resolved — no AI upscaler was available in this environment,
and true detail cannot be invented from a low-resolution source. They read
noticeably crisper, but the real fix is a proper photo shoot. Every image is
still under 200 KB with a 480px mobile variant for fast 4G loading.

## Photo notes (important)

- **Excluded:** the night photo labelled "Kings Hotel & Restaurant, A/C Non A/C Rooms"
  (`infokingshotelandbar.com.jpeg`). Its signage and phone formats indicate a
  **different Kings Hotel** (likely South Asia) from a hotel-listing site. Do not use
  it without confirming.
- `images/room-pink.jpg` came from a Bookhotels.ng listing watermark — confirm it
  shows a current room (it's used only in the gallery, labelled for review).
- The reception photo carries a photographer credit (whyzWONSHOTIT, 08189435327),
  cropped out here. Confirm the hotel owns usage rights.
- All images are compressed under 200 KB. When you get better photos, keep them
  ≤ 200 KB and ~1100 px wide (use squoosh.app), and update the `alt` text.
- Every image slot is marked with `<!-- REPLACE: ... -->` comments in the HTML.

## What's included

- 5 pages: `index.html`, `rooms.html`, `lounge.html`, `gallery.html`, `contact.html`
- Sticky header + shared footer, mobile-first (designed at 360 px)
- WhatsApp everywhere: every booking CTA opens wa.me/2349011434406 with a
  context-specific pre-filled message; floating WhatsApp bubble on every page
- Contact form composes a WhatsApp message (no backend needed)
- Gallery + lounge photos open in a tap-to-view lightbox (vanilla JS)
- FAQ accordion (native `<details>`, works without JS)
- Lazy-loaded below-fold images, Google Fonts with `display=swap`
- SEO: unique titles/descriptions per page ("hotel in Mushin Lagos near UNILAG"),
  Open Graph tags with a 1200×630 image for WhatsApp link previews
- Accessibility: semantic HTML5, alt text on every image, visible focus rings,
  ≥44 px tap targets, 4.5:1 contrast on text

## Editing basics

- Colours and fonts live at the top of `css/styles.css` (`:root` variables).
- To change the WhatsApp number: search-and-replace `2349011434406` across all files.
- To change a pre-filled message: edit the `?text=` part of the wa.me URL
  (spaces are `%20`, apostrophes `%27`, commas `%2C`).
