# 2nd Global AI Summit 2027 | GLA University

Local frontend for the Greater Noida summit, 30 January through 1 February 2027. Built with Astryx 0.7.23, Vite, React, TypeScript, Tailwind 4, Three.js, React Three Fiber, Drei, GSAP, Motion and Lenis.

## Run

See [requirement.txt](./requirement.txt) for Windows, macOS and Linux setup, the 11-page walkthrough, 3D requirements, phone preview and troubleshooting.

Use Node 22.19 or a compatible newer LTS and run these commands in this directory.

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 4174 --strictPort
```

For a production check, run `npm test`, `npm run lint`, `npm run build` and `npm run preview`. The lint script checks TypeScript and unused symbols. The test covers IST boundaries and calendar conversion. The deployable output is dist/.

## Midnight edition

Open http://127.0.0.1:4174/ and switch from Night to Dawn. Drag the sky to turn the disk. Double-click to reset the camera. Changing the sky shifts the blue sky and lake reflections to sunrise. The new astronaut landscape in public/ridge.webp is generated art. The fallback skies in public/horizon.webp and public/portrait.webp are still renders of the shader.

For side-by-side review, keep the original running on port 4173 and open http://127.0.0.1:4174/review/watch.html in development. Both previews are interactive. Choose Desktop + phone to compare the updated page at both sizes. Select Phone view to compare the two layouts at 390 × 844 CSS pixels. The Menu button opens all eleven destinations. Use Tab to preview them and Escape to close. On About, hover or focus each day to reshape the particle globe. The comparison tool stays out of the production build.

## Navigation

The production build includes eleven HTML documents. Serve the whole dist directory with directory indexes enabled. The landing page links to /about/, /competitions/, /tracks/, /agenda/, /speakers/, /workshops/, /venue/, /faq/, /highlights/ and /register/. Each link loads its own document. Competition links use /agenda/?event=Hackathon or /agenda/?event=Agentathon and shared session links use /agenda/# followed by the session ID. Scroll through the black hole to reveal the first edition and its View highlights link. Scroll up to reverse the reveal. Only the link opens /highlights/. Existing /#highlights bookmarks redirect to that page. The Enter the summit link starts an independent 1.68-second transition, so interrupted scrolling cannot block navigation. To check this, activate it with Enter while scrolling is disabled, verify that About opens with Compare events and View agenda links, then use Back and repeat with reduced motion enabled. Browser Back returns to the opening view. The reduced-motion option skips the flight.

## Before publishing

- The supplied 2nd Global AI Summit 2027 event plan is the source for the public programme. Keep the internal briefing outside the web root.
- Confirm the Agentathon rooms, submission cutoff and judging window. Confirm the Hackathon end time, judging and awards overlap, mentor scale, and overall versus theme ranking. Resolve the panel headcounts before adding the lineup. Keep provisional calendar entries labeled until confirmed.
- Update src/event.ts, src/Competitions.tsx, src/main.tsx, index.html and test.mjs together if the programme changes. Add approved speaker bios, partners, workshop details, contact information, fees, eligibility and transport arrangements when supplied.
- The countdown targets 8 am IST on 30 January, the first check-in. Closing is 6:30 pm IST on 1 February. The agenda has 32 public entries, local bookmarks and calendar export. The overnight tea break ends the next day.
- The interactive models illustrate classification, retrieval and motion control. Official problem statements are pending. The header retains the supplied Synapse logo and the GLA crest from https://noida.gla.ac.in/logo/gla_logo.png. The 2026 recap uses the existing event photos.

## Registration

Set VITE_REGISTRATION_URL to the approved HTTPS Unstop listing and restart Vite. Leave it blank until supplied. The planned registration period runs from 20 December 2026 through 25 January 2027 at 11:59 pm IST. The pass is a local souvenir only. Registration takes place on Unstop.

## Vercel

1. Import this folder as a Vite project when authorized. Use npm ci, npm run build and dist.
2. Set SITE_URL to the public HTTPS origin to generate canonical metadata, sitemap and absolute social image links. Configure registration as above.
3. Deploy to preview first. Verify the date, directions, mobile layout, calendars, approved content and Unstop listing. Publish after organizer approval. The current build is local only.


## First summit recap

The highlights page uses the [campus announcement](https://www.linkedin.com/feed/update/urn%3Ali%3Aactivity%3A7415311172490440704/), [organizer recap](https://www.linkedin.com/feed/update/urn%3Ali%3Aactivity%3A7422511254516232192/) and [GLA University hackathon film](https://www.youtube.com/watch?v=Q7ZwhAjYbd0). The two images in public/recap are the hq1 and hq2 preview frames from that film. Confirm reuse permission with the university before public deployment. Film and report links open externally. The participation figures and winners refer to the hackathon only.
