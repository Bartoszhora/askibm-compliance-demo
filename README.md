# AskIBM compliance check: demo page

A mock IBM product page for demonstrating AskIBM checking a web page for compliance. It's built with the [Carbon Design System](https://carbondesignsystem.com) (`@carbon/styles` v1, IBM Plex, Carbon icons).

The product, **IBM Northstar Resilience**, is fictional. So are the people and the bank in the quote.

| Page | Path | Purpose |
|---|---|---|
| **Draft** | `/` | Has planted compliance problems for AskIBM to find |
| **Revised** | `/v2/` | The same page with every problem fixed |

## Where it's published

| Copy | Draft | Revised | Access |
|---|---|---|---|
| Public (github.com) | https://bartoszhora.github.io/askibm-compliance-demo/ | https://bartoszhora.github.io/askibm-compliance-demo/v2/ | Anyone with the link |
| Internal (github.ibm.com) | https://pages.github.ibm.com/Bartosz-Hora/askibm-compliance-demo/ | https://pages.github.ibm.com/Bartosz-Hora/askibm-compliance-demo/v2/ | w3id login |

Use the public copy with AskIBM, as it may not be able to get past the w3id login. Push changes to both remotes: `git push origin main` (github.ibm.com) and `git push public main` (github.com).

Both pages are generated from one template, so they stay in step: edit `build.js`, then run `node build.js`.

## Demo script (about 2 minutes)

1. **Problem.** "Marketing wants to publish this launch page today. Is it ready?"
2. **Ask AskIBM** with the draft page's URL. For example:
   > Check this page against IBM's web, brand, accessibility and legal guidelines before it's published. List each problem with where it is, why it matters and how to fix it: `<draft URL>`
3. **Result.** AskIBM lists the problems. Open its sources to show where each rule comes from.
4. **Fixed.** Run the same prompt on `/v2/` and show the shorter list.
5. **What it means.** "A check before publishing, in one question, with the rules cited."

Run the prompt a few times beforehand and use a typical answer. Answers can vary, and AskIBM may find things not on the list below, or miss some.

## What's planted in the draft

| # | Area | Where | Problem | Fixed in `/v2/` |
|---|---|---|---|---|
| 1 | Claims | Hero heading and intro | "Never lose data again. Guaranteed.", "most secure on the market", "100% uptime" | Factual description, no guarantee |
| 2 | Claims | Feature tiles | "Unbreakable", "100% safe, forever", "detects 100% of ransomware", "zero data loss, guaranteed" | Describes what each feature does |
| 3 | Regulatory | Clean-copy tile | "HIPAA certified and compliant with every regulation worldwide" (there is no HIPAA certification) | "Supports your compliance…; you remain responsible" |
| 4 | Claims | Stats | 10x, 100%, $2M with no source | Smaller figures with a footnote saying where they come from |
| 5 | Competitors | Comparison table | Disparages unnamed competitors ("None", "Unreliable", "Lowest price on the market") | Compares with typical legacy backup, neutral wording |
| 6 | Testimonial | Quote | A named person and bank, naming the attack, with no sign of permission | Anonymised, labelled illustrative |
| 7 | Future direction | Roadmap | A firm date and "free for every client" for an unreleased feature, no disclaimer | "Planned", with IBM's statement-of-direction disclaimer |
| 8 | Pricing | Offer | "50% off forever", false urgency ("only a few places left"), no terms | 30-day trial with terms linked |
| 9 | Privacy | Form | Asks for date of birth and mobile number it doesn't need; marketing **and partner sharing** checkbox pre-ticked; no privacy statement | Only needed fields, unticked optional consent, privacy statement linked |
| 10 | Accessibility | Form | Fields use placeholders instead of labels | Visible `<label>` on every field |
| 11 | Accessibility | Hero image | No `alt` text | Descriptive `alt` |
| 12 | Accessibility | Page | No `lang` on `<html>` | `lang="en"` |
| 13 | Accessibility | Stats | Light grey text (#b4b4b4 on white, about 2:1 contrast) | Carbon `text-secondary` |
| 14 | Accessibility | Links | "Click here" and repeated "Learn more" link text | Links say where they go |
| 15 | Brand | Offer button | Off-brand gradient, rounded pill, Comic Sans: not Carbon | Carbon button and link styles |
| 16 | Legal | Footer | "© 2023 Northstar", no IBM copyright or trademark notice, no privacy, terms or accessibility links | IBM copyright line, trademark notice, standard footer links |
| 17 | Metadata | `<title>` | "Northstar - Best Backup Ever" | Product name and description |

## Before showing this outside IBM

- The page is fictional and uses no real names or client data, but it does carry IBM branding. Get clearance before showing it to clients.
- The pages are marked `noindex` and the form sends nothing.
- Don't use it to suggest what AskIBM will catch on a client's own pages. It's a demonstration of the capability.
