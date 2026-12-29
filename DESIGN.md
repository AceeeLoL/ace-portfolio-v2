# Ace Losa portfolio design guide

A visitor should be able to identify Ace, understand what he builds, open a project and find his contact details within 15 seconds. The artwork rewards a slower visit. Every essential action should be available without waiting for an animation.

## Art direction

Imagine a retro-futuristic astronomy publication printed from antique engraved plates. Keep the visual language consistent across scenes. Draw on Ryoku for hierarchy and motion, NOCTRA for scale and Kozmik for annotations. Create original compositions.

| Principle | Apply it to the page |
| --- | --- |
| Yūgen | Convey distance through overlapping Bicol ridges, a vast sky and an unoccupied foreground. |
| Ma | Give each scene one focal point. Leave quiet space around the sun, headings and reading column. Reveal technical annotations on interaction. |
| Wabi-sabi | Use fine hatching, irregular contours and subtle ink grain. Keep body text, focus indicators and controls crisp. |

Use Japanese design principles through composition, pacing and restraint. Avoid decorative Japanese writing and borrowed cultural symbols. Ground the landscape in the Philippines with terrain inspired by Isarog and Mayon. Keep the landscape uninhabited. Let the ridges drift slowly at different depths.

Use handcrafted vectors, seeded procedural artwork or verified public-domain sources. For external material, record the creator, original URL, rights evidence and modifications alongside the asset. Keep generators reproducible. Avoid AI imagery and gradients used as substitutes for illustration.

Use acelosa.dev as the browser title across the site. The tab icon is the vermilion star on midnight ink.

## Type and color

Use large italic serif type for editorial headings, a readable sans serif for prose and compact monospace for navigation, captions and instrument labels. Keep captions subordinate to the artwork. Use fine rules and aligned columns to connect sections. Avoid generic card grids.

Set the hero name in italic serif. Pair upright “Selected” with italic “Work” above bold sans-serif project names. Use upright serif for individual record titles. Keep Toolkit and Records aligned with matching vertical spacing.

On desktop, place the processor on the left and the orbital chart on the right. Shrink the core as it crosses diagonally through the space between the skill list and archive entries. Keep the text stationary and unobstructed.

Carry the 48 engraved dial marks and four compass points from the processor into the planet. Let the dial tilt upright and the traces unfold into rings before the chart labels appear. Use the same bezel for the traveling core and the finished planet.

Use the existing variables in [app/style.css](app/style.css). Reserve the accent for the sun, current selection and meaningful interaction cues.

| Token | Midnight | Paper |
| --- | --- | --- |
| Background `--bg` | `#101010` | `#F0E5D0` |
| Text and linework `--ink` | `#EFE6D5` | `#171614` |
| Accent `--sun` | `#FF5C28` | `#C64116` |

Persist the selected theme across visits. Let the change spread from the sun. Maintain legibility in both palettes, including over textured artwork.

## Page sequence

1. **Hero.** Give the terrain the largest visual area. Keep Luigi Ace Losa, role, internship availability, View work and Get in touch in the lower introduction. Keep the sky clear of an ACE wordmark or replacement headline.
2. **About.** Introduce Ace in a casual first-person voice. Use concrete details about his studies, technical curiosity and interests. The textured solar disc with its orbit and satellite is the illustration. Keep the retired mountain seal and vinyl-to-emblem transition out of this scene.
3. **Selected Work.** Keep one compact index beside one shared illustration. Scrolling, hovering, keyboard focus and tapping should select the same projects. Keep each repository link distinct from the preview control.
4. **Toolkit.** Keep three concise groups with data first and the full skills list in the résumé. Separate the engraved processor layers as the section enters view. On the way to Records, retract the traces, close the layers and turn the core into the planet and its rings. Keep this reversible with native scrolling, no pinning or snapping. On phones route the small core along the right edge. With reduced motion show both complete illustrations. Avoid proficiency ratings and invented claims.
5. **Records.** Link Education to a hollow orbit marker and Experience to a vermilion diamond. Move them slowly, pause and highlight the corresponding marker on hover or focus, and keep the text still and visible. Respect ambient pause and reduced motion. On phones keep the planet beside the heading and stack the entries beneath it.

6. **Contact and footer.** Close with a coastal radio observatory, engraved islands and moonlight across the water. Draw the Luigi Ace Losa signature below the contact options. Keep the dish array to the right of the text on desktop and beneath it on phones. Pulse the signal arcs only while visible and respect ambient pause. Keep the contact text stationary and immediately usable. Share email, Copy email, GitHub, LinkedIn and résumé links with the quick Contact dialog. Keep Back to top in the footer.

Keep About before Work in the header. View work jumps straight to the index. Hide the header on downward scroll and restore it on upward scroll or keyboard focus. Keep the work progress bar visually separate from the header. The Contact shortcut opens the quick dialog.

## Chapter navigation

