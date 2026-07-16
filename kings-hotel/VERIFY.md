# VERIFY before go-live — Kings Hotel & Bar

Confirm every item below with the client, then update the file/line noted.
Every entry also has a `<!-- VERIFY -->` comment in the code at that spot.

## Brand name (do this first — appears in ~7 places per page)
The real signage reads **"KING'S HOTEL AND SUITES"**. Confirm the exact
registered name on the hotel's Google Maps listing, then swap it in the
places catalogued in the big comment block at the top of every page's
`<body>`:
- Header logo, footer logo, footer copyright line
- `<title>`, `<meta name="description">`, `og:title`, `og:description`
- JSON-LD `"name"` (index.html + contact.html)
- Exterior photo `alt` text ("Kings Hotel and Suites…")

Currently shown as "Kings Hotel & Bar" throughout.

## Facts to confirm

| # | Fact | Current placeholder | Where |
|---|------|---------------------|-------|
| 1a | Google rating "4.5" | Shown in the hero trust bar | index.html (trust bar, `<!-- VERIFY -->` above it) |
| 1b | Review count "120+ guest reviews" | Shown in the hero trust bar | index.html (same line) |
| 2 | Standard Room price | From ₦18,000 / night | index.html:167, rooms.html:82 |
| 3 | Superior Room price | From ₦25,000 / night | index.html:182, rooms.html:113 |
| 4 | Executive Suite price | From ₦40,000 / night | index.html:197, rooms.html:144 |
| 5 | The four amenity claims (incl. 24-hour kitchen & bar hours) | 24/7 Electricity · Free Breakfast · 24-Hour Kitchen & Bar · Secure Parking | index.html:123 |
| 6 | Check-in / check-out times | in 2:00 PM · out 12:00 noon | index.html:255, contact.html:110 |
| 7 | Accepted payment methods | Transfer, POS, cash | index.html:260 |
| 8 | Breakfast hours | 7:00 AM – 10:30 AM | index.html:269 |
| 9 | Front desk staffed 24 hours | "Staffed 24 hours" | contact.html:106 |
| 10 | Lounge opening hours | "Food and drinks through the day and into the evening" | lounge.html:77 |
| 11 | Guest review wording/attribution | Shown as "Verified Google review" (no invented name) | index.html:230 |
| 12 | Room names / tiers | Standard / Superior / Executive Suite | rooms.html, index.html |
| 13 | Phone number | +234 901 143 4406 | footer + contact.html:87 |
| 14 | Street address | 72 Olateju Street, Odi-Olowo, Mushin, Lagos | footer + contact.html:100 |
| 15 | Site base URL / domain | https://heartfelt-toffee-358a0e.netlify.app (Netlify) — used for canonical, og:url, og:image, twitter:image on every page. Change `BASE_URL` in `gen-kings.py` (or find-and-replace the Netlify host) once a real domain is bought | every page head |
| 16 | Instagram | **Link removed** — add back only when a real profile URL exists | footer comment, every page |

## Photos to confirm
- `images/room-pink.jpg` came from an old Bookhotels.ng listing (watermark
  cropped) — confirm it shows a current room. Used only in the gallery.
- Room photos were sharpened from low-res originals (not AI super-res).
  A proper photo shoot is the real fix. See README.

## Removed / de-risked claims (no action needed, just FYI)
- "The bar never closes" → "Food and drinks through the day and evening"
- "Mushin's liveliest rooftop" → "A relaxed terrace for food, drinks…"
- "rooftop lounge" → "terrace lounge" (the red roof **sign** is described
  accurately and kept)
- "4-Star" removed from the hero eyebrow
- "10 minutes from UNILAG" → "15–20 minutes from UNILAG" (traffic reality)
