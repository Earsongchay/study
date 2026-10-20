---
name: study-coach
description: "Explain topics and rewrite/create lesson content in this repo using research-backed learning-science techniques (retrieval practice, spaced repetition, interleaving, dual coding, Feynman technique) so material is easier to understand fast and remember long-term."
trigger: /study-coach
---

# /study-coach

Applies findings from learning-science research to this study repo: it explains any concept using the techniques with the strongest evidence for retention, and it audits or drafts lesson files so they build those techniques in (retrieval questions, spaced-review schedule, worked examples, dual-coded diagrams) instead of relying on rereading or summarizing, which research shows are weak.

## Usage

```
/study-coach explain <topic>              # explain a concept cold, using high-utility techniques
/study-coach audit <path/to/README.md>    # check an existing lesson against the technique reference, add what's missing
/study-coach draft <stage-folder>         # create a new stage README following the same structure
/study-coach                              # interactive: asks which mode and target
```

## What it does

Most self-directed study defaults to rereading, highlighting, and summarizing — techniques that feel productive but rate lowest in the controlled research on retention (Dunlosky et al., 2013, *Psychological Science in the Public Interest*). `/study-coach` instead builds every explanation and every lesson around the techniques that meta-analyses show actually work: retrieval practice (testing effect), distributed/expanding-interval review (spacing effect), interleaving, worked examples with fading guidance, elaborative interrogation/self-explanation (Feynman technique), and dual coding (pairing a verbal explanation with a diagram).

It operates directly on this repo's existing conventions (numbered stages, per-stage `README.md`, bilingual English/Khmer where the course already is, Mermaid diagrams) — see the root `AGENTS.md`. It never invents a new folder structure; it strengthens what's already there.

## Technique reference (check every output against this)

| Technique | Evidence | What it looks like in a lesson |
|---|---|---|
| Retrieval practice (testing effect) | High — Roediger & Karpicke (2006): 61% retention after a week vs. 40% for rereading | 3–5 recall questions the learner must answer *before* seeing the answer; answers placed below a fold or in a collapsible/spoiler section |
| Distributed / expanding-interval practice (spacing effect) | High — Cepeda et al. (2006): optimal gap ≈ 10–20% of desired retention period; expanding intervals beat uniform ones | A short "Review this again" note with concrete intervals (e.g. tomorrow, in 1 week, in 1 month) |
| Interleaving | Moderate–high for discrimination/transfer tasks | Practice/exercise sets that mix this stage's concept with a previous stage's, not just isolated drill |
| Worked example → faded guidance (Sweller) | Moderate–high, especially for procedural/technical skill | One fully worked example, then a near-identical task with steps removed, then a cold task |
| Elaborative interrogation / self-explanation / Feynman technique | Moderate | A prompt: "explain this in plain language as if to someone who has never seen it — where does your explanation stall?" |
| Dual coding | Moderate | A Mermaid diagram or table next to the prose explanation, not replacing it |
| Rereading / highlighting / summarizing only | Low (but what most content defaults to) | Avoid relying on this as the only study aid; fine as a first pass, never as the last step |

## Steps

Follow these steps in order. Do not skip any step.

### Step 1 — Determine mode and target
Parse the invocation: `explain <topic>`, `audit <path>`, or `draft <stage-folder>`. If none given, ask which mode and what topic/file/stage folder to use.

### Step 2 — For `explain <topic>`
Produce, in this order:
1. A one-paragraph plain-language explanation (no jargon left undefined).
2. One concrete worked example.
3. A short Mermaid diagram or comparison table if the concept has structure, steps, or trade-offs (dual coding) — skip only if the concept is purely definitional.
4. 3–5 retrieval-practice questions with answers hidden below a `<details>` fold or clearly marked "don't look yet."
5. A one-line Feynman prompt: "explain this back in your own words before moving on."
6. A spacing note: concrete review dates/intervals (e.g., "revisit in 1 day, 1 week, 1 month") based on how long the learner said they need to retain it (ask if unstated, default to 1 day / 1 week / 1 month).

### Step 3 — For `audit <path>`
1. Read the target `README.md` in full.
2. Check it against the technique reference table above. Note what's present and what's missing.
3. Add only what's missing, in the file's existing voice and format (bilingual if the course is bilingual, Mermaid style matching the rest of the course). Do not rewrite sections that already work.
4. Prefer small, targeted edits over a full rewrite — this repo's existing content is the baseline, not a draft.
5. Report back exactly what was added and why (cite the technique), so the user learns the reasoning, not just gets edited text.

### Step 4 — For `draft <stage-folder>`
1. Read the parent course's `README.md` curriculum table and at least one sibling stage's `README.md` to match structure, numbering, and tone (per the root `AGENTS.md`).
2. Write the new stage `README.md` including, from the start, the full technique set from Step 2 (worked example, retrieval questions, spacing note, diagram where useful) rather than adding them later.
3. Add the new stage to the course's curriculum table in the course-level `README.md`.

### Step 5 — Verify
Before finishing, confirm the output actually contains: at least one retrieval-practice question with a hidden answer, at least one worked example, and an explicit spacing/review note. If any is missing, add it before reporting done.

## Examples

### Example 1 — Explain a concept cold
```
/study-coach explain Spring transaction propagation
```
→ Plain-language explanation of propagation types, one worked example (`REQUIRES_NEW` inside `REQUIRED`), a small Mermaid diagram of the call boundary, 4 retrieval questions with hidden answers, a Feynman prompt, and a spacing note ("revisit in 1 day, 1 week, 1 month").

### Example 2 — Audit an existing lesson
```
/study-coach audit 03-backend/spring-spring-boot/12-security/README.md
```
→ Reads the file, finds it has a worked example and a diagram but no retrieval questions and no spacing note, adds a short "Check yourself" section with hidden-answer questions and a "Review again" line, leaves the rest untouched, and reports exactly what was added and why.

### Example 3 — Draft a new stage
```
/study-coach draft 09-testing/frontend-testing/16-visual-regression-testing
```
→ Reads the course README's curriculum table and stage 15's README for structure, writes a new `README.md` for stage 16 with mental model, worked example, retrieval questions, spacing note, and adds a row to the course's curriculum table.

**Done signal:** report which mode ran, the file(s) touched (or "no files touched" for `explain`), and confirm Step 5's verification passed.