The star and Menu label open a full-screen chapter index. Pair the numbered links with an orbital dial. Mark the current chapter with a vermilion dot and move the dial on hover or keyboard focus. Keep all links usable during the entrance animation. Escape returns focus to Menu. Chapter links close the index and move focus to the destination.

Use the page edge for the six chapter markers. Keep them distinct from the three-project counter. On narrow screens, stack the dial above the links and omit the long chapter name from the header. Use the native cursor throughout navigation.

## Résumé

Offer the web résumé and direct PDF download at Records. Keep the web version in the saved theme with clear headings and a prominent download link. Use a single column of selectable dark text on white A4 paper for the PDF. Preserve a natural reading order, standard section headings and visible contact URLs. Avoid decorative artwork, tables and skill ratings. Let longer content flow onto another page before shrinking the text.

## Motion and continuity

- **Opening print.** Register the marks, orbits, type and etched terrain in about two seconds, with a 2.5-second maximum. Show it once. Allow immediate skip via button, scroll or Escape. Bypass it on repeat visits, deep links and reduced motion. Never block content on loading. Omit replay controls.
- **Hero to About.** Carry the disc into About with continuous position, texture and scale. Keep the eclipse state shared. Use the actual artwork bounds as endpoints. On desktop the disc stays in the right column. On phones it moves toward the centered composition.
- **About to Gridlock.** Flatten the disc into the server face, separate the plates and resolve the network. Aim directly at the measured server center. Avoid fixed horizontal waypoints or a sideways detour. Preserve enough reading time for the biography on short screens.
- **Project index.** Assemble Gridlock’s terminals and network lines, blend the two Image Composite exposures, then turn the engraved Spoti-Scrape vinyl and animate its waveform. Keep the current row, counter and artwork synchronized. Preserve natural scrolling in both directions.
- **Image Composite.** Keep the planet registered to its outline. Cycle through a boundary trace, grayscale lightness band and paired ink samples. These illustrate analysis methods without claiming measured values. Clear the scan during manual blending and hide it for reduced motion.
- **At rest.** Use subtle star drift, orbital motion and small project-specific details. Pause ambient loops offscreen, in background tabs and during scroll transitions. Honor the pause control. Keep the site silent.

Use [SolarTransfer](app/SolarTransfer.tsx) for scene handoffs, [WorkIndex](app/WorkIndex.tsx) for project morphs and [MotionControl](app/MotionControl.tsx) for ambient playback. Favor transforms and opacity. Avoid scroll hijacking, mandatory snapping and continuous work on hidden scenes.

## Searching viewfinder

Use [Finder](app/Finder.tsx) for the frame, [Identification](app/Identification.tsx) for object details and [motion.css](app/motion.css) for presentation. The values below describe the current tuning.

| State | Behavior |
| --- | --- |
| Searching | Over eligible artwork, show a 108 × 32 px bracketed frame with a pulsing accent and SEARCHING. Follow the mouse with roughly 58 ms of smoothing. Stop updating once settled. |
| Locking | Expand toward the object’s measured bounds over 440 ms. Roll SEARCHING into the object name inside the same label. No drag, click or dwell needed. |
| Locked | Keep the frame steady while the guides track the pointer. Reveal the scan, dimensions and coordinates. Update Solar disc to Solar eclipse when toggled. |
| Releasing | Contract toward the moving pointer over 380 ms and restore SEARCHING. Start an interrupted transition from the visible frame. |

Keep the native cursor over navigation, text and controls outside the artwork. Touch and keyboard users must be able to identify subjects and operate the eclipse without the custom cursor. Reduced motion should show stable artwork and immediate feedback.

## Performance and responsive artwork

The 1200 × 630 sharing image uses the same seeded terrain and stars as the homepage. Run `node art/share.mjs` with Node 22.18+ after changing the artwork, public name or role. Check the role clears the left ridge before publishing. Keep the homepage title `acelosa.dev` and use a descriptive title for the résumé.

Run `node art/coast.mjs` to regenerate the contact panorama. Keep the original terrain plates at full resolution for desktop. Run `node art/mobile.mjs` after changing the landscape to rebuild the 1440 px mobile WebP variants. Pause canvas drawing during scrolling and when the menu is open. Batch cursor updates per frame and keep the viewfinder inside viewport edges. Prefer a static illustration when scroll timelines or motion are unavailable.

## Review checklist

- Check desktop and narrow phone layouts in both themes. Inspect label contrast, text wrapping, clipping and horizontal overflow.
- Test first visit, skip, repeat visit, direct links to About and Work, and persisted theme.
- Scroll slowly, rapidly and in reverse through both disc handoffs. Look for duplicate suns, jumps, sideways drift and header overlap.
- Move between the sun and mountain, then back to open sky. Check the shared viewfinder on project plates, processor, orbital chart, moon and observatory. Test rapid direction changes, eclipse toggling and the return to the native cursor.
- Verify keyboard focus, touch selection, repository links, Contact, reduced motion and ambient pause. Confirm that essential information remains readable without animation.
