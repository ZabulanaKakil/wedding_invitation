# Implementation Plan: Wedding side rail

## Overview

Add the portfolio side rail to the wedding invitation: views, like, accept, and cart, fixed on the right edge of the phone column and translucent so the invitation shows through. There is no share control. The existing visit total moves into the rail. The envelope, countdown, date, venue, RSVP, and studio order card stay as they are. The bottom reply button is renamed to “I accept and I am coming”. Accept on the rail opens that same reply form. Cart opens the order dialog. The heart starts at 20.

Source behavior is the portfolio rail in `src/components/ProfileRail.tsx` of the portfolio repo. This repo is the Vite app in `personal projects/Reservation`, published at `https://zabulanakakil.github.io/wedding_invitation/`.

## Architecture Decisions

- Mount the rail inside `PhoneShell`, as a sibling of `main` and `ScrollCue`, not inside the scrolling `main`. The shell is `position: relative` and `max-w-[430px]`. An absolute rail stays on the invitation. A viewport-fixed rail would sit on the dark margin on a wide screen.
- The rail overlays the invitation. Do not add side padding to the scroll column. The rail container uses `pointer-events: none`; only the controls receive clicks, so taps on the invitation still work.
- Reuse the existing views key `tanvir-tasnia-wedding` via `GET https://badge-visitor-count.vercel.app/api/hit/tanvir-tasnia-wedding`. That endpoint has CORS, increments once per address per day, and returns `{ success, value }`. Remove the bottom “Total visits” line so the number is not shown twice.
- Likes use a new key, `tanvir-tasnia-wedding-likes`. Do not hit `tanvir-portfolio-views` or `tanvir-portfolio-likes`.
- The badge JSON URL does not send a browser access header, so it cannot be read from the page. Read the like total through Shields, which does: `https://img.shields.io/endpoint?url=` plus the encoded badge URL `https://badge-visitor-count.vercel.app/api/badge/tanvir-tasnia-wedding-likes`. Parse the number from the SVG `aria-label`. That read does not increment.
- The counter has no decrement. One like per browser is stored in `localStorage` under `wedding-liked` and `wedding-like-sent`. A second tap removes the like locally and the shown count is the server count minus one. A later like turns the heart back on and does not hit the API again.
- Share is out. This invitation is not a public page to pass around.
- Accept opens the same reply form as the bottom button. Cart opens the order dialog. Neither one scrolls.
- The heart starts at 20, then adds any likes stored on the counter.
- Draw the eye, heart, check, and bag marks as inline SVG. This repo does not depend on an icon package, and this feature does not add one.
- Colour comes from the invitation tokens: pearl and gold on the forest page, at roughly 40% surface so the card stays translucent. Blur only the round control, not the number, because this page already avoids blur on text for iOS. The heart fills with `--gold-bright` and scales up; skip that motion when `prefers-reduced-motion` is set.
- Each control is at least 44px, with an 18px mark. The rail sits clear of the safe area and of the scroll cue (`z-index: 40`). The rail is above the invitation and below the studio dialog (`z-index: 60`).
- While a number is loading, show `…`. If the request fails, keep the icon and hide the number.

## Task List

### Phase 1: Views on the rail

- [ ] Task 1: Replace the bottom visit line with an overlay views control

### Checkpoint: Views

- [ ] `npm run build` succeeds
- [ ] One page load shows the existing wedding visit number on the right edge
- [ ] The invitation still scrolls under the control

### Phase 2: Like, accept, and cart

- [ ] Task 2: Like, unlike, and the fill animation
- [ ] Task 3: Accept opens the reply form. Cart opens the order dialog. No share control.

### Checkpoint: Actions

- [ ] A second tap removes the like without a second hit
- [ ] Accept opens the reply form. Cart opens the order dialog.

### Phase 3: Fit

- [ ] Task 4: Phone-column placement, translucency, and the 375px check

### Checkpoint: Complete

- [ ] Desktop shows the rail on the 430px column, not on the page margin
- [ ] At 375px the targets are at least 44px and clear the scroll cue
- [ ] Envelope, RSVP, and the studio order card are unchanged

## Risks and notes

- A views hit during development increments `tanvir-tasnia-wedding` at most once per address per day. Do not call that URL from a script just to inspect it.
- Shields can cache the like badge for a short time. After the first like, use the `value` returned by the hit response for the number on screen.
- The envelope covers the first screen. The rail stays hidden until the envelope finishes opening, then the visit is counted.
