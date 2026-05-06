# Testimonial Request Tool Planning Note

This is a pre-PRD planning note for the pivot from the free playbook funnel to an early tester funnel and first testimonial-request tool.

It is not the final product spec. Use it to preserve the current direction, guide discovery, and feed a light PRD once the open questions are answered.

## Current Direction

The current `/playbook` funnel should pivot away from a PDF download.

The new offer is an invitation for 100 coaches to test a new way to ask clients for testimonials:

- No commitment.
- No obligation.
- No credit card.
- Coaches answer a short form.
- Lance reviews submissions daily.
- Accepted coaches are contacted within 24 hours.
- The first product step helps a coach ask one client for a stronger testimonial.

The four-question form pattern and email capture from the playbook page are worth keeping, but the surrounding promise, CTA language, email behavior, and page framing need to change.

## Recommended Starting Sequence

### 1. Read the current SweatReceipts state

Review the project docs and current code before changing anything:

- `docs/README.md`
- `docs/mindset.md`
- `docs/progress.md`
- `docs/gtm.md`
- `docs/prd.md`
- Current `/playbook` page, form, API route, and Supabase migration
- Homepage CTA sections
- Existing Supabase, auth, and Resend setup

Goal: identify what can be reused, what needs renaming, and what should be removed.

### 2. Inspect `conversion-help`

Look at the nearby `conversion-help` project before designing the testimonial tool.

Focus areas:

- How shareable conversation links work.
- How conversations are created and stored.
- Which chat/model provider it uses.
- Whether it has auth or session concepts worth reusing.
- Which UI patterns are useful.
- Which product-specific pieces should not be copied.

Goal: reuse proven ideas without blindly porting code from another product.

### 3. Write a light PRD before building the tool

Break the work into clear assets and flows:

- Public tester landing page.
- Homepage CTA changes.
- Coach intake flow.
- Question set model.
- Client-facing request page.
- AI interview/chat flow.
- Coach result view or email.
- Lance admin/review workflow for the first 100 coaches.
- Minimal data model.

Goal: make the first build simple, lovable, and complete instead of halfway turning into a platform.

### 4. Ask the sharp questions

Questions to resolve before implementation:

- Are the first 100 coaches manually approved by Lance before they get the tool?
- Is the public offer framed as "apply to test" or "join the first 100"?
- Does the coach need a login in v1, or can v1 use magic links or admin-created access?
- Do clients need to identify themselves beyond name and email?
- Does the AI interview produce raw answers only, or a polished testimonial draft too?
- Should the completed output be emailed to the coach, visible in a dashboard, or both?
- What are the first 3-4 testimonial types that matter most?
- Is voice input a v1 requirement or a later enhancement?

Goal: force the smallest useful version into focus before building.

### 5. Sequence the build

Split implementation into two phases.

Phase 1: tester funnel

- Rename and reposition the current playbook page.
- Remove PDF delivery assumptions.
- Update homepage CTAs.
- Keep the short application form.
- Make submissions useful for Lance's daily review.

Phase 2: testimonial request tool

- Let a coach create a testimonial request.
- Let the coach choose a testimonial type and question set.
- Generate a unique client-facing link.
- Guide the client through an AI-assisted interview.
- Store the completed answers.
- Send or show the result to the coach.

Goal: ship a complete first wedge before expanding into the broader SweatReceipts asset system.

## Notes

- Keep the landing-page pivot and the testimonial tool as related but separate workstreams.
- Do not build extra automation, dashboards, or auth complexity unless the light PRD calls for it.
- Keep the first version focused on helping one coach ask one client for one better testimonial.
