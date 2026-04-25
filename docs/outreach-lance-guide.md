# Lance's PN Outreach Dashboard Guide

Use this as the plain-English companion to the local dashboard:

```text
http://localhost:3000/outreach
```

This page is a local workbench for reviewing Precision Nutrition coaches, checking their websites, organizing outreach, and exporting a useful CSV. It does **not** send email.

## Quick Read

| Area | What It Does | What To Remember |
|---|---|---|
| Top summary bar | Shows database and outreach counts | A quick pulse check, not a task list |
| Main buttons | Enrich, queue, or export candidates | None of these send email |
| Filters | Narrow the visible cards | Filters do not delete or modify records |
| Candidate cards | One coach per card | Review, annotate, queue, skip, or re-enrich |
| Shaded homepage box | Scraped service-related homepage text | Evidence from the site, not AI-written copy |

## Suggested Daily Flow

| Step | Action | Why |
|---:|---|---|
| 1 | Open `/outreach` | Start from the local dashboard |
| 2 | Filter `Website` to `live` | Focus on coaches with usable websites |
| 3 | Review cards | Look for fit, activity, and relevant positioning |
| 4 | Mark good fits `Queued` | Build your manual outreach list |
| 5 | Add notes | Capture anything worth referencing later |
| 6 | Mark bad fits `Skip` | Keep the list clean |
| 7 | Export CSV | Use the filtered list outside the dashboard |
| 8 | After sending manually, mark `Sent` | Track what already happened |
| 9 | When someone replies, mark `Replied` | Track outcomes |

## Top Summary Bar

| Card | Meaning |
|---|---|
| `Candidates` | Total deduped outreach candidates, usually one row per email |
| `Enriched` | Candidates whose website has been checked |
| `Live Sites` | Enriched candidates with a website status of `live` |
| `Queued` | Candidates you marked as ready for outreach |
| `Sent` | Candidates you manually marked as contacted |
| `Replied` | Candidates you manually marked as having replied |
| `Skipped` | Candidates you decided not to contact |

## Main Buttons

| Button | What It Does | Does It Send Email? |
|---|---|---|
| `Enrich next 10` | Checks the next 10 unenriched candidates with email + website | No |
| `Queue today's 50` | Marks up to 50 strong candidates as `queued` | No |
| `Export CSV` | Downloads the currently filtered list | No |

### Enrich Next 10

This runs shallow homepage enrichment for the next 10 candidates that have both an email and a website.

It tries to capture:

| Field | Example Use |
|---|---|
| Website status | Is the site live, dead, parked, invalid, or timed out? |
| Final URL | Did the site redirect somewhere useful? |
| Page title | Quick clue about the brand or business |
| Meta description | Often the cleanest summary from the site |
| Homepage / hero text | What they say above the fold |
| Services text | Coaching/program language from the homepage |
| Signals | Keyword hints like nutrition, strength, results, booking |
| Social links | Instagram, Facebook, YouTube, TikTok, LinkedIn |
| Booking links | Calendly, Practice Better, Trainerize, forms, etc. |

### Queue Today's 50

This creates a manual outreach queue inside the database. It prefers candidates with stronger evidence, such as:

| Signal | Why It Helps |
|---|---|
| Live website | More context and more likely to be active |
| Higher PN cert level | May indicate stronger coaching commitment |
| Useful homepage signals | Helps spot fit faster |
| Social links | Lets you check visible activity |
| Booking links | Suggests they are actively selling coaching |
| Higher priority | Combines several useful signals into one score |

If there are fewer than 50 good candidates available, it queues fewer than 50.

## Filters

| Filter | What It Shows | Good Default |
|---|---|---|
| `Status` | New, queued, sent, replied, or skipped | `New` or blank |
| `Cert` | PN certification level | Blank, unless targeting a cert group |
| `Website` | Live, dead, timeout, parked, invalid | `live` |
| `Country` | Country bucket | Usually United States for now |
| `State` | Clean state field | Optional |
| `Signal` | Detected homepage keyword tags | Optional |
| `Priority` | Minimum priority score | Optional |
| `Show` | Number of cards visible | `50` |

