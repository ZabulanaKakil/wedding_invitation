# Wedding side rail

## Task 1: Replace the bottom visit line with an overlay views control

**Description:** Remove the “Total visits” line and show that same number on an eye control over the right edge of the phone column. One page load hits `tanvir-tasnia-wedding` once.

**Acceptance criteria:**
- [ ] The bottom `VisitCount` line is gone
- [ ] The eye shows `…` while loading, the visit number when the hit succeeds, and only the icon if the request fails
- [ ] The invitation is not narrowed to make room for the rail

**Verification:**
- [ ] Build succeeds: `npm run build`
- [ ] Manual check: open the invitation, confirm the number matches the old visit counter and the page scrolls underneath

**Dependencies:** None

**Files likely touched:**
- `src/components/InviteRail.tsx`
- `src/App.tsx`
- `src/index.css`
- `src/components/VisitCount.tsx`

**Estimated scope:** Medium: 3-5 files

## Task 2: Like, unlike, and the fill animation

**Description:** Add a heart under the eye. The first tap hits `tanvir-tasnia-wedding-likes`. Another tap removes that like on this browser only, and the heart fills when it is on.

**Acceptance criteria:**
- [ ] The like number is read without incrementing, through the Shields badge URL
- [ ] A second tap does not call the hit URL again
- [ ] `wedding-liked` and `wedding-like-sent` survive a reload
- [ ] Reduced motion skips the fill animation

**Verification:**
- [ ] Build succeeds: `npm run build`
- [ ] Manual check: like, reload, unlike, like again, and confirm the server count does not climb on the second like

**Dependencies:** Task 1

**Files likely touched:**
- `src/components/InviteRail.tsx`
- `src/index.css`

**Estimated scope:** Small: 1-2 files

## Task 3: Accept and cart, with no share control

**Description:** Add Accept and Cart under the heart. Accept opens the reply form. Cart opens the order dialog. Do not add a share control. The heart starts at 20.

**Acceptance criteria:**
- [ ] Accept opens the same reply form as the bottom button
- [ ] Cart opens the order dialog
- [ ] The like count starts at 20
- [ ] There is no share control

**Verification:**
- [ ] Build succeeds: `npm run build`
- [ ] Manual check: Accept lands on the reply button, Cart lands on the order card

**Dependencies:** Task 1

**Files likely touched:**
- `src/components/InviteRail.tsx`
- `src/App.tsx`
- `src/content.ts`
- `src/components/StudioNote.tsx`

**Estimated scope:** Small: 2-4 files

## Checkpoint: After Tasks 1-3

- [ ] `npm run build` succeeds
- [ ] Views, like, accept, and cart work on one page load
- [ ] RSVP and the studio order card still open

## Task 4: Phone-column placement, translucency, and the 375px check

**Description:** Keep the rail on the invitation column, translucent, with 44px targets and an 18px mark. It clears the scroll cue and stays under the studio dialog.

**Acceptance criteria:**
- [ ] On a wide screen the rail is on the 430px column, not the outer margin
- [ ] At 375px each target is at least 44px and does not cover the scroll cue
- [ ] The round controls are translucent; the number stays readable
- [ ] The studio dialog covers the rail while it is open

**Verification:**
- [ ] Build succeeds: `npm run build`
- [ ] Manual check: 375px width and a desktop width, including the open envelope and the studio dialog

**Dependencies:** Tasks 1-3

**Files likely touched:**
- `src/components/PhoneShell.tsx`
- `src/App.tsx`
- `src/index.css`

**Estimated scope:** Small: 1-2 files
