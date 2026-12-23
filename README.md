# Boxing Coaching Booking Website: "Fight Card" Starter

A finished booking website for a boxing coach who works with one person at a time, ready to make your own with Claude Code and publish on Hostinger.
It ships as **Southpaw Lane**, a fictional one-to-one boxing coach in Philadelphia (America/New_York, USD, en-US).

A letterpress fight bill for people who have never boxed. The visitor is on the card against last week's version of themselves, the sessions are billed as a main event and an undercard, and the page holds a real round timer that walks through a first session. The voice is dry and plain: it answers "Will I get hit?" before anything else.

- **First screen**: the whole poster. The headline fills the sheet around a pair of wrapped fists, the top line shows the next free time from the booking system, and the red strip at the foot books the first session.
- **The bill**: the beginner's session as the main event, everything else as the undercard, each with its length, price and Book.
- **The round timer**: a working interval clock. The whole section changes colour between rest and work, the rounds and rests can be set, and it is silent until the bell is switched on.
- **The corner, kit and questions**: what the coach does, what to bring, what is there already, and the questions a beginner is shy to ask.
- **The ticket and the door**: the booking ticket with the next free time on its stub, then the address, the hours and what the entrance looks like.
- **Online booking**: One booking is one session for one person with one coach. A day and time, contact details, an optional note and an emailed 6-digit code; the time is confirmed as soon as the code is entered.
- **The owner dashboard** at `/admin/`: sessions, services and prices, hours and closures, email health, and the website's own text, pictures and brand colour.

**The look.** Newsprint, black and two inks: a red corner and a blue one. League Gothic and Alfa Slab One are set line by line to fill the sheet, with Rokkitt for everything that is read. Fists, hand and gloves are printed in black dots; the other photographs are black and white in full tone.

Booking runs on [`@profitstudio/booking-engine`](https://www.npmjs.com/package/@profitstudio/booking-engine) **2.0.1** (pinned) with your own Supabase project and Resend for email.

## 1. Try it (no accounts needed)

```bash
npm install
npm run dev:demo   # the full Live Demo: book, then see it at /admin/
npm run dev        # preview mode: the website with sample times, nothing saved
```

In the Live Demo everything stays in your browser. Nothing is sent anywhere.

## 2. Make it yours with Claude Code

Open this folder in a Claude Code session and paste the prompt in [`CUSTOMIZE.md`](CUSTOMIZE.md), filled in with your business. Claude edits a short list of files (name, city, words, colours); the booking system, the dashboard and the layout stay as they are.

Services, prices, lengths, hours and contact details are **not** code: you set them in the dashboard once the booking backend is connected.

**Nothing is invented.** The page claims no record, titles, licence, certificates or years of experience for the coach. If you hold a coaching licence, first-aid training or insurance, say so in your own words and only if it is current.

## 3. Connect real bookings

You need a free Supabase project and a Resend account for booking emails.

```bash
cp .env.example .env.local    # your Supabase Project URL + Publishable key (Windows Command Prompt: copy .env.example .env.local)
npx supabase@2 login          # once, in your own terminal
npx booking-engine connect --admin you@example.com
```

`connect` links the project, sets up the database and the booking-email function, and tells you exactly what is left for you to do (your dashboard login and the two email secrets). Full steps: the Profit Studio guide *Build a Premium Booking Website with Claude Code*, Step 3, or `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` §11.

Never put a Supabase **Secret** key or your Resend API key in `.env.local`, in a prompt or in Hostinger. The Resend key lives only in Supabase's Edge Function secrets.

**Currency.** Prices show in the business's own currency and locale (USD, en-US here). A new database starts at USD / en-US: set yours in the dashboard → Business before you open bookings.

## 4. Publish on Hostinger

Push this project to a private GitHub repository, then in Hostinger create a **Web App** from it (Websites → Create site → Web App → Import Git Repository):

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | `npm run build` (never `build:demo`) |
| Output directory | `dist` |
| Node.js | 22 or newer |
| Environment variables | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (public values only) |

`dist/` contains the website and `dist/admin/` the dashboard. Every push to `main` redeploys.

## The sample services

| Service | Length | Buffer after | Price |
|---|---|---|---|
| First Round | 60 min | 15 min | $45 |
| One-to-One Session | 60 min | 15 min | $85 |
| Technique & Footwork | 60 min | 15 min | $85 |
| Pad Work Half-Hour | 30 min | 15 min | $50 |
| Early Bell | 45 min | 15 min | $65 |

Hours: Monday 06:30–12:00 · Monday 16:00–20:00 · Tuesday 06:30–12:00 · Tuesday 16:00–20:00 · Wednesday 06:30–12:00 · Wednesday 16:00–20:00 · Thursday 06:30–12:00 · Thursday 16:00–20:00 · Friday 06:30–14:00 · Saturday 08:00–13:00. Times every 30 minutes, 12 hours' notice, up to 45 days ahead.

## What is in this folder

| | |
|---|---|
| `src/site.config.ts` | The business name, time zone and preview contact details |
| `src/content/site.ts` | Everything the owner can edit in the dashboard → Website, with its default text and pictures |
| `src/content/words.ts` | The booking window's words (what a booking is called, the steps, the button) and its shape |
| `src/styles/tokens.css` | The design's colours, type and spacing in one file; [`DESIGN.md`](DESIGN.md) explains the system |
| `src/components/` | The website's sections; `src/components/booking/` is the booking flow |
| `src/lib/preset.ts` | The sample services and hours used by preview mode and offered in a new dashboard |
| `admin/` + `src/admin-main.tsx` | The packaged dashboard, mounted at `/admin/` |
| `src/demo/` | The Live Demo's in-browser engine and sample data, used only by `dev:demo` / `build:demo` |
| `supabase/` | The engine's database migrations and email function (managed by `npx booking-engine`; do not edit) |
| `CLAUDE.md`, `BOOKING_ENGINE.md` | Rules Claude Code follows in this project |
| `PHOTOS.md`, `photos.provenance.json`, `provenance/` | Where every picture comes from and what you may do with it |

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5419
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed: see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi). The pictures and typefaces keep their own terms, listed in [`ASSETS.md`](ASSETS.md) and [`PHOTOS.md`](PHOTOS.md).
