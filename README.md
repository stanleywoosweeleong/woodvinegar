# Wood Vinegar · 木醋液 · Cuka Kayu

A phone-first reference app on **wood vinegar** (pyroligneous acid) for farmers: how it is made, how it is refined, what compounds are in it, and how it is used on soil, crops, compost and livestock. Every fact links to its source.

Languages: **English, 简体中文, 繁體中文 and Bahasa Melayu**. Pick one on first launch; change it later with the globe button. The choice is remembered on that device.

## What's inside

| Section | Contents |
|---|---|
| Overview | What wood vinegar is, the charcoal-and-vinegar cycle, six benefits with the evidence, and an honest note on its limits |
| How it is made | "When to collect" picture: a slider for the smoke temperature at the chimney outlet (collect at about 80–150 °C), the steps, common kilns, raw materials, yields |
| Refining & quality | "Let it settle" picture: a slider for months of settling (oil film, vinegar, tar), refining steps including distillation, quality ranges (pH, specific gravity, dissolved tar), quick checks |
| What is in it | A composition chart (about 85% water; what makes up the organic part), seven groups of compounds with examples and what they do, and a "weak helps, strong burns" slider for dilution |
| Farm uses | Eleven uses (soil, leaf spray, seed soak, rice, stress, insects, diseases, weeds, compost, salty soil, livestock), each with the rate used in studies, how, the evidence and cautions; a table of trial results; good and bad partners |
| Dilution calculator | Pick a use and a tank (16 L, 20 L, 200 L, 1,000 L or your own) and get the millilitres of wood vinegar to add |
| Safety | Do and don't, the risks (tar and PAHs, methanol, formaldehyde, plant burn), and what to ask when buying |
| Quiz | Eight questions with explanations |
| Glossary, Sources | 20 terms; 32 references, with DOIs checked against Crossref |

Rates in the app come from published trials, not from product labels. Field rates and yields are given per **acre** (converted from the papers' per-hectare and per-rai figures: 1 acre = 0.405 ha, 1 rai = 0.395 acre). Where the evidence is thin or mixed (pests, livestock, rice), the app says so.

## Moving around

Tabs at the top and a bar at the bottom (as in Soil Recovery): the bar shows the section you are in (tap it for the list of all sections), with previous and next buttons and a thin progress line. The eight teaching sections are numbered; the glossary and sources come last, after a divider. A quick double tap moves only one section.

The phone's **Back** button works like it does in Soil Recovery: every move to a section is a step in the browser history, so Back returns to the previous section. It also returns to the same place on the page you left, closes an open dialog (share, language, section list) before anything else, and takes you from a source back to the sentence that cited it.

## Install and offline use

The app is a Progressive Web App. Open it once while online and it saves itself on the device; after that it opens with no connection.

- **iPhone / iPad (Safari):** Share → **Add to Home Screen**.
- **Android (Chrome):** menu → **Install app** (or **Add to Home screen**).
- **Desktop (Chrome / Edge):** the install icon in the address bar.

When a new version is published, the app shows "A new version is ready" with an **Update** button. There is no version number to change: `sw.js` compares the published `index.html` with the saved copy.

To publish with GitHub Pages: **Settings → Pages → Deploy from a branch → `main` / root**. The app's address is then `https://stanleywoosweeleong.github.io/woodvinegar/` (used by the QR code and share links in `build.py` and `src/app.js`).

## Repository layout

```
src/template.html     Markup and styles
src/app.js            Logic and the pictures (drawn in code: offline, themed and translated)
src/i18n/en.json      English text
src/i18n/zh.json      Simplified Chinese (Traditional is generated from it with OpenCC)
src/i18n/ms.json      Malay
src/sources.json      Reference list (kept in the language of publication)
build.py              Checks the language packs and builds index.html (with the QR code)
index.html            The generated app (do not edit by hand)
sw.js                 Self-updating service worker
manifest.webmanifest  PWA manifest
icons/                App icons and link-preview image (tools/make_icons.py)
tools/make_qr.py      Offline QR code for the share box
tests/                Browser tests
docs/research/        Research notes behind the content (calcium.md, bamboo.md)
```

## Making a change

1. Edit `src/template.html`, `src/app.js`, a language pack or `src/sources.json`.
2. Run `python3 build.py` (needs `pip install -r requirements.txt`, which pins the versions). It fails if a translation file is missing or does not match the English structure, if a citation or placeholder was lost, if a number, a dose with its unit or a ratio differs from English, if a citation number has no source, or if a source link is not a plain https address.
3. Run the tests (need Node and Playwright with Chromium):
   - `node tests/app-test.js index.html`: every section in all four languages, light and dark: no errors, no sideways scrolling, citations resolve, sliders, calculator, quiz and share box work.
   - `node tests/back-test.js index.html`: the Back button (one section at a time, same place on the page, dialogs close first, citations), the section list and the double-tap guard.
   - `node tests/offline-test.js`: the app reloads with the network off.
   - `node tests/share-box-test.js index.html --open '#shareBtn' --langs en,zh-Hans,ms --set-lang "document.querySelector('#langPick [data-pick=\"'+L+'\"]')?.click()"`: the Woo Brothers share-box standard.
4. Commit and push.

Text in the packs may use `**bold**`, `*italic*` and citations like `{3}` or `{13,23}`, which link to the numbered sources.

By Woo Brothers · [woobrothers.my](https://woobrothers.my/)
