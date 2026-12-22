# Unlinked expression integration preview (PR #32)

This is a development-only, isolated candidate. The audit results remain immutable. No GitHub Pages or production app files, vocabulary IDs, translations, user storage or saved records are changed. Do not publish the preview artifact. Build it outside the checkout:

```sh
node scripts/unlinked-integration-preview.cjs /tmp/urara-unlinked-preview
node scripts/unlinked-preview-browser.cjs /tmp/urara-unlinked-preview
```

The generator first validates the complete frozen baseline against all 145 result batches. It separately considers reviewed supplemental dictionary forms, ruby-preserving boundaries that link every new word to a Korean or grammar candidate, and exact-source context drafts. For overlapping boundary proposals, existing context, holdout, held or reading-review spans, insufficient readings and ambiguous fragments, prefer deferral. Lexicon entries have no new card IDs or change to existing flashcards. Context drafts display the existing AI-draft disclaimer rather than claiming dictionary certainty. Confirming the text/reading and existence of a candidate is not semantic verification of every new gloss; remaining work requires linguistic review. No group-level draft is generalized to every occurrence without evidence.

Output: candidate data, per-proposal decision ledger, full-corpus before/after lookup metrics, isolated runtime docs, and browser tests of the two reported examples (小節 and ふけった) online/offline. Metrics distinguish dictionary/grammar-linked, context-only and no visible lookup. Token totals may change after boundary adjustment; character counts offer a stable comparison. Existing context, source ruby, source examples, translations, all vocabulary IDs and held-out segmentation/context are verified unchanged. No previously linked character may lose linkage. Production release requires separate approval, explicit migration of candidate data, cache/version update and regression checks.