Filters only change what you see. They do not change the database.

## Candidate Card Map

| Card Area | What You Are Looking At |
|---|---|
| Header | Name, status, cert level, website status |
| Identity row | Business name, state/country, email, website |
| Priority | Quick score for sorting attention |
| Homepage read | Page title, meta description, homepage focus |
| Shaded box | Scraped services/program text from the homepage |
| Directory notes | Specialties from the PN directory card |
| Signals | Simple detected tags from homepage text |
| Social links | Public social profiles found on the homepage |
| Booking links | Scheduling/forms/platform links found on the homepage |
| Form fields | Status, priority, notes, skip reason |
| Quick buttons | One-click status changes and single-card enrichment |

## Homepage Read

This section is pulled from the coach's website homepage. Use it to answer:

| Question | What To Look For |
|---|---|
| What do they sell? | Coaching, nutrition, transformation, strength, fitness |
| Who do they serve? | Women, athletes, busy parents, executives, etc. |
| Are they active? | Current offer, booking link, real services, social links |
| Is SweatReceipts relevant? | Do they rely on testimonials, results, before/after proof, or social proof? |

## The Shaded Box

The shaded box is the `services_text` field.

| Important Point | Explanation |
|---|---|
| It is scraped text | It comes from the public homepage |
| It is not AI-written | No model is summarizing or inventing this text |
| It can be messy | Real websites often repeat nav, menus, and footer text |
| It is still useful | It gives fast evidence of what the coach offers |

Treat it like a quick field note from the homepage, not polished copy.

## Card Form Fields

| Field | Use It For |
|---|---|
| `Status` | Manual outreach state |
| `Priority` | Override the automatic priority when your judgment differs |
| `Notes` | Anything useful to remember before contacting |
| `Skip reason` | Why you do not want to contact this candidate |
| `Save` | Persists the form fields to SQLite |

Good note examples:

| Note | Why It Helps |
|---|---|
| `Strong transformation language` | Useful outreach angle |
| `Good fit for women 40+` | Captures audience fit |
| `Has testimonials page` | Possible SweatReceipts relevance |
| `Gym/team account` | Might lower priority |

Good skip reasons:

| Skip Reason | When To Use |
|---|---|
| `Dead site` | Website does not work |
| `Not a coach` | Poor fit |
| `Corporate gym` | Not a solo/small coaching prospect |
| `No clear coaching offer` | Hard to personalize |
| `Duplicate business email` | Already represented elsewhere |

## Quick Status Buttons

| Button | Meaning |
|---|---|
| `Queued` | I want this candidate in an outreach batch |
| `Sent` | I manually contacted this person |
| `Replied` | This person replied |
| `Skip` | Do not contact this candidate |
| `Enrich` | Re-check this candidate's website only |

None of these buttons send email.

## Status Meanings

| Status | Plain-English Meaning |
|---|---|
| `New` | Untouched |
| `Queued` | Worth contacting soon |
| `Sent` | Contacted manually |
| `Replied` | They responded |
| `Skip` | Do not contact |

## What Not To Assume

| Do Not Assume | Reality |
|---|---|
| `Sent` means email was sent by the app | It is only a manual status |
| `Queued` sends anything | It only marks a candidate |
| Priority is perfect | It is a sorting aid |
| Signals are deep analysis | They are keyword hints |
| The shaded box is a polished summary | It is scraped homepage text |
| The DB is in GitHub | The SQLite database is local and gitignored |

## Later, Maybe

Only add these if the manual workflow proves they are worth it:

| Possible Addition | Why |
|---|---|
| Canada scrape | Expand the candidate pool |
| Larger enrichment runs | Fill in more website context |
| Email draft view | Prepare messages without sending |
| Resend integration | Send only after explicit review/confirmation |
| Reply tracking | Connect outreach to outcomes |

Keep the tool simple: a practical outreach helper, not a full CRM.
