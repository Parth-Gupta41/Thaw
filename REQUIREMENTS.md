# THAW — build approach & requirements

**Concept.** Winters are getting shorter and milder, so heavy coats, puffers and comforters get worn less every year. THAW is a two-sided marketplace: owners send those pieces to independent artisans who remake them (jacket → vest, half jacket, skirt, tote, hat, wall art), pay, and get the new piece shipped back. Artisans also list ready-made pieces made from scraps.

## Users
| Role | Goal |
|---|---|
| **Owner** | Give an unworn winter piece a second season without buying new |
| **Artisan** | Find paid commissions and sell remade pieces |
| **Shopper** | Buy a one-of-one remade piece |

## Core user stories
1. As an owner, I describe my piece (type, photo, size, story), choose what it becomes, pick an artisan and see a quote.
2. As an owner, I pay into escrow, get a prepaid label once the artisan accepts, ship it, and track six stages until it's back.
3. As an owner, I approve the finished piece (and rate it) to release payment.
4. As an owner or shopper, I browse, filter (category, material, season, price), save and buy ready-made pieces.
5. As anyone, I message an artisan directly, including photos.
6. As an artisan, I accept/quote/decline requests, mark jobs shipped, list and edit pieces, and edit my studio profile.
7. As anyone, I switch the site between Winter / Spring / Summer / Fall themes and see that season's drop.

## Pages (all working)
| Page | File | What works |
|---|---|---|
| Home | `index.html` | Melting headline (variable font YEAR axis), before/after carousel, how-it-works tabs, seasonal drop, facts with sources, featured artisans |
| Explore | `explore.html` | Search, multi-filter, sort, save (♥), result count, deep links (`#services`, `#art`, `#summer`, `#saved`) |
| Item | `item.html#<id>` | Before → after, story, buy or "send my piece", message artisan, trust panel, related items |
| Artisans | `artisans.html` | Directory with material filter + search |
| Artisan profile | `artisan.html#<id>` | Bio, services with quotes, portfolio, reviews |
| Remake wizard | `remake.html` | 4 steps: piece (+photo upload) → result → artisan → shipping, live quote |
| Checkout | `checkout.html` | Address, shipping speed, card or pay-after-approval, validation, creates order |
| My remakes | `orders.html` | 6-stage tracker, prepaid label (print/copy), cancel, approve + rate, receipt |
| Messages | `messages.html#<artisan>` | Threads, send text/photo, simulated replies, unread badges |
| Artisan studio | `studio.html` | Overview stats, requests (accept + quote / decline / ship), listings CRUD, profile |
| Seasons | `seasons.html` | Season wheel, what-works-now list, seasonal drop, thaw reminder |
| How it works | `about.html` | Mission, both sides explained, trust & safety, inspiration, FAQ |
| Sign in | `login.html` | Owner/artisan role, demo sign-in/out, role switch |
| 404 | `404.html` | GitHub Pages fallback |
| Research | `mockups/landscape.html` | Similar platforms, wireframes, 2×2 positioning, THAW screens |
| App mockups | `mockups/thaw-mobile.html` | Six phone screens |

## Build approach
- **Static site, no build step**: HTML + one CSS file + two JS files. Deploys to GitHub Pages as-is.
- **State in `localStorage`** (falls back to memory): orders, messages, saved items, studio listings, season, user. "Reset demo data" in the footer.
- **Hash routing for detail pages** (`item.html#l-lava-vest`) so links work on any static host.
- **Seasons**: `html[data-season]` swaps a 5-colour palette; a canvas draws snow / petals / sun / leaves (off with reduced motion or the footer toggle).
- **Images**: real garment photos (CC0) with backgrounds removed and a sticker outline; remade pieces (patchwork jacket, duvet coat, quilts, totes, cushions) composited from those fabrics.
- **Fonts self-hosted**: Climate Crisis (melts with its YEAR axis), Archivo, Permanent Marker — all SIL OFL.

