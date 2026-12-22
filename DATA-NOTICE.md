# Urara data attribution

OpenJLPT source: https://github.com/evanclan/OpenJLPT/tree/0d1d3410bec90bd4098a7c72de820543cb4f707c

Imported word, reading, level, English gloss, POS and source ID from the five vocabulary CSVs. Adaptations: deduplicated normalized word/reading pairs, excluded local Korean pairs from optional English deck, associated exact-match POS and source levels with local cards; no examples imported. Derived OpenJLPT data in docs/openjlpt.js is CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/. The existing independently authored Korean deck remains separate. No claim that the Korean glosses or JLPT estimates are official or professionally validated.

# NOTICE — Data Sources & Attribution

OpenJLPT is a **derived work**. It is assembled from the open sources below, plus original
content written for the project (the grammar dataset and the corrections file). Because it
incorporates data licensed under **CC BY-SA 4.0** (a share-alike license), the entire
OpenJLPT dataset is released under **CC BY-SA 4.0** (see `LICENSE`).

If you use OpenJLPT, you must:

1. Give appropriate credit to OpenJLPT **and** the upstream sources listed here.
2. Provide a link to the CC BY-SA 4.0 license.
3. Distribute any derivative dataset under CC BY-SA 4.0 (ShareAlike).

A line like this is enough:

