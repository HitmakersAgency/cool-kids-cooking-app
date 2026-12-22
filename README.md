# Zach and Paul's Cool Kids Guide to Cooking: the app

React Native + Expo (SDK 58) app for the cookbook. **Be the kid who can cook.**

All 300 recipes (Rookie, Pro, Legend, Grown-Ups' Kitchen), the 22 Kitchen School skills and the "Did you know?" facts ship inside the app, so it works offline.

## What's in it

| Screen | What it does |
| --- | --- |
| Home | Level card with progress to the next level, the three hero features, category stickers |
| Random recipe | Spins only recipes at your level you haven't cooked. Filters: no heat, under 30 min, sweet, dinner, with my grown-up |
| Recipes | Search all 300 by name or ingredient, filter by level and category |
| Recipe | Stats, double it (½, ×2, ×4), steps, pro tip, Did you know, Grown-Up Corner or Kid's Job, allergy warning, lock for levels above yours |
| Cook-along | Full screen, one big step at a time, auto timers from the step text, screen stays awake, logs the cook |
| Shopping list | Tick what you have; the rest goes to a grown-up. Shows "In the cart" when they check it off |
| Send | Opens the phone's own Messages or Mail with the list filled in, only to contacts a grown-up added |
| What's in the fridge | Tick ingredients, see what you can make now or with one thing missing |
| My recipes | Write your own from #301, add a photo, ask a grown-up to share it to the family cookbook |
| Kitchen School | All 22 skill pages |
| Grown-ups | Behind a math gate and a 4-number PIN: family contacts, allergy filter (flag or hide), level sign-offs, recipe-share approvals, shopping mode, kid profile, clear data |

## Kid safety

- The list can only go to contacts a grown-up adds in the locked Grown-ups tab. The kid presses send in the phone's own app.
- No accounts, no public profiles, no chat, no ads, no tracking. Everything is stored on the device (AsyncStorage).
- Photo library only; the app never asks for the camera or microphone.
- Copy says "your grown-up" and never assumes who that is.
- Before launch: COPPA review (US), App Store Kids category rules, Google Play Families policy.

## Run it

```bash
npm install
npx expo start        # scan the QR code with Expo Go on a phone
npx expo start --web  # or try it in a browser
```

Checks: `npm test` (recipe amounts, timers and allergy warnings), `npm run typecheck` and `npx expo lint`. GitHub runs all three by itself on every save to `main` and every pull request.

## Updating recipes

Recipes come from the cookbook sources, not this repo. Rebuild the cookbook data with `tools/build_app.py`, then run `python3 scripts/import_book.py <path>/app/data.json`.

## Rules worth knowing

- Levels: a kid cooks `NEED_TO_LEVEL` recipes at their level (3 right now, in `src/lib/data.ts`) plus the graduation recipe (#090 Rookie, #180 Pro), then asks for sign-off. A grown-up approves in the Grown-ups tab.
- Allergy flags are matched from ingredient text and can miss things. The app says so.
- Recipes are not kitchen-tested yet.

## Not built yet

Family cookbook syncing across phones (needs a backend), push notifications when a grown-up checks off the list, voice "next" in cook-along, skill videos, shake to spin, patches shipping.
