# ZLINE MVP: Milestone 5 QA Report

Owner: Developer 2 (QA, spec section 4.4)
Date: Dec 26, 2026
Build tested: production build of `the app folder`, served with `npx vite preview --port 4173 --strictPort`
Browser: headless Google Chrome (Playwright), desktop 1440 px, tablet 900 px, mobile 390 px, dark and light mode

## Summary

- **Checklist result: 36 of 36 items pass.**
- **Data/state bug fixed: 1.** A thread you publish did not appear at the top of the feed. It is fixed in `src/state/selectors.ts` and re-tested.
- **Open UI bugs for Developer 1: none found.**
- Final `npx tsc --noEmit` and `npm run build`: both pass with zero errors.

## Checklist (spec section 4.4)

### Build and basics
- [x] `npm run build` passes with no TypeScript errors. `npx tsc --noEmit` also passes.
- [x] No errors in the browser console on any route. Checked `/`, `/g/z32`, `/g/z32/diy`, `/c/marketplace`, `/t/t-z32-diy`, `/t/t-z34-maintenance`, `/t/t-z32-builds`, `/t/t-s30-marketplace`, `/saved`, `/garage`, plus an unknown thread and an unknown generation. Zero console errors and zero page errors. No errors came up during any later flow either.
- [x] Page loads in dark mode by default, with no light flash. The built `index.html` sets `data-theme="dark"` and has the inline theme script before the app bundle. `data-theme` stayed `dark` at every load stage, and the body background was `rgb(14, 15, 18)`.

### Generations
- [x] All 7 generations plus "All Generations" appear with correct chassis code, models, and years. The sidebar shows S30 1969–1978, S130 1979–1983, Z31 1984–1989, Z32 1990–2000, Z33 2003–2008, Z34 2009–2020, RZ34 2023–present, and All Generations 1969–present. The sidebar shortens long model lists ("Datsun 240Z +2", "Z Sport +3"). The spec banner shows the full model list for each generation.
- [x] Clicking each generation filters the feed and updates the spec banner and counts. Each generation shows its 6 threads only. The banner shows the right chassis, years, models, and engine. The sidebar count, the result count, and the sum of subcategory counts all agree.
- [x] In "All Generations", each card shows its chassis badge. All 42 cards have one, and all 7 chassis codes appear.

### Subcategories, sort, search
- [x] All 6 subcategories plus "All Posts" filter correctly, alone and with a generation. Each subcategory alone shows 7 cards. All 49 generation × subcategory combinations were checked, and each shows the right threads.
- [x] Each sort option changes the order correctly. Trending sorts by helpful + replies, high to low. Newest matches the created date, newest first. Most Helpful sorts by helpful count, high to low. Solved shows only the 5 solved threads.
- [x] Search matches title, body, tag, chassis code, and author as the user types. Title "plenum" gave 1 result. Body-only word "drifted" found t-s30-diy. Tag-only "tune-up" found t-s30-diy. "Z32" found all 6 Z32 threads. "FairladyDan" found all 4 of that author's threads. A partial word ("Fairl") already filters. Search inside Z33 stays inside Z33.
- [x] "Clear filters" resets generation, subcategory, search, and sort. From `/g/z32/diy?q=belt&sort=newest`, it returned to `/` with 42 cards, empty search, Trending sort, and stored last generation "all".
- [x] A search with no results shows the empty state. "zzzznonexistent999" shows "No threads match" with a "Clear filters" button, and that button brings back all 42 threads.

