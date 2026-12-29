# Facts of our world

Fact-checked science Q&As at https://facts.heckman.party, with a static JSON API ([docs](https://facts.heckman.party/api/)).

- `data/facts.json` is the source of truth. `api/v1/` is generated from it, so don't edit that by hand.
- The step-by-step process and writing rules for adding facts are in [CLAUDE.md](CLAUDE.md).

Status meanings: `reviewed` = read and judged accurate as written; `corrected` = changed, with the reason in `review.note`. `review.source` is present where a specific source was looked up.

## Prompt for drafting facts with another AI

> Write 100 science Q&As for curious kids as a JSON array only, no HTML or code. Each item: `{"category","tags":[],"emoji","hook","question","answer","didYouKnow"}`. Category must be exactly one of: "The Human Body", "Everyday Science", "The Plant Kingdom", "The Animal World", "Space & Earth", "Technology & Tomorrow's World". Every question must be about a genuinely different topic: no templates, no rewordings. Avoid popular myths, exact numbers you can't source, and words like "always", "never" or "proven" unless literally true. Topics already covered: (paste the questions you have).
