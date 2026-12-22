# Developer / Software Engineer Portfolio

A zero-build, single-screen interactive portfolio laid out as an edge-to-edge thirteen-panel street poster that flips in place into editorial reading spreads and live browser experiments.

## Local preview

Serve the `public/` directory from any ordinary static web server:

```bash
python3 -m http.server 8000 --directory public
```

Then open `http://localhost:8000/`. No build step, bundler, backend, account, or database is required.

## Editing identity and articles

- **Profile, stories, and supporting tiles**: Edit `public/stories.js` (`window.PORTFOLIO_DATA`).
  - Update `profile` (`name`, `firstName`, `lastName`, `location`, `timeZone`, `jobTitle`, `knowsAbout`) to customize the identity and live clock.
  - Edit each topic entry under `stories` (`intro`, `about`, `craft`, `tape`, `wave`, `work`, `skate`, `stack`, `notes`, `spring`, `github`, `years`, `off`, `hello`).
  - Within `article`, the first paragraph is styled as the lead. Adding a vertical bar (`Subhead|Body text`) renders the prefix as a bold inline subhead above the rest of the same paragraph.
- **Metadata and home poster markup**: Keep `<title>`, `<meta name="description">`, JSON-LD `ProfilePage` structured data, and the initial home tile text in `public/index.html` aligned with `public/stories.js`.
- **Photographs**: Replace `public/art/p0.jpg` through `p3.jpg` with square masters using the same filenames.

## Related links and visible slots

Each topic defines an ordered list of supporting `blocks` in `public/stories.js`:

- Index `0` is always the display title (`H2`).
- Blocks are allocated sequentially across the 13 grid cells (`0` through `12`), skipping the selected `Close` tile and any cells reserved underneath the cream reading sheet.
- Keep the first six blocks indispensable—they appear across both wide (5-column) and portrait (3-column) layouts. Trailing blocks (`07`–`09`) automatically fill extra slots on wider screens and are omitted cleanly when fewer slots are available.
- Internal links (`{ type: 'topic', label, to }`) switch the active topic inside the open spread while keeping the original `Close` tile, grid geometry, and colour assignment in place.

## Optional integrations

Both optional settings live under `window.PORTFOLIO_DATA.profile` in `public/stories.js` and default to empty strings so the site works out of the box:

1. **Public GitHub repositories (`githubUsername`)**:
   - Leave `""` to show the curated open-source maintainer links (`Tone.js`, `wasm-bindgen`, `TypeScript`).
   - Set a valid public username (1–39 letters, digits, or hyphens) to switch the GitHub spread to your three most recently updated public repositories fetched via the unauthenticated GitHub REST API, falling back to a direct `Visit GitHub` profile link if the request fails, returns empty, or hits rate limits.
2. **Contact email (`contactEmail`)**:
   - Leave `""` for local demo mode (`Save draft`), which validates the form and downloads a UTF-8 `project-draft.txt` file directly to the visitor's device.
   - Set an email address to switch the button to `Write email`, opening a pre-filled `mailto:` draft (`Project enquiry`) in the visitor's mail client.

## Typefaces and licenses

Local WOFF2 subsets and full SIL Open Font License 1.1 notices are bundled in `public/fonts/`:

- **Anton** (`anton-latin.woff2`, `anton-latin-ext.woff2`) — see `public/fonts/OFL-Anton.txt`
- **Archivo** (`archivo-latin.woff2`, `archivo-latin-ext.woff2`) — see `public/fonts/OFL-Archivo.txt`

## Verification summary

Checked across wide desktop (`1440×900`, `1366×768`, `844×390`), portrait phone/tablet (`390×844`, `320×568`, `768×1024`), and directly across the `11/10` aspect-ratio threshold (`990×900` vs `991×900`):

- Exact zero-scroll viewport fit (`scrollWidth === innerWidth`, `scrollHeight === innerHeight`) and 13 selectable home tiles at every tested size.
- Fresh-session ordered intro cascade (`minaPrinted` in `sessionStorage`), reload skip, and clean interruption via key, tap, and resize.
- All 13 home spreads plus `spring`, verifying `Close` registration, zero overlap between the reading sheet and visible controls, binary-search label fitting, and multi-page CSS column pagination with keyboard arrow and focus-handoff support.
- Live Web Audio eight-step sequencer (`Pocket Tape`) with audio teardown on stop and navigation, damped bounce physics (`Kickflip`), 52-bar parametric waveform (`Signal`), external GitHub links, and contact form validation, orientation-change preservation, and local `.txt` draft download.
