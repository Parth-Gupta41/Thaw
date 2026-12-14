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
- Owner pays: quote + $9 prepaid label + $9/$18 return + 8% service fee. Buyers pay item + $8/$16 shipping.
- Payment held in escrow until the owner approves. Card details are format-checked and never stored.

## Non-functional
- Responsive to 360px; no horizontal scroll. Keyboard-usable; visible focus; 44px targets; reduced-motion respected.
- Works offline-first after load; no external requests.

## Out of scope / next steps for a real launch
Real auth and database (e.g. Supabase/Firebase) · payments with marketplace escrow (e.g. Stripe Connect) · shipping labels via a carrier API (e.g. Shippo/EasyPost) · image storage · artisan vetting, disputes and moderation · notifications.