### Thread detail
- [x] DIY thread shows difficulty, time, tools, steps, and torque specs. t-z32-diy shows Hard, 1–2 days, the tools list, 5 steps, and 3 torque rows in JetBrains Mono.
- [x] Build journal shows the spec card and mod timeline. t-z32-builds shows the vehicle (1993 Nissan 300ZX Twin Turbo, 448 whp), key mods, and a timeline of 5 entries.
- [x] Solved maintenance thread shows the green Solved card and marks the solution reply. t-z34-maintenance shows the Solved card with a green (#2FBF71) heading and border, and exactly one reply has the "Solution" label.
- [x] Marketplace thread shows price, FS/WTB, location, condition, fits, and status. t-z33-marketplace shows $1,200 CAD (36 px), "FS · For Sale", Toronto, ON, Good, fits Z33 and Z34, and Available. A WTB listing (t-s130-marketplace) shows "WTB · Wanted" and "Budget". "Contact seller" shows the toast "Coming in the full site".
- [x] Back button returns to the same filtered feed. From `/g/z32/diy?q=belt&sort=newest`, Back returned to the same URL with the same search, sort, and cards. On a direct visit to a thread, Back returned to the last feed (`/g/z33/engine?sort=helpful`). The browser Back button also kept `/c/builds?q=journal`.

### Replies, reactions, saved
- [x] A reply appears at once, and an empty reply is blocked. An empty reply and a spaces-only reply were both blocked with "Write a reply before you post." A real reply appeared at once as "You · Just now", and the count went from 4 to 5.
- [x] Helpful toggles on and off and updates the count. Thread on the detail page: 30 → 31 → 30. Reply: 7 → 8 → 7. Card in the feed: 42 → 43 → 42.
- [x] Save toggles, and saved threads show on `/saved`, in the right panel, and in the mobile Saved tab. Save and unsave both work from the card and from the detail page. The saved thread showed in the right panel "Saved posts", on `/saved`, and after tapping the mobile Saved tab.

### New Thread
- [x] Modal opens from the top bar and from the mobile center button. Desktop top bar opens the "New Thread" dialog. At 390 px the center New tab opens a full-screen sheet (390×844).
- [x] Required fields are checked, with clear error messages. Publishing empty shows "Choose a generation.", "Choose a subcategory.", "Add a title.", and "Write something in the body." A short title shows "The title needs at least 8 characters." A 121-character title shows "The title can have at most 120 characters." A bad price shows "Enter a price as a number, or leave it empty for "Make offer"."
- [x] DIY and Marketplace fields appear only for those subcategories. DIY fields show only for DIY. Marketplace fields show only for Marketplace. Neither shows for Engine or when no subcategory is chosen. The generation is preselected to Z34 when the garage has one car (Z34) and the feed is All Generations (spec 3.5 F.4). With two cars in the garage, no generation is preselected. When the feed shows one generation (Z32), that generation is preselected instead.
- [x] A published thread appears at the top of the feed and opens correctly. **This failed at first and is now fixed (see "Bug fixes").** After the fix, publishing closes the modal, shows the toast "Thread posted", and opens the new thread with the "You" label. Back returns to the feed with the new thread first (index 0 of 43) under the default Trending sort. It also stays first under Newest and Most Helpful, and after reload.

### My Garage
- [x] User can select and unselect several generations. Z32 and S30 were added to the default Z34, then S30 was unselected. Stored garage: ["z34","z32","rz34"] after also adding RZ34. The Garage page (`/garage`) also selects cars.
- [x] Garage chassis codes show in the top bar and sidebar. The top bar chip showed "Z34 Z32 RZ34", and the sidebar My Garage showed the same codes.
- [x] "Show my cars" filters the feed to garage generations. With Z34, Z32, and RZ34 in the garage, it showed 18 threads, all from those cars, with a "My cars" filter chip. With one car (Z34), it jumps to `/g/z34`. With an empty garage, it shows the toast "Add a car to My Garage first".

### Persistence
- [x] After reload, these stay: new threads, replies, helpful, saved, garage, theme, last generation. All 7 were checked after a full reload and all stayed. The new thread kept its "You" label.
- [x] "Reset demo" clears user changes and restores the seed view. The right panel button restored 42 seed threads, dark theme, empty saved list, and the default garage (Z34). The Reset demo button on the Garage page (used on mobile) does the same.
- [x] Broken `localStorage` data does not crash the app. Tested `{broken json`, `{version: 999, ...}`, an array, `null`, an empty string, and a version 1 record with bad fields. All loaded the feed with 42 threads and no errors, and the app stayed usable. Bad fields inside a version 1 record fall back one by one (for example, a valid "z32" in the garage was kept).

### Theme and responsive
- [x] Light and dark modes both have readable text and visible focus states. Keyboard focus shows a 2 px red outline on controls in both themes. Thread title links show the outline on the whole card. An automatic contrast scan flagged labels on the placeholder art and the garage color boxes, but those sit on dark gradients. Screenshots show they are easy to read. White text on the red primary button measures 4.97:1 in dark mode and 5.88:1 in light mode.
- [x] Desktop (1440 px), tablet (900 px), and mobile (390 px) layouts have no horizontal scroll. 13 routes plus the New Thread, Garage, and mobile Search modals were checked in both themes. `scrollWidth` never went past the window width. At 900 px some shapes inside the placeholder SVG art extend past the edge, but the art clips them, so there is no scroll.
- [x] Mobile bottom tab bar works: Home, Search, New, Saved, Garage. Home goes to `/`. Search opens the search sheet (Z32 gave 6 suggestions, and "show all" opened `/?q=Z32`). New opens the sheet. Saved goes to `/saved`. Garage goes to `/garage`. The mobile generation chips and subcategory pills also filter.
- [x] Every visible button either works or shows the "Coming in the full site" toast. All main controls were used during the flow tests above. A targeted check found: Notifications (desktop) → "Coming in the full site"; Profile (mobile) → "Coming in the full site"; Contact seller → "Coming in the full site"; Share → "Link copied". No disabled buttons. Note: the full click-every-button script was stopped before it finished, as asked, so this item rests on the flow tests plus this targeted check.

### Content
- [x] At least 42 seed threads, covering every generation and subcategory pair. There are 42 seed threads and no missing pair out of 42. There are 133 replies, every thread has at least 3, and reply counts match. 5 maintenance threads are solved, and each solution reply exists. 7 DIY guides have steps with torque specs. 7 build journals have timelines of 3 or more mods. There are 7 marketplace listings (FS and WTB, CAD and USD, with Available, Pending, and Sold). Dates run from Jun 30 to Dec 22, 2026. There are 12 demo users.
- [x] No broken images. Placeholders look intentional. No `<img>` tags are rendered, because seed photos use local placeholder art. 84 art blocks were checked and none were empty. The art is a tinted backdrop with a Z coupe silhouette and the chassis code.
- [x] No leftover template text. No "Vite", "React", "lorem", "TODO", or template text in the source or the built page. The page title is "ZLINE: Every Z. One community."

## Bug fixes made (Developer 2 files)

1. **A published thread did not appear at the top of the feed.**
   - File: `src/state/selectors.ts`, function `sortThreads`.
   - Before: a new thread has 0 helpful and 0 replies, so the default Trending sort put it last (index 42 of 43). It was first only under Newest.
   - Fix: threads the viewer published (`isUserCreated`) now stay at the top of the feed, newest first, under Trending, Newest, and Most Helpful. Under Solved, only solved threads of the viewer go first. Seed threads keep their normal sort order below them.
   - Re-test: after publishing, Back showed the new thread first under Trending. Two published threads showed newest first, then the seed threads, under Trending, Newest, and Most Helpful, also after reload. The Z33 feed showed the new Z33 thread first. Reset demo removed them and restored 42 threads. No console errors.
   - No Developer 1 files were changed.

## Open UI bugs for Developer 1

None found.

## Small notes (not failures)

- When the feed shows one generation, the New Thread form preselects that generation, even if the garage has one different car. This seems sensible. Spec 3.5 F.4 only says to preselect the garage car when the garage has one car.
- The sidebar shortens long model lists ("Datsun 240Z +2"). The full list is on the spec banner.

## Clean-up

- The temporary QA scripts and screenshots in `a temporary folder` were removed.
- The preview server on port 4173 was stopped.