> Contains data from [OpenJLPT](https://github.com/evanclan/OpenJLPT) (CC BY-SA 4.0), which uses
> JMdict and KANJIDIC2 (EDRDG), Jonathan Waller's JLPT lists, and Tatoeba.

## Sources

| Source | Used for | License | Link |
|---|---|---|---|
| **Jonathan Waller's JLPT Resources** (tanos.co.uk) | The **N5–N1 level assignments** for vocabulary and kanji, plus the English glosses for vocabulary. A verbatim snapshot is in `sources/waller/`. | CC BY | https://www.tanos.co.uk/jlpt/ |
| **JMdict** — Electronic Dictionary Research and Development Group (EDRDG) | Vocabulary `jmdict_id` and `pos`, verification and repair of readings, spellings and truncated glosses | CC BY-SA 4.0 | https://www.edrdg.org/jmdict/j_jmdict.html |
| **KANJIDIC2** — EDRDG | Kanji readings, meanings, stroke counts, grade, frequency, radical and name readings | CC BY-SA 4.0 | https://www.edrdg.org/wiki/KANJIDIC_Project.html |
| **Tatoeba** | Vocabulary example sentences (Japanese + English), found via Tatoeba's Japanese word index (the Tanaka Corpus "B lines") | CC BY 2.0 FR | https://tatoeba.org |
| **KanjiVG** (website only) | Stroke-order diagrams shown on the website's kanji pages; not included in the dataset | CC BY-SA 3.0 | https://kanjivg.tagaini.net/ |
| **OpenJLPT contributors** | Grammar points (explanations and example sentences), `sources/corrections/` | CC BY-SA 4.0 | this repository |

The EDRDG files (JMdict, KANJIDIC2) are the property of the Electronic Dictionary Research and
Development Group, and are used in conformance with the Group's
[licence](https://www.edrdg.org/edrdg/licence.html).

Example sentences from [Tatoeba](https://tatoeba.org) are licensed
[CC BY 2.0 FR](https://creativecommons.org/licenses/by/2.0/fr/). Each carries its Tatoeba
sentence ID (`tatoeba_id`), which links to the sentence and its contributors at
`https://tatoeba.org/sentences/show/<id>`. Combining CC BY material into this CC BY-SA 4.0
dataset is permitted, and attribution to Tatoeba is given here.

## Important note on JLPT levels

The Japan Foundation / JLPT organisation does **not** publish official N5–N1 vocabulary, kanji
or grammar lists. Vocabulary and kanji levels come from **Jonathan Waller's community-standard
lists**, which are widely used and reliable, but they are *unofficial approximations* of the
real (undisclosed) test content. KANJIDIC2's own `jlpt` field refers to the **pre-2010
four-level system (1–4)** and is intentionally **not** used for level assignment. Grammar
levels follow the consensus of common JLPT preparation materials.

## Data freshness

Per the EDRDG license, projects redistributing this data should keep it reasonably current.
OpenJLPT rebuilds from upstream monthly (`.github/workflows/update-data.yml`), and
`data/json/meta.json` records the upstream versions used.

## v0.3.2 examples
Imported Japanese examples, English translations, available furigana and original Tatoeba sentence IDs from the pinned OpenJLPT JSON vocabulary files. Added Korean draft translations for 44 unique sentences, linked to existing source IDs without changing local vocabulary IDs. Each example in Urara links to its original Tatoeba sentence and contributor information. Derived example data (docs/examples-*.js) CC BY-SA 4.0; Tatoeba originals CC BY 2.0 FR as described above. No audio recordings imported.

## v0.3.3 Korean vocabulary glosses
965 Korean draft glosses (N5 447, N4 518) derived from the pinned OpenJLPT entries, distributed CC BY-SA 4.0 in docs/ko-n5.js and docs/ko-n4.js. Source IDs, original English glosses and example links are preserved. Draft translations have not been independently reviewed.

## v0.3.4 N3 Korean glosses
1481 Korean draft glosses derived from the pinned OpenJLPT entries, CC BY-SA 4.0 (docs/ko-n3-a.js, ko-n3-b.js, ko-n3-c.js). Original IDs, English glosses and example links preserved. Draft translations are not independently reviewed.

## v0.3.5-alpha.1 N2 Korean glosses — batch 1
100 Korean draft glosses derived from the pinned OpenJLPT entries, CC BY-SA 4.0 (docs/ko-n2-a.js). Source IDs, English glosses and example links preserved. Draft translations are not independently reviewed.

## v0.3.5-alpha.2 N2 Korean glosses — batch 2
100 Korean draft glosses derived from the pinned OpenJLPT entries, CC BY-SA 4.0 (docs/ko-n2-b.js). Source IDs, English glosses and example links preserved. Draft translations are not independently reviewed.

## v0.3.5-alpha.3 N2 Korean glosses — batch 3
100 Korean draft glosses derived from the pinned OpenJLPT entries, CC BY-SA 4.0 (docs/ko-n2-c.js). Source IDs, English glosses and example links preserved. Draft translations are not independently reviewed.

## v0.3.5-alpha.4 N2 Korean glosses — batch 4
100 Korean draft glosses derived from the pinned OpenJLPT entries, CC BY-SA 4.0 (docs/ko-n2-d.js). Source IDs, English glosses and example links preserved. Draft translations are not independently reviewed.

## v0.3.5-alpha.5 N2 Korean glosses — batch 5
100 Korean draft glosses derived from the pinned OpenJLPT entries, CC BY-SA 4.0 (docs/ko-n2-e.js). Source IDs, English glosses and example links preserved. Draft translations are not independently reviewed.

## v0.3.5-alpha.6 N2 Korean glosses — batch 6
100 Korean draft glosses derived from the pinned OpenJLPT entries, CC BY-SA 4.0 (docs/ko-n2-f.js). Source IDs, English glosses and example links preserved. Draft translations are not independently reviewed.

## v0.3.5-alpha.7 N2 Korean glosses — batch 7
100 Korean draft glosses derived from the pinned OpenJLPT entries, CC BY-SA 4.0 (docs/ko-n2-g.js). Source IDs, English glosses and example links preserved. Draft translations are not independently reviewed.

## v0.3.5-alpha.8 N2 Korean glosses — batch 8
100 Korean draft glosses derived from the pinned OpenJLPT entries, CC BY-SA 4.0 (docs/ko-n2-h.js). Source IDs, English glosses and example links preserved. Draft translations are not independently reviewed.

## v0.3.5-alpha.9 N2 Korean glosses — batch 9
100 Korean draft glosses derived from the pinned OpenJLPT entries, CC BY-SA 4.0 (docs/ko-n2-i.js). Source IDs, English glosses and example links preserved. Draft translations are not independently reviewed. The source entry for せめて appears to conflate an adverb with a noun; the Korean draft reflects the usual adverb sense and flags the discrepancy for review.

## v0.3.5-alpha.10 N2 Korean glosses — batches 10–11
200 Korean draft glosses derived from the pinned OpenJLPT entries, CC BY-SA 4.0 (docs/ko-n2-j.js, docs/ko-n2-k.js). Source IDs, English glosses and example links preserved. Draft translations are not independently reviewed. Suspected source discrepancies: ダム, 努める, だらしない. Korean drafts reflect common Japanese senses; source data remains unchanged for later review.

## v0.3.5-alpha.11 N2 Korean glosses — batches 12–13
200 Korean draft glosses derived from the pinned OpenJLPT entries, CC BY-SA 4.0 (docs/ko-n2-l.js, docs/ko-n2-m.js). Source IDs, English glosses and example links preserved. Draft translations are not independently reviewed. Review candidates: 治す/直す, 載せる/乗せる, 何分 (なにぶん), 歯磨き; Korean glosses prioritize common senses while the original source remains unchanged.

## v0.3.5-alpha.12 N2 Korean glosses — batches 14–15
200 Korean draft glosses derived from the pinned OpenJLPT entries, CC BY-SA 4.0 (docs/ko-n2-n.js, docs/ko-n2-o.js). Source IDs, English glosses and example links preserved. Draft translations are not independently reviewed. Review candidates: 引き返す, 日日 (ひにち), 隔てる; Korean glosses prioritize common senses while the original source remains unchanged. Orthographic variants of まざる and まじる require contextual review.

## v0.3.5-alpha.13 N2 Korean glosses — batches 16–17
200 Korean draft glosses derived from the pinned OpenJLPT entries, CC BY-SA 4.0 (docs/ko-n2-p.js, docs/ko-n2-q.js). Source IDs, English glosses and example links preserved. Draft translations are not independently reviewed. Review candidates: 交ぜる, 三日月, みじめ, ランチ; Korean glosses prioritize common senses while the original source remains unchanged.

## v0.3.5 N2 Korean glosses — final batch 18
24 Korean draft glosses derived from the pinned OpenJLPT entries, CC BY-SA 4.0 (docs/ko-n2-r.js). All 1724 OpenJLPT N2 cards now have Korean draft glosses. Source IDs, English glosses and example links preserved. Review candidate: 湧く/沸く. Draft translations and unofficial JLPT levels are not independently reviewed.

## v0.3.7 targeted editorial review
22 OpenJLPT-derived cards in docs/ko-review.js, CC BY-SA 4.0. Original datasets unchanged. Korean meanings and notes are editorial paraphrases, not dictionary quotations. Selected reference checks (Kotobank / Digital Daijisen and other displayed dictionaries):
- せめて https://kotobank.jp/word/%E3%81%9B%E3%82%81%E3%81%A6-548899
- 何分 https://kotobank.jp/word/%E4%BD%95%E5%88%86-589306
- 努める https://kotobank.jp/word/%E5%8A%AA%E3%82%81%E3%82%8B-572055
- だらしない https://kotobank.jp/word/%E3%81%A0%E3%82%89%E3%81%97%E3%81%AA%E3%81%84-322655
- 隔てる https://kotobank.jp/word/%E9%9A%94%E3%81%A6%E3%82%8B-624912
- 引き返す https://kotobank.jp/word/%E5%BC%95%E8%BF%94%E3%81%99-609010
- 交ぜる https://kotobank.jp/word/%E4%BA%A4%E3%81%9C%E3%82%8B-2083605
- 混じる https://kotobank.jp/word/%E6%B7%B7%E3%81%98%E3%82%8B-506174
- 湧く https://kotobank.jp/word/%E6%B9%A7%E3%81%8F-664874
Remaining entries reviewed editorially, not independently dictionary-validated. Orthographic distinctions are usage tendencies, not absolute rules.

## v0.3.8 Korean example translations — N5 batch 1
100 new Korean draft translations of pinned OpenJLPT/Tatoeba Japanese examples, keyed by Tatoeba sentence ID (docs/examples-ko-a.js), distributed CC BY-SA 4.0; Tatoeba originals CC BY 2.0 FR as noted above. Original Japanese, English, furigana, IDs and source links are unchanged. Translation is reused across matching sentence IDs. Drafts are not independently reviewed.

## v0.3.8-alpha.1 Korean example translations — N5 batch 2
100 additional Korean draft translations of pinned OpenJLPT/Tatoeba Japanese examples by Tatoeba sentence ID (docs/examples-ko-b.js), CC BY-SA 4.0; Tatoeba originals CC BY 2.0 FR as above. Original data and IDs preserved. Drafts not independently reviewed.

## v0.3.8-alpha.2 Korean example translations — N5 batches 3–4
200 additional Korean draft translations of pinned OpenJLPT/Tatoeba Japanese examples by Tatoeba sentence ID (docs/examples-ko-c.js, docs/examples-ko-d.js), CC BY-SA 4.0; Tatoeba originals CC BY 2.0 FR as above. Original data and IDs preserved. Drafts not independently reviewed; context-dependent and dated examples may require editorial review.

## v0.3.8-alpha.3 Korean example translations — N5 batches 5–7
300 additional Korean draft translations of pinned OpenJLPT/Tatoeba Japanese examples by Tatoeba sentence ID (docs/examples-ko-e.js, docs/examples-ko-f.js, docs/examples-ko-g.js), CC BY-SA 4.0; Tatoeba originals CC BY 2.0 FR as above. Original data and IDs preserved. Drafts not independently reviewed; source discrepancies and ambiguous examples are noted in README.

## v0.3.8-alpha.4 Korean example translations — N5 batches 8–10
300 additional Korean draft translations of pinned OpenJLPT/Tatoeba Japanese examples by Tatoeba sentence ID (docs/examples-ko-h.js, docs/examples-ko-i.js, docs/examples-ko-j.js), CC BY-SA 4.0; Tatoeba originals CC BY 2.0 FR as above. Original data and IDs preserved. Drafts not independently reviewed; source discrepancies and ambiguous examples are noted in README.

## v0.3.8-alpha.5 Korean example translations — N5 batches 11–13
211 additional Korean draft translations of pinned OpenJLPT/Tatoeba Japanese examples by Tatoeba sentence ID (docs/examples-ko-k.js, docs/examples-ko-l.js, docs/examples-ko-m.js), CC BY-SA 4.0; Tatoeba originals CC BY 2.0 FR as above. All 1,255 unique sentences in the N5 source group now have Korean drafts. Original data and IDs preserved. Drafts not independently reviewed; discrepancies and dated examples noted in README.

## Example morphology boundary overlay

Build-time tool: Kuromoji.js 0.1.2, Apache-2.0, https://github.com/takuyaa/kuromoji.js; bundled MeCab IPADIC 2.7.0-20070801, copyright 2000–2003 Nara Institute of Science and Technology (NAIST), with ICOT terms. Upstream full notices: https://github.com/takuyaa/kuromoji.js/blob/master/NOTICE.md and https://www.apache.org/licenses/LICENSE-2.0. IPADIC license reference: https://sources.debian.org/src/mecab-ipadic/2.7.0-20070801%2Bmain-2.1/debian/copyright.

`docs/example-morph-boundaries.js` contains only existing example IDs, original sentence substring and UTF-16 offsets selected by the build-time pipeline. It contains no copied analyzer dictionary entries, analyzer readings, POS or lemmas. The analyzer and dictionary are not shipped in the PWA. The overlay is released as derived example data under CC BY-SA 4.0, preserving existing OpenJLPT/Tatoeba attribution (Tatoeba originals CC BY 2.0 FR). The app resolves meanings using its existing local dictionary. This is a technical attribution review, not legal advice or independent linguistic review.

## Deterministic example segmentation (alpha.129)
`docs/example-segments.js` is generated by `scripts/example-segments.cjs` with pinned Kuromoji 0.1.2 / IPADIC. Contains only existing sentence IDs, source fingerprints, token lengths and subdivisions of original ruby readings, preserving all original surface characters and reading characters. No analyzer lexicon, analyzer lemmas or analyzer POS distributed. Derived example data CC BY-SA 4.0; existing OpenJLPT/Tatoeba notices and Kuromoji/IPADIC credits above apply. Automated segmentation and editorial regression fixtures are not comprehensive linguistic review.

## Contextual gloss pilot (alpha.134)
`docs/example-context.js` contains 50 AI-authored Korean contextual gloss drafts for 45 existing example sentences (source-bound IDs, fingerprints, token offsets/surfaces, lemma, reading and explanatory note). Based on the existing OpenJLPT/Tatoeba example corpus, distributed as CC BY-SA 4.0 with the existing source notices above. Not independently linguistically reviewed; no external runtime API or analyzer dictionary is added. Evaluation examples are excluded from the pilot.

## Selected contextual gloss expansion (alpha.135)
The existing 50 pilot drafts and 9,570 selected AI-authored Korean contextual gloss drafts (6,713 example sentences) are distributed in `docs/example-context.js`, CC BY-SA 4.0, derived from the existing OpenJLPT/Tatoeba examples. Original attribution and source IDs remain unchanged. Automated source attachment checks and AI sample review are not independent linguistic review; 2,597 flagged drafts and 808 original review requests remain excluded. Development-only decisions and review files outside `docs/` are not shipped by the PWA.

## Second-pass reviewed contextual gloss expansion (alpha.136)
The existing 9,620 contextual gloss drafts remain unchanged and 1,662 additional independently AI-reviewed drafts are added (11,282 contextual glosses across 7,537 sentences). Of 2,070 candidates, 329 retain dictionary fallback and 79 remain on hold. A further 1,335 flagged or boundary/source-deferred decisions remain outside the runtime dataset. The review is AI-based, not independent human linguistic review. Derived from the existing attributed OpenJLPT/Tatoeba corpus; CC BY-SA 4.0 and original Tatoeba attributions apply. Review provenance: PR #27, integration preview PR #28 and Actions run 50219637131.

## N1 vocabulary integration candidate (alpha.137)
2,953 Korean drafts derived from the pinned OpenJLPT source (PR #30), CC BY-SA 4.0. After 266 previously reviewed and 90 additionally sampled entries (8 further edits), `docs/ko-n1-runtime.js` contains 2,951 draft meanings. Two held entries retain their original optional English cards; Korean drafts and the separate v2/v3 review records are retained for development. Original deck, IDs, readings, POS, English meanings and attribution are unchanged. Not independent professional linguistic review; 2,597 entries have not been individually sampled. No external runtime API.

## Unlinked example integration (alpha.138)
19 lookup-only supplemental lexicon entries, 61 ruby-preserving segmentation corrections and 2,122 additional AI-authored Korean context drafts, derived from the existing attributed OpenJLPT/Tatoeba corpus (CC BY-SA 4.0). The original segmentation and context data files remain unchanged. The supplemental overlay, `docs/example-unlinked-runtime.js`, is loaded and cached locally; no external runtime API and no new flashcard IDs. Source attachment and linkage checks and AI review do not constitute independent human linguistic review. Provenance: Dot PR #32, preview PR #33, Actions run 50978736391, artifact 17512324655. Deferred proposals are retained in the review and preview branches/artifact.
