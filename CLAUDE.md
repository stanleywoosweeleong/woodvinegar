# Wood Vinegar app: standing rules

Follow these on every change. They come from the owner's requests.

## Mobile first
- Most readers use a phone. Check every change at 360–390 px wide, light and dark.
- **Font size:** body text 17 px (17.5 px under 600 px wide). Secondary text (captions, legends, hints, tables, tabs, pills) no smaller than about 15 px (.95rem). No sideways scrolling.
- **App name in the header:** 1.3rem (about 21 px) on phones, 1.4rem wider, weight 800, never cut off. The header icon buttons are 44 px, so a smaller name looks weak beside them. Button labels ("EN") show only above 520 px; the logo hides only at 365 px or less.
- **Font weight:** body 450, Chinese 500 (`--w-body`); headings 800, card titles 700, buttons, tabs and chips 600–700. No thin text.
- **Words inside pictures (SVG):** labels must show at 15 px or more on a 390 px phone. A picture shows at about 352 px wide there, so the font size in the viewBox must be at least 15 × viewBox width ÷ 352: 16 for a 360-wide picture, 18 for 400, 19 for 440, 21 for 480. Wrap long labels onto two lines rather than shrink them.
- Form fields (calculator dropdowns and number box) show their value at weight 600.
- **Light mode is paper white:** cards `#FBFAF5` on a soft paper page `#F1EDE3`, as in Soil Recovery. Never pure white, except behind the QR code (it must stay `#fff` to scan).
- **No wasted width on phones:** a card's icon sits beside its title, and the text below runs the full card width (never an icon column beside the text). On phones every table becomes a stacked list: the first cell in bold, the other cells below it (labelled with their column name when the table has 3 or more columns; a source-only cell sits beside the first cell). Numbered steps put the number beside the step title, with the text at full width. On wider screens tables stay tables. Words in a picture's box must fit inside it; long labels go on two lines.
- **Pictures** are drawn in the app as SVG (no image files, so they work offline and follow light/dark). They show only facts the text already cites, carry a cited caption, and are called teaching sketches when they are not to scale. Current set: Overview cycle; How it is made: kiln slider (the pipe runs through a tank of cooling water and drips into a collector: a water-cooled pipe is the cited method, step 5; the liquid must not run into the water, which would dilute it), yield bars (step 6), bamboo-pole condenser, a drawing on each kiln card; Refining: five-step strip, settling jar, pH scale; What is in it: compound bars, where the compounds come from, use-dose plant; Farm uses: farm map (tap a label to jump to its card), liquid calcium steps, charcoal vs ash; calculator tank; Safety gear. Prefer a picture to a paragraph when a page feels text-heavy. The kiln slider and the settling jar animate (one shared player, `PLAY` in app.js): a Play/Pause button runs the slider forward (kiln 40→250 °C at 30 °C a second, the fire growing; jar six months in six seconds, tar sinking and oil rising), each plays once by itself the first time it comes into view if the reader has not touched it (never with reduced motion), and the slider still works by hand (touching it stops the animation; readouts round to 5 °C and half months). The kiln picture is rebuilt only when its stage changes, so the smoke and drip never restart mid-move. Play/Pause icons are drawn SVG, not symbol characters (some phones show ⏸ as a box); the labels are `ui.play` and `ui.pause`. The use-dose plant slider stays a plain slider with no Play button (owner's choice, December 2026).
- **Update notice** is two rows: the message with × beside it, then a full-width Update button. Never centre a floating box with `left:50%` and a translate: the box can then use only half the screen, and Chinese broke after every two characters. Use `left:0;right:0;margin:0 auto` with a set width.
- Tap targets at least 44 px. No double-tap zoom (`touch-action:manipulation`); pinch zoom stays.
- Slider handles are drawn by the app (brown, ringed): iPhones ignore `accent-color` and show a white handle on a white card.

## Navigation (as in Soil Recovery)
- Every move to a section is a browser-history step: the phone's Back button goes back one section, to the same place on the page, and closes an open dialog first.
- The language picker always fills the whole screen (app icon, name, the four languages); the app must not show behind it. On first launch it has no ×; from the language button it has a × in the top corner.
- On phones (600 px wide or less) the tab strip at the top is hidden; the bottom bar is the navigation. Wider screens keep the tabs.
- Each section remembers where the reader left it: Previous, Next and the section list return to that spot (for example, back to the Farm uses card after "Work out the amount"). The app logo, a use card's calculator button and picking the section you are already on open the page at the top. Remembered spots are forgotten when the language changes.
- Bottom bar: the current section on the left (tap for the list), previous and next round buttons on the right, next filled. A quick double tap moves one section.

## Content
- Units: **acres**, not hectares (farmers here speak in acres). Keep the original unit (for example rai) beside it when quoting a paper.
- Every use gives a **dose a farmer can measure** (ratio, ml per litre, litres per tonne, ml per m²). If a study did not report a dilution, say so; do not invent one.
- Say each fact once, in the section it belongs to; do not repeat it on other pages, and do not repeat a picture's numbers in its legend.
- Every fact is cited `{n}` to `src/sources.json`; check DOIs against Crossref. Label unverified or seller-only claims as such.
- Languages: English, Simplified Chinese (Traditional is generated), Malay. Change all three packs together; `python3 build.py` checks structure, citations and placeholders.
- **How often:** a use card shows "How often" only when a cited study states the schedule; never fill one in from sellers or guesswork.
- **Malaysian and tropical crops** (Farm uses, after the trials table): Brassica rapa and pandan (Malaysian studies), open-field tomato, oil palm nursery (lab only). In December 2026 no published field trial was found on oil palm, durian, chilli, banana or pineapple; the page says so. Add a crop only from a published study.
- **Mixing with sprays** sits in "Good partners and bad partners": copper (do not mix: acid), insecticides (keep the label rate: no study tested less), weed killers (no help to glyphosate, weakens 2,4-D).
- **Malaysian audience:** most readers are Malay Muslims. Never mention pigs, pork or pig manure anywhere, including in a reference title: use "animal" or "livestock manure" (baja kandang, 畜禽粪肥), and if a study's title names pigs, leave that study out rather than alter its title.
- **Left out on purpose: banned pesticides.** Never name a banned or internationally restricted pesticide (for example carbosulfan), even to report a study or to warn against it: farmers here know such products are banned yet still use them, and workers bear the risk. Leave such a study out; mention only products a farmer may lawfully use.
- **Left out on purpose: smoke led straight into a water tank** ("water scrubber"; the tank water slowly becomes a weak wood vinegar). It exists (Sari 2024, doi 10.1080/02773813.2024.2407374, Indonesian coconut-shell study), but no study gives the water's strength, so the app's doses would not fit it, and the tank also takes in the early wet and late tar-heavy smoke. The owner chose to keep the sealed pipe through cooling water (December 2026).
- **Left out on purpose: swiftlet (bird's nest) houses.** Farmers use wood vinegar there, but no published study or official guideline backs any use or dose (researched December 2026; every claim found came from sellers). Do not add it unless published evidence appears.
- **Left out on purpose: Malaysian rules on selling or registering wood vinegar** (Pesticides Act 1974, Pesticides Board, myOrganic). The owner decided the app will not discuss them (December 2026): raising it could invite more rules for farmers. Do not add a Malaysia regulation note, and do not claim it is unrestricted either. The general line on the Safety page ("not registered as a pesticide or herbicide in many countries", Japan source) stays as it is.
- Keep the Woo Brothers share box (QR, WhatsApp, Copy, "More apps: Woo Brothers · woobrothers.my").

## Before pushing
Run `python3 build.py`, then `node tests/app-test.js index.html`, `node tests/back-test.js index.html`, `node tests/text-test.js index.html` (text size, weight, labels inside pictures, the header name and the update notice's layout, in all three languages), `node tests/robust-test.js index.html` (bad calculator entries, a phone that refuses to save settings, a language change mid-quiz, a broken source link, the kiln and settling jar Play buttons) and `node tests/offline-test.js` (offline use, a failed first install, other pages not answered with the app, another app's files left alone, at most one update check an hour, the start address answered offline for any request).
- The calculator never guesses: an empty, zero, negative or impossible ratio or tank size shows a prompt instead of an amount, and a mix stronger than 1:16 shows the crop warning.
- `build.py` compares each number with its unit, and each ratio, between languages: a swapped dose fails the build. When Chinese or Malay writes a unit as a word (吨, tan), add it to the unit-word list in `pairs()`.
- **Never touch other apps on the same address.** Soil Recovery, PlantPhysiology and this app all live on stanleywoosweeleong.github.io, so:
  - the manifest keeps its own `"id": "/woodvinegar/"`, so a phone never mistakes this app for another installed one (or another for this);
  - icon files carry the app's name (`icons/wood-vinegar-*.png`), never a shared name like `icon-192.png`;
  - the service worker handles only requests inside its own folder (`/woodvinegar/`) and looks only in its own cache (`wood-vinegar-shell`); it never answers or stores another app's page, icon or manifest.
- Update checks ask the server about every app file, so the app checks when it opens and then at most once an hour when the reader comes back to it; never on every app switch.
- Publish by pushing to `main` (GitHub Pages).

## Research notes
- `docs/research/calcium.md`: evidence behind the liquid calcium card (shells or GML steeped in wood vinegar). No crop trial of the wood-vinegar version exists; keep the card's "Do not claim" limits when editing it.
- `docs/research/bamboo.md`: bamboo vinegar, bamboo charcoal and bamboo ash. Bamboo vinegar is wood vinegar from bamboo: never claim it is stronger, purer or safer. Keep charcoal and ash apart; no bamboo-ash crop trial exists, so ash doses follow wood-ash extension guidance.
