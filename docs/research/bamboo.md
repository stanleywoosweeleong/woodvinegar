# Bamboo vinegar, bamboo charcoal/biochar and bamboo ash: research notes for the wood vinegar app

> Research notes behind the app's bamboo vinegar note (How it's made), the Japanese standard in Refine and quality, the bamboo vinegar doses on the seed soak, leaf spray and compost cards, and the "Charcoal and ash: not the same" section (Farm uses). Compiled December 2026.
> In the app: nihonmokusaku.jp standard = [38], Ministry of the Environment 資料4-3 = [39], Mu 2004 = [40], Mu 2006 = [41], Liu 2023 = [42], Sulaiman 2005 = [43], Nazri 2024 = [44], Zhang 2024 = [45], Hien 2020/2021 = [46], Su 2024 = [47], Sim 2025 = [48], UGA B1142 = [49], UNH = [50]. "[app #n]" below refers to sources that were already in the app.

Prepared 10 December 2026. These are research notes only. The repo was not edited.

**Tags:** STUDY = peer-reviewed paper. EXT = extension, government or standards body. CHEM = my own calculation or chemistry reasoning. VENDOR = seller or producer. UNVERIFIED = seen only in a snippet or secondary citation, or the full text could not be read.

**DOIs:** every DOI below was resolved against api.crossref.org/works/DOI on 10 Dec 2026. Each returned the title, authors and year given here. Where a source has no DOI, the URL is given.

**Units:** 1 ha = 2.471 acres, so t/ha ÷ 2.471 = t/acre. 1 acre = 4,047 m². 1 rai = 0.395 acre (1,600 m²).