## Business rules (demo)
- Quote = artisan's service price, else outcome base × artisan multiplier, rounded to $5.
- Owner pays: quote + $9 prepaid label + $9/$18 return. THAW keeps 20% of the quote; the maker gets 80%. Buyers pay item + $8/$16 shipping.
- Payment held in escrow until the owner approves. Card details are format-checked and never stored.

## Non-functional
- Responsive to 360px; no horizontal scroll. Keyboard-usable; visible focus; 44px targets; reduced-motion respected.
- Works offline-first after load; no external requests.

## Out of scope / next steps for a real launch
Real auth and database (e.g. Supabase/Firebase) · payments with marketplace escrow (e.g. Stripe Connect) · shipping labels via a carrier API (e.g. Shippo/EasyPost) · image storage · artisan vetting, disputes and moderation · notifications.

---

## Recover my coat update (from the REWINTER prototype PRD, Dec 2026)
The site keeps the THAW name. THAW's remake flow is now the **Reinvent** route, and one intake in front of it sends each coat to its best route.

| PRD module | Where it lives | Notes |
|---|---|---|
| 1 Brand and navigation | header, home | Four entry points: Recover my coat, Shop, For makers, For retailers |
| 2 Intake and triage | `recover.html` | 3 steps: type, material, brand, size, year; up to 3 photos and condition; last-winter use, home, dated style, family meaning, goal. Winter pieces only. Three preloaded demo items |
| 3 Route recommendation | `recover.html#options` | Up to three route cards, price range on each, one Recommended, with the reason shown |
| 4 Relocate | `recover.html#relocate`, Shop | Cash or store credit (+10%), "inspection may revise this", prepaid label; listed in Shop as As-is with a demand tag |
| 5 Reinvent | `recover.html#reinvent` | Three redesigns of the owner's coat, maker card, price, ready date, −250 points; existing checkout and escrow |
| 6 Prices and fee split | every quote, item and checkout | Maker or seller 80%, THAW 20%. Replaces the old 8% owner service fee |
| 7 Remember | `recover.html#remember` | Design approval, required "do not cut without my approval" box, origin card |
| 8 Inspection and final terms | `orders.html` | Inspected step on remake and relocate tracking; accept the revised quote or decline and get it back free |
| 9 Retailer portal | `retailer.html` | Sign in, upload a CSV or use the sample file, net recovery per route against the markdown, approve a lot |
| 10 Demand by region | Relocate screen, Shop "As-is" filter | "Where your coat is needed" panel; sample regions |
| 11 Points | header, `account.html` | +100 per completed route; 250 points = $25 off a remake; shared with Weather Dome and Winter Passport |
| 12 Outcome record | orders, account, home | Route, value recovered, "1 coat kept out of landfill"; home total = 312 sample + completed routes |

### Routing rules (checked in order)
1. Family meaning → Remember, then Reinvent.
2. Worn often last winter and good or like-new → Keep it, then Relocate.
3. Good or like-new and in demand in another region → Relocate, then Keep it (like-new) or Reinvent. Skipped when the owner's goal is a useful product or a keepsake, so the owner's own goal wins (this is what makes demo item 1 route to Reinvent).
4. Fair condition, dated style or goal "a useful product" → Reinvent, plus Relocate if resale beats the cheapest remake.
5. Goal "a keepsake" → Remember. Otherwise → Reinvent.
Retailer lots: the route with the highest net after fees and freight; the markdown if nothing beats it.

### Sample economics
- Owner remakes and sales: maker or seller 80%, THAW 20% ($150 remake = $120 + $30).
- Retailer remote sales: 10% THAW fee ($12,000 − $1,200 fee − $1,000 freight = $9,800). Retailer remakes: makers 60%, THAW 20%.
- Points: 1 point = $0.10. Discounts are funded by SEASONS, so the maker's share is unchanged.

Stored demo data is versioned; older THAW demo data is cleared once on first load so the new status steps work.
