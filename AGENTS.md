# ACE Portfolio V2

## Purpose and scope
Luigi Ace Losa (Ace) is a BS Computer Science student at Ateneo de Naga University, Naga City, Philippines, seeking software engineering internships. Make his name, role, work and contact clear in 15 seconds. Write in a casual, thoughtful voice. Avoid forced poetry. Data and AI engineering are interests explored through Python and SQL coursework. Never invent accomplishments, dates or proficiency.

Keep acelosa.dev and the existing GitHub site live. No deployment, DNS changes or V1 edits without explicit direction. Start fresh except for the three project links. Work locally and keep the preview easy to run.

## Design direction
Read [DESIGN.md](DESIGN.md) before changing layout, artwork, typography or motion. Update that guide when Ace approves a change in direction. Preserve the Next.js guidance below.

- Treat the site as a retro-futuristic astronomical publication. Use negative space, engraved detail and restrained vermilion accents. No decorative Japanese text, borrowed emblems or AI imagery.
- Keep Luigi Ace Losa in the lower introduction. Let the Bicol landscape dominate the hero. Leave the space above it free of headlines and standalone wordmarks.
- Preserve the current order of Hero → About → Selected Work → Technical toolkit → Records → Contact. Keep the direct View work shortcut and Contact dialog accessible from the opening screen.
- Carry the same solar disc from the hero through About into Gridlock. Use the searching viewfinder only over artwork. Keep navigation, scrolling and text selection native.
- Keep the experience silent. Support touch, keyboard, reduced motion and the ambient pause control. Exclude games, collectibles, achievement systems, personal collections, CLI features, pets and hidden interactions.

## Content and maintenance
- Edit profile details, biography, skills and project descriptions in [app/content.ts](app/content.ts). Keep layout and animation logic out of the content file.
- Keep Gridlock, Image Composite and Spoti-Scrape as direct GitHub links. Preserve the compact index and shared illustration. No case studies, demos, forms, CMS or backend.
- Keep original artwork generators and deterministic seeds in [art](art/). Document the provenance of any public-domain material before using it.

- Maintain education and experience in the records array in [app/content.ts](app/content.ts). Hide empty categories and omit unknown dates.
- The [web résumé](app/resume/page.tsx) and [PDF](app/Luigi-Ace-Losa-Resume.pdf/route.ts) share [résumé data](app/resume/data.ts). Rebuild with `npm run build` after content changes. Verify the generated PDF in `out/` for readable text extraction, working links and page breaks. Keep generated files out of source edits.

## Navigation
Keep the chapter index in [app/Navigation.tsx](app/Navigation.tsx) synchronized with section IDs and reading order. Keep the direct About, Work and Contact shortcuts. The chapter index links to the closing Contact section, while the header shortcut opens the quick dialog.

## Verification
Run `npm run dev` for local preview. Keep development controls separate from production. Before release, complete the [design review](DESIGN.md#review-checklist) and run `npm run build`. Leave the production address unchanged until approved.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->