**Existing app sources** are cited as **[app #n]**, where n is the source's position in `src/sources.json`.

---

## 1. Bamboo vinegar (竹醋液, cuka buluh) compared with wood vinegar

### 1.1 Composition: broadly the same liquid as wood vinegar

**Thai side-by-side test.** One Thai-Iwate kiln was used for bamboo and three woods [app #5] (STUDY).
- Mixed bamboo: pH 2.97, specific gravity 1.012, orange-brown, clear.
- The three woods: pH 2.91–3.12, specific gravity 1.010–1.012.
- Bamboo vinegar fell inside the wood vinegar range on every property measured.
- Source: Laemsak & Chotikhun 2007, Thai J. For. 26:78–85, Table 3.

**Moso bamboo (Japan): eight fractions collected at different smoke temperatures** (STUDY). Source: Mu J, Uehara T, Furuno T (2004), J. Wood Sci. 50:470–476, doi:10.1007/s10086-003-0586-y.
- pH ranged from 1.9 to 2.9.
- Acidity (as acetic acid, w/w) ranged from 3.61% to 8.75%.
- Specific gravity ranged from 1.0176 to 1.0381.
- The lowest pH (1.9) and highest acidity (8.75%) came from the 250–300 °C fraction.
- Acetic acid made up 39–63% of the ether-extractable organics. Phenol plus o-cresol made up about 4–7%.
- Ether-extractable organics were about 12–13% of the whole vinegar. The rest is mostly water.
- Note: these temperatures were measured in the furnace smoke funnel. They are not the same as the 80–150 °C chimney-mouth figure in the Japanese standard below.

**Madake and moso bamboo vinegar** are described as about 90% water. Acetic acid is the main acidic component (STUDY). Source: Mu J, Uehara T, Furuno T (2003), J. Wood Sci. 49:262–270, doi:10.1007/s10086-002-0472-z [app #17].

**Moso bamboo (Taiwan), GC-MS of the organic fraction** (STUDY). Source: Lin HC (2018), "Preliminary Safety Evaluation of Bamboo Pyrolysis Products: Charcoal and Vinegar", IntechOpen, doi:10.5772/intechopen.68542.
- Acids 10.7–20.1%, phenols 57.9–66.0%, ketones 10.1–18.8% of GC peak area.
- These are relative peak areas, not concentrations in the liquid.
- Ames tests on the vinegar were below the mutagenicity threshold (ratio under 2).

**Thai *Dendrocalamus asper* (buluh betong) compared with a commercial wood vinegar** (STUDY). Source: Sumanatrakul P et al. (2015), Energy Procedia 79:691–696, doi:10.1016/j.egypro.2015.11.558.
- Phenolics were 11.97% in the bamboo vinegar against 21.84% in the commercial wood vinegar.
- The wood vinegar was also stronger as an antifungal and as a rubber-latex coagulant.
- One comparison only; the wood source was not specified.

**Formaldehyde (Japan Ministry of the Environment)** (EXT). Source: 環境省 中央環境審議会 / 農業資材審議会 合同会合, 資料4-3 「木酢液の論点整理」 (about 2010), https://www.env.go.jp/council/10dojo/y104-23/900431391.pdf.
- 61 certified commercial products were tested.
- Bamboo vinegar (15 samples, all moso): mean 260 ppm, range 80–502 ppm.
- Distilled bamboo vinegar (10 samples): mean 219 ppm.
- Wood vinegar (30 samples): mean 275 ppm, range 107–602 ppm.
- The paper also records one wood vinegar sample at 3,000 ppm formaldehyde that tested mutagenic. It was thought to come from glued building waste.
- So bamboo and wood vinegar are similar, and feedstock purity matters more than whether the source is bamboo or wood.

**Mutagen** (STUDY). Source: Onoda A, Asanoma M, Nukaya H (2016), Biosci. Biotechnol. Biochem. 80(5):833–839, doi:10.1080/09168451.2015.1136880.
- 10 wood and 10 bamboo pyroligneous acids were tested.
- 18 of the 20 were Ames-positive (TA100, without S9).
- Methylglyoxal was the main mutagen.
- So bamboo vinegar is not a "safer" class than wood vinegar.

**PAHs and tar.** I found no published PAH measurement for bamboo vinegar. Lin (2018) only notes that carbonisation above about 500 °C produces PAHs such as naphthalene and phenanthrene; she did not measure them (STUDY, qualitative). Keep the app's existing birch data [app #9, #10] as the general case.
- Bamboo tar (the heavy layer) is phenol-rich: total phenolics were 45–48% of two bamboo tar samples (STUDY). Source: Maliang H et al. (2021), Plant Disease 105(2):331–338, doi:10.1094/PDIS-06-20-1157-RE.

**Claim to discard.** A Philippine DTI bamboo roadmap says bamboo "pyroligneous liquid… contains more than 30% acetic acid" (EXT). This conflicts with the measured 3.6–8.75% acidity above. Its own composition table reports acetic acid in "ppm" units that cannot be right. Treat it as unreliable.

### 1.2 Collection temperature and settling: the Japanese standard

The original Japanese standard is published online. The app's `refine.qualityLead` says "we could not read the original"; that line can now be updated.

**Standard of the Wood and Bamboo Vinegar Certification Council (木竹酢液認証協議会)** (EXT). Published by the Japan Wood Vinegar Association (日本木酢液協会) at https://www.nihonmokusaku.jp/kanren-houki/seihou-kikaku/ (no issue date on the page).
- It covers 木酢液 (wood vinegar) and 竹酢液 (bamboo vinegar) under the same limits.
- Allowed raw materials: hardwood, softwood, **bamboo and bamboo grass**, sawdust and bark.
- Excluded raw materials: building and furniture waste, pesticide-treated or disinfected wood, and preservative-treated wood (railway sleepers, posts, poles).
- Collect smoke when the **flue-outlet temperature is 80 °C or higher and below 150 °C**.
- **Settle the crude liquid 90 days or more.** Remove the light oil on top and the settled tar below, and keep the middle layer.
- Use acid-resistant equipment: SUS304 stainless steel or better, glass, enamel or wood. Store in light-proof containers.
- Limits for the ordinary product: pH 1.5–3.7; specific gravity 1.005 or higher (distilled product 1.001 or higher); acidity 2–12%; yellow to reddish-brown; clear with no floating matter.
- The Ministry of the Environment paper above quotes the same production definition (80–150 °C, 90 days or more, middle layer). It was proposed as the definition for designating wood and bamboo vinegar as a 特定防除資材 (specified pest-control material).

**Designation status** (UNVERIFIED for 2026). In the documents I read, wood and bamboo vinegar were still under review and not designated as 特定防除資材. I did not find a later designation.

**Older version of the limits** (EXT, secondary). Laemsak 2007 [app #5], Table 4, quotes the Japanese Wood Vinegar Association with acidity 1–18% (other limits the same). This explains the "two versions" the app mentions: 2–12% is the Certification Council figure and 1–18% is the older Association figure.

**Taiwan** (EXT, via Lin 2018). Taiwan's certified standard is collection at 80–150 °C from an earthen-kiln chimney, or below 350 °C from a furnace kiln.

**Seller practice, for context only** (VENDOR). The Japan Bamboo Charcoal and Bamboo Vinegar Association (日本竹炭竹酢液協会), via a member producer, lists:
- collection at 75–120 °C flue temperature;
- six months' settling before taking the middle layer;
- moso bamboo burned in a "Miura-type" earth kiln.

### 1.3 Yield per kiln

- **Thai-Iwate kiln, bamboo** [app #5, via app text]: 90 kg gave 22.3 kg charcoal and 2.24 L vinegar, about 2.5% (STUDY). This is already in the app.
- **Malaysian bamboo charcoal yields** (STUDY). Source: Jarawi N, Jusoh I (2023), BioResources 18(3):4413–4429, doi:10.15376/biores.18.3.4413-4429. Modified Iwasaki steel-drum kiln at 750 °C, Sarawak species. Mean dry charcoal yield:
  - *Gigantochloa levis* (buluh beting): 55%
  - *G. hasskarliana* (buluh busi): 54%
  - *Schizostachyum brachycladum* (buluh lemang): 50%
  - *Dendrocalamus asper* (buluh betong): 19%
  - *Bambusa vulgaris* (buluh minyak): 9%
  - Vinegar was **not collected**. The charcoal ash content was 3.9% (*D. asper*) to 17.1% (*G. levis*).
- **Philippines** (EXT, secondary; original Bisana 2010 not seen): a "special type of kiln" gave 313 mL/kg (kawayan tinik) and 238 mL/kg (botong) of liquid. This is far above the 2.5% from the farm kiln. Use it only as a laboratory ceiling, if at all. Source: Philippine Bamboo Industry Roadmap (DTI), ch. 7.
- **Japan** (EXT, secondary, same roadmap): Japan produces about 160,000 L of bamboo vinegar a year. UNVERIFIED.

### 1.4 Bamboo species used in studies

**Japan, China, Taiwan**
- Moso (*Phyllostachys edulis* = *P. pubescens* = *P. heterocycla*), all 15 bamboo samples in the Ministry of the Environment survey (EXT); Mu 2003/2004; Lin 2018.
- Madake (*P. bambusoides*): Mu 2003.

**Malaysia**
- *Gigantochloa scortechinii* (culms from Kedah): antimicrobial test of bamboo vinegar (STUDY). Source: Sulaiman O, Gritsch CS, Hashim R, Murphy RJ (2005), J. Bamboo Rattan 4(1):71–80, doi:10.1163/1569159053444635.
- *G. albociliata* (buluh madu):
  - insecticide test of bamboo vinegar (STUDY; full text not read). Source: Alias NZ et al. (2020), Springer proceedings, pp. 79–86, doi:10.1007/978-981-15-3434-8_7;
  - charcoal made at 500 and 800 °C (STUDY). Source: Isa SSM et al. (2017), AIP Conf. Proc. 1885:020258, doi:10.1063/1.5002452.
- *D. asper*, *B. vulgaris*, *G. hasskarliana*, *G. levis*, *S. brachycladum*: charcoal (Jarawi & Jusoh 2023).

**Thailand**
- *D. asper*: Sumanatrakul 2015.
- Mixed bamboo: Laemsak 2007 [app #5].

**Indonesia (relevant to ash)**
- *G. atroviolacea*, *G. apus*, *G. levis*: see section 4.

**Philippines**
- Bamboo of unspecified species from Department of Agriculture Region 8: Torres 2025.

---

## 2. Agricultural studies on bamboo vinegar specifically, with doses

Dilution conversion (CHEM): 1:N means 1 mL vinegar in N mL of finished mix, so 1000/N mL per litre. For example, 1:500 = 2 mL/L, 1:800 = 1.25 mL/L and 1:10,000 = 0.1 mL/L.

| Study | Crop / use | Dose | Result |
|---|---|---|---|
| Mu et al. 2003, J. Wood Sci. 49:262, doi:10.1007/s10086-002-0472-z [app #17] (STUDY, lab) | Seeds of lettuce, watercress, honewort, chrysanthemum | Diluted 10² to 10⁷ times | **1:100 (10 mL/L) of the original vinegar strongly inhibited germination.** Weaker dilutions promoted germination and root growth; for original vinegar the best was about 1:10,000 (0.1 mL/L). |
| Mu et al. 2004, doi:10.1007/s10086-003-0586-y (STUDY, lab) | Watercress, chrysanthemum seeds | 1:1,000 to 1:100,000 | Fractions collected at **250–400 °C inhibited germination at 1:1,000** (1 mL/L). Fractions up to 250 °C promoted root growth. Chrysanthemum root growth was 211% of control (200–250 °C fraction, 1:1,000). |
| Mu et al. 2006, Forestry Studies in China 8(3):43–47, doi:10.1007/s11632-006-0023-6 (STUDY; abstract only, full text not read) | Field vegetables (lettuce, cole and others) | **1:500–1:800 (1.25–2 mL/L)** | "Good effect on growth"; harvest +18.8% to 20.2% over control. Crop-by-crop data, application method and frequency not seen. |
| Torres MRG et al. 2025, Int. J. Sustain. Agric. Res. 12(3):172–180, doi:10.18488/ijsar.v12i3.4454 (STUDY, field, Leyte, Philippines, 2021) | Hybrid corn | Soil drench of 10, 20 or 30 mL per litre (about 1:100, 1:50, 1:33), **200 mL per hill**, 10 days after emergence then weekly until silking | Cob diameter 46.5 mm (10 mL/L) against 38.6 mm in the untreated control. Earlier silking. **No effect on ear length, 1000-kernel weight, leaf number or biomass.** No grain yield per area reported. Complete NPK fertilizer was at least as good. The methods also mention "a 1:800 dilution", which is ambiguous; quote mL per litre. |
| Dinay-og J et al. 2026, J. Interdiscip. Perspect. 4(9):46–52, doi:10.69569/jip.2026.098 (STUDY, lab; small, newer journal) | Eggplant seed priming | 0.5, 1, 1.5, 2% (5–20 mL/L) | Germination 94–99% (control 94%). Time to germination fell from 198.7 h to 102.4 h. Best seedling weights at 2%. |
| Hasibuan B 2026, Crop Life 2(1):6–12, doi:10.58920/crop0201550 (STUDY, pot; newer journal) | Red amaranth microgreens in cocopeat, with or without bamboo biochar | 0, 50, 100, 200, 400, 800 ppm (about 0.05–0.8 mL/L, if ppm is by volume) | Taller plants at 200–800 ppm; most fresh weight at 800 ppm. Biochar helped separately; no interaction between the two. |
| Liu C et al. 2023, Agriculture 13(7):1331, doi:10.3390/agriculture13071331 (STUDY, pilot compost) | Composting duck manure plus tomato residue | 450 g per 54 kg feedstock, about **0.83%, i.e. about 8 L per tonne** (CHEM: from the paper's table; density about 1). Mixed in; no dilution reported. Vinegar pH 2.4. | Peak NH₃ −25%, peak N₂O −35%. Lower total N loss early in composting. |
| Guo H et al. 2020, J. Hazard. Mater. 390:121292, doi:10.1016/j.jhazmat.2019.121292 (STUDY, compost) | Manure composting with bamboo charcoal and/or bamboo vinegar | **Dose not verified** (full text not read) | NH₃: −17.9% with vinegar alone, −29.8% with charcoal plus vinegar. N₂O: −56% and −74.5%. |
| Sulaiman O et al. 2005, doi:10.1163/1569159053444635 (STUDY, lab; Malaysian *G. scortechinii*) | 7 fungi, 3 bacteria on treated discs | 10%, 50%, undiluted | Inhibition depended on dose and was strongest undiluted. **No evidence of activity below about 1% organics**, so field-strength sprays were not shown to work. |
| Alias NZ et al. 2020, doi:10.1007/978-981-15-3434-8_7 (UNVERIFIED; full text not read) | Insects (*G. albociliata* vinegar) | Not seen | A secondary report says test insects were "eliminated". No dose or species seen. |
| Wang Y et al. 2026, Organic Agriculture 16:40, doi:10.1007/s13165-026-00569-1 (STUDY; full text not read) | Pre-emergence weed control | Not seen | The title reports herbicidal activity **and crop phytotoxicity**. This confirms that strong bamboo vinegar harms plants. |

**Not bamboo vinegar.** Bamboo *tar* emulsifiable concentrate at 1,000–2,000 mg/L controlled cucumber Fusarium wilt and powdery mildew, and rice false smut and sheath blight, in 2-year field trials (STUDY). Source: Maliang et al. 2021, doi:10.1094/PDIS-06-20-1157-RE. This is a formulated tar product. Farmers should not reproduce it from kiln tar, and it is not evidence for vinegar.

**Overall picture**
- There is **no bamboo-vinegar field trial on rice, oil palm, durian or other Malaysian crops**.
- The direct crop evidence is one Chinese vegetable trial (1:500–1:800, abstract only) and one Philippine corn trial (mixed results).
- The rest is lab, pot and compost work.

---

## 3. Bamboo charcoal and bamboo biochar in agriculture

### 3.1 Properties

- **pH rises with kiln temperature, then levels off** (STUDY). Source: Thao DT, Viet DD, Ishihara MI, Tsubota T (2026), Adv. Bamboo Sci. 15:100242, doi:10.1016/j.bamboo.2026.100242.
  - Moso charcoal made at 200–900 °C.
  - Slurry pH reached about 9.5 at 400 °C and stayed there up to 900 °C.
  - Surface area peaked at 537 m²/g at 800 °C.
  - Potassium released into water rose with temperature.
- **Potassium and water holding** (STUDY). Source: Hien TTT, Tsubota T, Taniguchi T, Shinogi Y (2020), Biochar 3(1):51–61, doi:10.1007/s42773-020-00071-1.
  - Bamboo biochar made at 600 °C had the most potassium: **4.87% K** (1 h) and 4.13% K (2 h).
  - It held 3.73–4.21 g water per g of biochar.
  - It released K slowly.
- **Tea-garden bamboo biochar** (made at 800 °C) (STUDY). Source: Zhang S et al. (2024), PeerJ 12:e18642, doi:10.7717/peerj.18642.
  - pH 9.87.
  - Surface area 258 m²/g.
  - Total K only 5.13 g/kg (0.51%), much lower than Hien's figure. K content varies greatly between batches.
- **Thai bamboo biochar** (200 L drum kiln) (STUDY). Source: Hemwong S (2014), J. Sci. Technol. Ubon Ratchathani Univ. 16(1), https://li01.tci-thaijo.org/index.php/sci_ubu/article/download/87198/68959/212610 (no DOI found).
  - pH 9.90, CEC 9.25 cmol/kg, total C 545 g/kg.
  - By comparison, rice husk biochar was pH 6.78 and CEC 23.4.
- **Moso charcoal surface area (Taiwan)** (STUDY): 139 m²/g; Pb 2.9 ppm, Cd and Hg about 0.5 ppm. Source: Lin 2018.
- **Ash content of Malaysian bamboo charcoal** (STUDY): 3.9–17.1% depending on species. Source: Jarawi & Jusoh 2023.
- **Silicon** (UNVERIFIED for bamboo biochar).
  - Bamboo is silica-rich, and bamboo ash is high in SiO₂ (see section 4).
  - I found no study measuring plant-available Si from bamboo biochar in a crop. Do not claim a silicon benefit.

### 3.2 Application rates and effects (with per-acre conversions)

| Study | Setting | Rate (original → per acre, CHEM) | Effect |
|---|---|---|---|
| Nazri AAZ et al. 2024, Malaysian J. Soil Sci. 28:478–487 (UPM and DOA Malaysia; no DOI found; https://biochartoday.com/wp-content/uploads/2024/12/v28_40.pdf) (STUDY, **Malaysian commercial sweetcorn farm**) | Bamboo biochar (from a commercial Malaysian producer) vs rice husk biochar, pelleted vs loose, all with normal NPK. Soil pH about 7.4. | **6 t/ha → 2.43 t/acre**, broadcast and hoed in 14 days before planting | **No significant change in yield**: 3,935–5,707 kg/ha (1,592–2,309 kg/acre). The unamended control was numerically highest. Soil C rose (about 2.4% vs 1.48%). Bamboo biochar raised available P and exchangeable K over control. No pH change, because the soil was already neutral. The authors suggest rates up to 30 t/ha (12 t/acre) may be needed, but that is costly. |
| Zhang S et al. 2023, Open Life Sci. 18:20220681, doi:10.1515/biol-2022-0681 (STUDY, field, tea, Zhejiang; soil pH 4.52) | Bamboo charcoal plus organic fertilizer (7.5 t/ha = 3.04 t/acre), applied yearly for 3 years | **1.125, 2.25, 3.375 t/ha → 0.46, 0.91, 1.37 t/acre per year** | Raised soil pH, available N, P and K, organic C and urease activity. No tea yield reported. |
| Zhang S et al. 2024, PeerJ 12:e18642, doi:10.7717/peerj.18642 (STUDY, field, tea, Zhejiang; same group) | Bamboo biochar plus organic fertilizer (7.5 t/ha), yearly for 3 years | **1.5, 2.25, 3.0 t/ha → 0.61, 0.91, 1.21 t/acre per year** | Soil pH +15.3%; available K +94%; available P +48%. No yield reported. |
| Wang J et al. 2024, Entomologia Generalis, doi:10.1127/entomologia/2024/2340 (STUDY, lab and field, tomato) | Bamboo charcoal in soil | **5 L per m² → about 20,000 L (20 m³) per acre** (CHEM; volume. Mass not reported. At an assumed 0.3 kg/L that would be about 6 t/acre, so treat the mass as uncertain.) | Taller plants and thicker stems. Fewer whiteflies (*Bemisia tabaci*), with less egg-laying and survival. No marketable yield reported. |
| Hemwong 2014 (STUDY, greenhouse pot, Thai rice Chainat 1) | Bamboo biochar 1% w/w (60 g per pot) | Pot rate. A rough field equivalent is about 20 t/ha, or 8 t/acre, in the top 15 cm (CHEM; assumes bulk density 1.3). | **Grain yield no different from control.** Soil exchangeable K, CEC and total N were higher. Fertilizer: 15-15-15 at 25 kg/rai (63 kg/acre). |
| Hardy GB, Sumer LB 2026, Int. J. Biosci. 29(1):88–96, doi:10.12692/ijb/29.1.88-96 (STUDY, pot; low-tier journal) | Lettuce under salt stress | 20 g bamboo biochar per plant | Higher soil K and Fe. The authors say it eased salt stress. |

**Bamboo charcoal or biochar combined with vinegar**
- **Bamboo charcoal plus bamboo vinegar in compost** gave larger cuts in NH₃ and N₂O than either alone (STUDY; doses not verified). Source: Guo 2020.
- A companion paper found the combination gave the most organic-matter breakdown, while the vinegar alone gave the biggest methane cut (STUDY). Source: Guo H et al. (2021), Environ. Pollut., title "Microbial mechanisms related to the effects of bamboo charcoal and bamboo vinegar on the degradation of organic matter and methane emissions during composting". The DOI was not confirmed in Crossref; I saw only the abstract.
- **Bamboo biochar plus bamboo vinegar on microgreens**: each helped, but they did not add up to more than the sum (no interaction) (STUDY). Source: Hasibuan 2026.
- **Non-bamboo combinations already in the app**:
  - rice, charcoal plus vinegar [app #18];
  - salty soil, biochar-manure compost plus wood vinegar [app #21, #22];
  - manure compost, biochar plus wood vinegar [app #26].
- **Bamboo vinegar used to modify biochar** for cadmium and phosphorus in saline-alkaline soil (STUDY; lab/engineered material, not a farm practice). Source: Yang C et al. 2026, Bioresour. Technol., doi:10.1016/j.biortech.2026.135032.
- **Not recommended for citing**: a 2026 European wheat paper reports +5.6% yield from biochar plus wood vinegar (STUDY). Source: Sebestyén TT, Adv. Agric., doi:10.1155/aia/7062841.
  - It has a single author.
  - It reports soil organic carbon "nearly doubling" (4.13% to 9.62%) within 2–3 years, which is implausible.
  - Treat it as low confidence.

---

## 4. Bamboo ASH compared with bamboo charcoal/biochar

### 4.1 The distinction (for the app)

**Charcoal or biochar** (arang buluh, 竹炭) is made **with little air**.
- It keeps most of its carbon (fixed carbon 75–84% in bamboo charcoal [app #5]).
- It is mildly alkaline (pH about 9–10).
- It is porous, so it holds water and nutrients.
- Its potassium is released slowly (STUDY: Hien 2020, Thao 2026, Hemwong 2014).

**Ash** (abu buluh, 竹灰) is what is left after bamboo burns **completely in air**.
- Almost no carbon is left; it is the mineral residue only.
- Only about 1–6% of dry bamboo becomes ash (Samadhi 2018 citing literature; 3.3% measured).
- Mature *Bambusa vulgaris* culms in Ghana had 0.93–2.11% ash (STUDY). Source: Bih FK et al. (2023), J. Bamboo Rattan, doi:10.55899/09734449.22/21.2b/331. Crossref not re-checked; DOI from OpenAlex.
- Ash is **strongly alkaline and caustic**, and its potassium is mostly in soluble salts.
- It behaves like a quick lime-and-potash fertiliser, not like a soil conditioner.

### 4.2 Composition of bamboo ash

- **Korean bamboo leaves and branches (3 species)** (STUDY). Source: Sim JY, Choi YH, Kim B, Park SY (2025), BioResources 20(3):7010–7026, doi:10.15376/biores.20.3.7010-7026. Abstract only; DOI from Crossref search.
  - "All ashes were strongly alkaline (pH 10 to 11)."
  - Rich in K, Ca, Mg and P, with "inherent liming properties".
- **Bamboo culm ash** (STUDY). Source: Su M et al. (2024), ACS Omega 9(20):21974–21982, doi:10.1021/acsomega.3c10146.
  - **K₂O was 63% of the ash at 550 °C**, falling to 36% at 1,000 °C because potassium evaporates.
  - Other main oxides: SiO₂, P₂O₅, MgO, CaO.
  - Below 700 °C the minerals are chlorides, carbonates and sulphates, i.e. soluble salts.
- **Ash fusion study** (UNVERIFIED; figures from a search snippet, full text not read). Source: Liu Z et al. (2018), Energy 161:517–522, doi:10.1016/j.energy.2018.07.131. Bamboo ash K₂O 34.2%, SiO₂ 24.3%, SO₃ 14.1%.
- **Indonesian *G. atroviolacea* (black bamboo)** (STUDY). Source: Samadhi TW, Narcia F, Amril H (2018), MATEC Web Conf. 156:03027, doi:10.1051/matecconf/201815603027.
  - Ash yield 3.3% of dry bamboo; 12.9% K₂O (acid-extractable).
  - The authors say this is lower than literature values.
  - Hot-water extraction gave a weak potash solution of 0.30–0.70% K₂O.
- ***G. apus*, *G. levis*, *G. atroviolacea*** (STUDY). Source: Purbasari A, Samadhi TW, Bindar Y (2016), Int. J. Renew. Energy Dev. 5(2):95–100, doi:10.14710/ijred.5.2.95-100. The ash is high in silicon and high in alkali.
- **What this means in practice** (CHEM):
  - 100 kg of dry bamboo burnt to ash gives about 1–6 kg ash.
  - At 13–63% K₂O, that ash holds about 0.1–4 kg K₂O. The usual range is about 0.5–2 kg.
  - The content varies a great deal with species, culm age and burn temperature. A farmer cannot know the K content without a lab test.

### 4.3 Use as a potassium and liming source; rates

**I found no published crop trial of bamboo ash.** Rates must come from wood-ash and biomass-ash guidance.

- **Wood ash properties and rate rule** (EXT). Source: Gaskin JW, Risse LM, *Best Management Practices for Wood Ash as Agricultural Soil Amendment*, UGA Extension Bulletin 1142 (2002, reviewed 2016), https://fieldreport.caes.uga.edu/publications/B1142/.
  - pH 9–13.5 (mean 10.4).
  - Liming value (CCE) 22–92% (mean 43%).
  - K 0.1–13% (mean 2.6%).
  - **Rate is set from a soil test:** ash (t/acre) = lime need (t/acre) ÷ (CCE/100). Example: 2 t lime per acre at 50% CCE needs 4 t ash per acre.
  - Do not apply just before planting or during emergence.
  - Keep ash 50 ft from ditches, wells and water.
  - Cover skin and wear a mask.
  - Fresh ash may hide live coals.
- **Garden-scale rates** (EXT). Source: Saunders O, *Guide to Using Wood Ash as an Agricultural Soil Amendment*, UNH Cooperative Extension, https://extension.unh.edu/resource/guide-using-wood-ash-agricultural-soil-amendment.
  - CCE 25–59%; K about 5%.
  - Garden: no more than about **20 lb per 1,000 sq ft**. CHEM: that is about 870 lb, or 395 kg, per acre, or about 1 kg per 10 m².
  - Lawns: 10–15 lb per 1,000 sq ft per year.
  - **Caustic:** wear eye protection, gloves and a mask.
  - **Do not mix with ammonium sulphate, urea or ammonium nitrate**, because ammonia gas is released.
  - **Avoid germinating seeds**: the high salt content reduces germination.
  - Never use ash from rubbish, treated or painted wood.
- **Greenhouse wheat and poplar** (STUDY). Source: Etiegni L, Campbell AG, Mahler RL (1991), Commun. Soil Sci. Plant Anal. 22(3–4):243–256, doi:10.1080/00103629109368412.
  - No harm at 2% wood ash or less (40 t/ha = 16 t/acre), and growth was better at 2%.
  - This is a pot upper bound, not a field recommendation.
- **Snap bean field trial** (STUDY). Source: Lerner BR, Utzinger JD (1986), HortScience 21(1):76–78, doi:10.21273/HORTSCI.21.1.76.
  - Wood ash raised soil pH.
  - At 2,400–9,700 kg/ha (about 970–3,930 kg/acre) it had **no effect on yield**.
- **Mixed-biomass ash, 3-year field trial** (STUDY). Source: Szostek M et al. (2024), Appl. Sci. 14(21):9812, doi:10.3390/app14219812. DOI from the publisher page, not re-checked in Crossref.
  - Ash pH 12.8; EC 8.8 mS/cm (very salty); K about 16.6%.
  - 0.5–2.5 t/ha (0.2–1.0 t/acre) raised soil pH.
  - The authors warn about salinity and K leaching and advise monitoring EC.

### 4.4 Cautions specific to bamboo ash (for the app)

- **Caustic.** pH 10–11 (bamboo: Sim 2025) and up to 13.5 (wood ash: UGA) (STUDY/EXT). Wear gloves and eye protection; do not handle wet ash with bare hands.
- **Salty and burns roots and seeds.** Soluble K chlorides and carbonates (Su 2024) and high EC (Szostek 2024) (STUDY). Spread thinly and mix into soil well before planting. Never place it in the planting hole or touching seeds or seedlings (UNH, UGA; EXT).
- **Raises pH fast; over-liming is easy** (EXT). Rate only from a soil test. Do not use around acid-loving crops (EXT; Purdue and others, secondary). **Malaysian context** (CHEM): pineapple on peat and tea are examples of acid-loving crops.
- **Do not mix with wood or bamboo vinegar** (CHEM, matching the existing app rule [app #2]).
  - The alkali neutralises the acid: K₂CO₃ + 2 CH₃COOH → 2 CH₃COOK + H₂O + CO₂.
  - The mix fizzes and turns into potassium and calcium acetate, so the vinegar's acidity and the ash's liming value are both used up.
  - It is not a recognised fertiliser, and no study tested it.
- **Do not mix with ammonium or urea fertilisers**: ammonia is lost (EXT: UNH).
- **Heavy metals.** Ash concentrates whatever metals the plant took up (EXT: UGA, UNH).
  - Mature Ghanaian *B. vulgaris* culms had Cd 0.81–3.66 ppm (STUDY: Bih 2023). This is unusually high for plant tissue, and burning concentrates it roughly 50–100-fold in the ash (CHEM).
  - Only burn clean bamboo from uncontaminated land.
  - Never add ash from rubbish, plastic, painted or treated material.
- **Do not breathe the dust; do not spread it in wind or before heavy rain** (EXT: UGA).

---

## 5. Malaysia and Southeast Asia context

**Malaysia**
- **FRIM** (EXT and STUDY).
  - FRIM works on charcoal and wood/bamboo vinegar mainly for **non-farm** uses: an antiseptic liquid soap from bamboo vinegar, wood preservation, and antioxidants.
  - Source: Mahanim Sarif @ Mohd Ali et al. (2024), "The Potential of Charcoal and Wood Vinegar as Sustainable Natural Medicine", Proc. Sci. Math. (UTM) 27:29–34, https://science.utm.my/procscimath/wp-content/uploads/sites/605/2024/10/ICBME-05-Mahanim-Sarif-29-34-FINAL.pdf.
  - Also FRIM Timber Technology Bulletin TTB119, "Wood vinegar as sustainable and natural wood preservative" (not read in full).
  - **I found no FRIM or MARDI field programme on bamboo vinegar or bamboo biochar for crops.**
- **MARDI.** Biochar work found in passing concerns rice husk, empty fruit bunch and palm kernel shell biochar, not bamboo (UNVERIFIED; search snippets only).
- **UPM / Department of Agriculture Malaysia.** The sweetcorn trial above (Nazri et al. 2024) used bamboo biochar from a commercial Malaysian producer at 6 t/ha (2.43 t/acre). It found **no yield gain**, but soil C, K and P rose. This is the only Malaysian field result on bamboo biochar I found.
- **UNIMAS (Sarawak).** Bamboo charcoal quality for five local species (Jarawi & Jusoh 2023). The study was about charcoal fuel, not agriculture.
- **USM, UiTM, UniMAP.** *G. scortechinii* vinegar antimicrobial (Sulaiman 2005); *G. albociliata* vinegar insecticide (Alias 2020); *G. albociliata* charcoal (Isa 2017).
- **Supply** (STUDY, secondary statement in Nazri 2024): Malaysia's bamboo resource is about 6.7 × 10⁵ ha (about 1.66 million acres), producing about 2 million t a year. A steady supply for large-scale biochar is a stated challenge.

**Thailand**
- Thai-Iwate kiln bamboo vinegar and charcoal at the Royal Agricultural Station Angkhang [app #5].
- *D. asper* vinegar used as a rubber-latex coagulant and antifungal (Sumanatrakul 2015).
- Bamboo vs rice husk biochar on rice, pot trial: no yield gain (Hemwong 2014).
- Thai wood vinegar crop trials already in the app use mixed or unspecified wood [app #19, #20].

**Philippines**
- The Department of Agriculture Region 8 promotes bamboo wood vinegar and runs a production site at Abuyog, Leyte (per Torres 2025).
- The DTI bamboo roadmap promotes community bamboo-charcoal and vinegar enterprises (EXT).

**Indonesia**
- Bamboo ash as a potash source, lab scale (Samadhi 2018; Purbasari 2016).

---

## What we can responsibly say in the app

Each point gives a dose a farmer can measure and its sources. Sources not yet in `sources.json` would need adding.

1. **Bamboo vinegar is wood vinegar made from bamboo.**
   - Measured pH, gravity, acidity and formaldehyde fall in the same range as wood vinegar: pH about 2–3; acidity 3.6–8.8%; formaldehyde mean about 260 ppm against 275 ppm for wood vinegar.
   - Japan's standard covers both under one set of limits.
   - Sources: [app #5], Mu 2004, Ministry of the Environment document, nihonmokusaku.jp.
2. **Japanese standard (wood and bamboo):**
   - collect at a chimney-mouth temperature of 80 to below 150 °C;
   - settle 90 days or more and keep the clear middle layer;
   - pH 1.5–3.7; specific gravity 1.005 or higher; acidity 2–12%; clear with no floating matter;
   - use only untreated bamboo or wood.
   - Sources: Certification Council standard via nihonmokusaku.jp; Ministry of the Environment. This lets the app replace "we could not read the original".
3. **Malaysian bamboos used in published work:** *Gigantochloa scortechinii*, *G. albociliata* (buluh madu), *G. levis* (buluh beting), *G. hasskarliana* (buluh busi), *Dendrocalamus asper* (buluh betong), *Bambusa vulgaris* (buluh minyak), *Schizostachyum brachycladum* (buluh lemang). Sources: Jarawi 2023, Sulaiman 2005, Alias 2020.
4. **Vegetable spray or drench: 1:500 to 1:800 (1.25–2 mL per litre).**
   - One Chinese field trial reported 19–20% more harvest.
   - Label it as a single study, seen as an abstract only.
   - Source: Mu 2006.
5. **Seeds are sensitive.**
   - Bamboo vinegar at 1:100 (10 mL/L) stopped germination.
   - Very weak mixes, around 1:10,000 (0.1 mL/L), helped germination in the lab.
   - Eggplant seeds soaked at 0.5–2% (5–20 mL/L) sprouted faster.
   - Sources: [app #17], Mu 2004, Dinay-og 2026.
6. **Corn drench (Philippine field trial): 10 mL per litre, 200 mL per hill, weekly from 10 days after emergence until silking.**
   - Cobs were thicker and silking was earlier.
   - Kernel weight and ear length did not change, and NPK fertilizer did as well or better.
   - Source: Torres 2025.
7. **Compost: about 8 L bamboo vinegar per tonne of manure-plus-crop-residue mix (0.8%), mixed in.**
   - Peak ammonia loss fell 25% and nitrous oxide 35%.
   - Bamboo charcoal plus bamboo vinegar together cut these gases further in another study.
   - Sources: Liu 2023, Guo 2020.
8. **Bamboo charcoal/biochar:**
   - pH about 9.5–9.9; holds water; supplies slow-release potassium (0.5–4.9% K, varying by batch).
   - Field rates studied: 0.5–1.4 t/acre per year in acid tea soils, where it raised pH and available K and P; 2.4 t/acre on a Malaysian sweetcorn farm, where soil carbon, K and P rose but **yield did not**.
   - Sources: Thao 2026, Hien 2020, Zhang 2023, Zhang 2024, Nazri 2024.
9. **Ash is not charcoal.**
   - Bamboo ash is the mineral residue after a full burn: pH 10–11, rich in potassium (13–63% K₂O depending on burn) and silica.
   - Treat it like wood ash. Use only on acid soil, at a rate set by soil test; as a garden ceiling, about 1 kg per 10 m² (20 lb per 1,000 sq ft, about 395 kg per acre).
   - Mix it into the soil well before planting, and wear gloves and a mask.
   - Sources: Sim 2025, Su 2024, Samadhi 2018, UNH, UGA.
10. **Never mix ash with wood or bamboo vinegar, or with urea or ammonium fertilizers.**
    - The acid and alkali cancel out.
    - Ammonia is lost from urea or ammonium fertilizers.
    - Sources: [app #2], UNH; CHEM.

## Do not claim

- That bamboo vinegar is safer, purer, stronger or "better" than wood vinegar. Measured composition, formaldehyde and Ames results overlap.
- Any PAH or tar figure specific to bamboo vinegar. None was measured in the sources found.
- That bamboo vinegar contains "over 30% acetic acid" (the Philippine roadmap figure). Measured acidity is 3.6–8.8%.
- That bamboo vinegar controls plant diseases or insects in the field at spray strength.
  - The antimicrobial effect was shown only at 10% to undiluted on lab discs (Sulaiman 2005).
  - The insecticide paper's dose was not seen.
  - The field disease control (Maliang 2021) was for bamboo **tar** concentrate, not vinegar.
- Any bamboo-vinegar benefit for rice, oil palm, rubber, durian or other Malaysian crops. No such trial was found.
- Grain-yield increases in corn from bamboo vinegar. Torres 2025 found no change in kernel weight and reported no area yield.
- That bamboo biochar raises yield in Malaysia. The only Malaysian field trial (6 t/ha = 2.43 t/acre, sweetcorn) found no yield gain, and the Thai rice pot trial found none either.
- That bamboo biochar or ash supplies useful plant silicon. This is plausible but was not measured in a crop study.
- Any fixed potassium content for home-made bamboo ash. It ranged from 13% to 63% K₂O across studies. Also do not claim any bamboo-ash crop trial: none was found.
- That ash and vinegar can be mixed into a "potash vinegar" fertiliser.
- That Japan has designated bamboo or wood vinegar as an approved 特定防除資材. It was under review in the documents read; current status is unverified.
- Taiwan "edible charcoal" standards, or FRIM's soap and medicine work, as evidence for farm use.
- The Philippine 313 mL/kg vinegar yield as a farm-kiln figure. A farm kiln gave about 2.5% [app #5].

## Existing app sources that already cover points here

- **[app #5] Laemsak & Chotikhun 2007**: bamboo vs wood vinegar properties (pH 2.97 vs 2.91–3.12); bamboo charcoal ash 4.2–5.8%; the older Japanese Association limits (acidity 1–18%). The bamboo kiln yield is already in the app text.
- **[app #17] Mu, Uehara, Furuno 2003**: bamboo vinegar germination dose response (1:100 inhibits, weak dilutions promote). Already used in `uses.items[2]` and the quiz.
- **[app #18] Tsuzuki 1989**: charcoal plus pyroligneous acid on rice (Japan). It is not stated as bamboo.
- **[app #1] Theapparat 2018, [app #2] Ouattara 2023**: general bamboo as feedstock. #2 also supports "don't mix with lime or wood ash".
- **[app #9, #10] Fagernäs 2012**: tar and PAH chemistry for wood. The same caution applies to bamboo, but they contain no bamboo data.
- **[app #21, #22, #26] Lashari 2013/2015; Wang 2022**: biochar plus wood vinegar (not bamboo).
- **Not covered by any existing source:** the Japanese standard text; bamboo biochar rates and properties; bamboo ash; Malaysian bamboo species and trials; bamboo-vinegar vegetable, corn and compost doses.

## Candidate new sources (all Crossref-checked unless marked)

1. Mu J, Uehara T, Furuno T (2004). J. Wood Sci. 50:470–476. doi:10.1007/s10086-003-0586-y
2. Mu J, Yu Z, Wu W, Wu Q (2006). Forestry Studies in China 8(3):43–47. doi:10.1007/s11632-006-0023-6
3. Lin HC (2018). Preliminary Safety Evaluation of Bamboo Pyrolysis Products: Charcoal and Vinegar. IntechOpen. doi:10.5772/intechopen.68542
4. Onoda A, Asanoma M, Nukaya H (2016). Biosci. Biotechnol. Biochem. 80(5):833–839. doi:10.1080/09168451.2015.1136880
5. Sumanatrakul P, Kongsune P, Chotitham L, Sukto U (2015). Energy Procedia 79:691–696. doi:10.1016/j.egypro.2015.11.558
6. Sulaiman O, Gritsch CS, Hashim R, Murphy RJ (2005). J. Bamboo Rattan 4(1):71–80. doi:10.1163/1569159053444635
7. Torres MRG, Macasait DR Jr, Arribado AO, Pedrosa SL (2025). Int. J. Sustain. Agric. Res. 12(3):172–180. doi:10.18488/ijsar.v12i3.4454
8. Dinay-og J et al. (2026). J. Interdiscip. Perspect. 4(9):46–52. doi:10.69569/jip.2026.098
9. Hasibuan B (2026). Crop Life 2(1):6–12. doi:10.58920/crop0201550
10. Liu C, Lin Y, Ye J, Price GW, Wang Y (2023). Agriculture 13(7):1331. doi:10.3390/agriculture13071331
11. Guo H et al. (2020). J. Hazard. Mater. 390:121292. doi:10.1016/j.jhazmat.2019.121292
12. Jarawi N, Jusoh I (2023). BioResources 18(3):4413–4429. doi:10.15376/biores.18.3.4413-4429
13. Hien TTT, Tsubota T, Taniguchi T, Shinogi Y (2020). Biochar 3(1):51–61. doi:10.1007/s42773-020-00071-1
14. Thao DT, Viet DD, Ishihara MI, Tsubota T (2026). Adv. Bamboo Sci. 15:100242. doi:10.1016/j.bamboo.2026.100242
15. Zhang S et al. (2023). Open Life Sci. 18:20220681. doi:10.1515/biol-2022-0681
16. Zhang S et al. (2024). PeerJ 12:e18642. doi:10.7717/peerj.18642
17. Wang J et al. (2024). Entomologia Generalis. doi:10.1127/entomologia/2024/2340
18. Nazri AAZ et al. (2024). Malaysian J. Soil Sci. 28:478–487. No DOI found.
19. Hemwong S (2014). J. Sci. Technol. Ubon Ratchathani Univ. 16(1). No DOI found. Thai-language with English abstract.
20. Su M et al. (2024). ACS Omega 9(20):21974–21982. doi:10.1021/acsomega.3c10146
21. Samadhi TW, Narcia F, Amril H (2018). MATEC Web Conf. 156:03027. doi:10.1051/matecconf/201815603027
22. Purbasari A, Samadhi TW, Bindar Y (2016). Int. J. Renew. Energy Dev. 5(2):95–100. doi:10.14710/ijred.5.2.95-100
23. Sim JY, Choi YH, Kim B, Park SY (2025). BioResources 20(3):7010–7026. doi:10.15376/biores.20.3.7010-7026 (DOI from Crossref search; abstract only)
24. Etiegni L, Campbell AG, Mahler RL (1991). Commun. Soil Sci. Plant Anal. 22(3–4):243–256. doi:10.1080/00103629109368412
25. Lerner BR, Utzinger JD (1986). HortScience 21(1):76–78. doi:10.21273/HORTSCI.21.1.76
26. Maliang H et al. (2021). Plant Disease 105(2):331–338. doi:10.1094/PDIS-06-20-1157-RE (bamboo tar; for context only)
27. Gaskin JW, Risse LM. UGA Extension Bulletin 1142 (EXT). https://fieldreport.caes.uga.edu/publications/B1142/
28. Saunders O. UNH Cooperative Extension (EXT). https://extension.unh.edu/resource/guide-using-wood-ash-agricultural-soil-amendment
29. 木竹酢液認証協議会 standard, via 日本木酢液協会 (EXT). https://www.nihonmokusaku.jp/kanren-houki/seihou-kikaku/
30. 環境省 資料4-3 「木酢液の論点整理」 (EXT). https://www.env.go.jp/council/10dojo/y104-23/900431391.pdf
31. Alias NZ et al. (2020). doi:10.1007/978-981-15-3434-8_7 (full text not read)
32. Szostek M et al. (2024). Appl. Sci. 14(21):9812. doi:10.3390/app14219812 (DOI from the publisher page)
