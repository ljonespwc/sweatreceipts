# Testimonial Request Tool Light PRD

Status: Phase 1 implemented locally; Phase 2 still draft for discussion  
Related planning note: `docs/testimonial-request-plan.md`

## Current Implementation Status

### Phase 1 tester funnel

Implemented on 2026-05-05.

- Public route is now `/first-100`.
- The old `/playbook` route was removed; there is no redirect because the site has not launched and there is no traffic to preserve.
- The old playbook/PDF delivery assumptions were removed from the public funnel.
- The application flow keeps the four-question form pattern and stores submissions through `/api/first-100-applications`.
- Supabase table was renamed from `playbook_signups` to `first100_applications`.
- Homepage, nav, and blog CTAs point to `/first-100`; homepage final CTA says `Join the First 100 coaches`, while the nav stays shorter as `First 100`.
- The homepage AI-positioning link sits below the final CTA button instead of beside it.
- Public marketing routes do not initialize Supabase auth. Auth is scoped to `/admin` only.
- Local browser QA on `http://localhost:3000/`, `http://localhost:3000/first-100`, and `http://localhost:3000/#first-100-cta` showed no fresh warnings or errors.

### Phase 2 testimonial request tool

In progress as the Client Story Request workflow inside SweatReceipts. The core coach request flow, public client interview, private result link, and result email are working locally. Current refinement work is focused on making the coach-facing result page more valuable after a client completes an interview.

## 1. Summary

SweatReceipts is pivoting the current `/playbook` lead magnet away from a PDF download and toward an early tester funnel plus the first real product wedge: helping a coach ask one client for a stronger testimonial.

The public offer:

> Join the first 100 coaches testing a new way to ask clients for testimonials. No commitment, no obligation, no credit card. Answer a few quick questions and Lance will be in touch within 24 hours.

The product wedge:

> A coach creates a guided testimonial request, gets a unique client-facing link, sends that link however they want, and the client completes an AI-assisted conversation that captures useful testimonial raw material.

## 2. Why This Pivot

The PDF was a lead magnet about testimonial education.

The new direction is stronger because it turns the lead magnet into product usage:

- Coaches do not just read about asking better testimonial questions.
- They get help asking one real client.
- Lance gets live learning from coach applications and completed testimonial attempts.
- The first tool creates the raw material the broader SweatReceipts asset system will later transform into cards, case studies, and walls of love.

## 3. Phase 1: Public Tester Funnel

### Goal

Replace the playbook/PDF funnel with an early tester application page.

### Existing assets to reuse

- Email capture.
- Four-question form pattern.
- Supabase insert flow.
- Founder notification email.
- UTM/source capture.

### Existing assets to change

- The remaining implementation should only change Phase 1 if Lance asks for copy/design refinements or QA fixes.

### Proposed public page promise

- Join the first 100 coaches.
- Test a new testimonial-request system.
- No credit card.
- No obligation.
- Lance reviews submissions.
- Accepted coaches hear back within 24 hours.

The tone should feel selective and useful, not artificially scarce. The core emotional hook is that asking a client for a testimonial can feel awkward, vague, or easy to avoid. The page should position SweatReceipts as a cleaner way to make that ask while the client win is still fresh.

### Submission behavior

Current submission behavior:

- Store the email and answers.
- Add/keep the contact in Resend.
- Send Lance a notification with the answers.
- Send the coach a short confirmation email.
- Do not send a PDF link.

### Open naming question

The route and CTA should stop saying `playbook`.

Current route decision: `/first-100` (implemented).

Current strongest tool/page naming direction: **Client Story Request** inside SweatReceipts.

Working labels to consider:

- Testimonial Sprint
- Testimonial Pilot
- Client Proof Pilot
- Proof Request
- Testimonial Request Lab
- First 100 Coaches

Additional naming directions:

- Proof Ask
- The Proof Request
- Ask for Proof
- Client Proof Invite
- The Testimonial Ask
- Proof Signal
- Win to Words
- Client Story Request
- The Receipt Request
- The First 100

## 4. Phase 2: Testimonial Request Tool

### Goal

Build the smallest complete tool that lets one approved coach request one useful testimonial from one client.

### Coach flow

1. Coach signs in through a magic link after Lance grants access.
2. Coach creates a testimonial request.
3. Coach enters basic coach/program context.
4. Coach chooses a testimonial type.
5. Coach reviews suggested questions.
6. Coach selects the questions they want.
7. Tool creates a unique client-facing link.
8. Coach sends that link manually by email, text, or DM.

### Client flow

1. Client opens the unique link.
2. Client sees who is asking and why.
3. Client answers through a guided AI chat.
4. AI asks the selected questions and follows up for clarity, specificity, and examples.
5. Conversation ends when the required testimonial material is captured.
6. The completed answers are stored.
7. Coach receives or views the result.

Client input should support typing in v1. Speech-to-text is likely important because some clients will give better, more natural answers by speaking than by typing. The goal is client voice input, not an AI voice assistant and not text-to-speech output.

### First testimonial types to consider

These should be narrowed before build:

- Fresh win: a recent milestone or breakthrough.
- Before/after transformation: a larger progress story.
- Objection-overcome: what almost stopped the client from starting.
- Referral-style: what the client would tell a friend.

## 5. Conversion Help Patterns To Borrow

The `conversion-help` and `conversion-help-voice` projects are Lance-owned reference projects, but they are built for a different product. `conversion-help` is the correct current reference project to inspect. `conversion-help-voice` is older and should only be consulted for historical voice-input context if needed.

Borrow:

- Share-token idea: generate an unguessable token for public access.
- Conversation persistence: store a session row and ordered messages.
- Simple public route pattern: `/share/[token]` style access.
- Chat UI rhythm: user/assistant messages, loading state, restored transcript.
- Server-side AI route that validates input, builds a scoped prompt, stores messages, and returns one assistant response.

Do not blindly port:

- Widget embed architecture.
- Publishable API keys.
- Organization/page configuration.
- File Search grounding system.
- Sales-stage classification.
- Domain validation.
- Admin analytics complexity.

Voice note:

`conversion-help-voice` has Layercode voice infrastructure. For SweatReceipts, avoid AI voice output unless separately requested. The useful v1 direction is client speech input that becomes text answers in the interview.

## 6. Minimal Data Model Shape

This is a working shape, not final SQL.

### tester_applications

Public funnel submissions.

- id
- email
- client_count
- testimonial_destinations
- testimonial_pain
- ask_prompt_signal
- source_path
- utm fields
- status: new, contacted, accepted, rejected
- created_at

### coaches

Approved coach records.

- id
- auth_user_id
- email
- name
- business_name optional
- created_at

### testimonial_requests

One request a coach creates for one client.

- id
- coach_id
- share_token
- testimonial_type
- coach_intro
- selected_questions
- coach_name
- coach_business_name optional
- client_name
- client_email optional
- result_or_win
- consent_acknowledged_at
- status: draft, active, completed
- created_at
- completed_at

### testimonial_messages

Ordered chat transcript for the client interview.

- id
- request_id
- role: client, assistant
- content
- created_at

### testimonial_results

Structured output from the completed interview.

- id
- request_id
- proof_summary
- best_usable_lines
- suggested_uses
- draft_variations
- missing_context
- legacy polished_testimonial_draft, used only as fallback compatibility
- private_result_token
- created_at

## 7. Auth / Access Options

This is the biggest early product decision.

Option A: manual access links

- Lance approves a coach and creates/sends an access link.
- Lowest friction for the first 100.
- Less reusable later.

Option B: Supabase Auth for coaches

- Reuse the existing Supabase Auth foundation.
- Cleaner path to future coach dashboards.
- More setup before the first tester can use the tool.

Option C: hybrid

- Public application first.
- Lance manually approves.
- Approved coaches get a magic link.
- Current preferred direction.
- Keeps the first 100 controlled without asking coaches to create a full account up front.

## 8. Out Of Scope For V1

- Paid plans.
- Credit cards.
- Full coach dashboard analytics.
- Automatic email/text sending to clients.
- Full asset generation.
- Wall of Love or case study publishing.
- AI voice output / text-to-speech.
- Multi-coach teams.
- Complex admin workflows.

## 9. Key Open Questions

1. Should the public funnel keep the exact current four application questions for phase 1? Current direction: yes.
2. Should the coach receive an immediate confirmation email, or only Lance's follow-up?
3. What is the minimum coach setup context beyond coach name, optional business name, client first name, and the result/win?
4. Should clients provide name/email before the AI chat starts, or is client first name from the coach enough?
5. What should the client acknowledgement checkbox say before submitting answers?
6. What should the private result page show first? Current direction: proof summary, best usable lines, suggested uses, draft variations, then the full transcript. Raw answers and notable quotes are removed as duplicate sections, and the old polished draft is being repurposed into draft variations.
7. What are the first 3-4 testimonial types?
8. What is the lightest reliable way to support client speech input?

## 10. Recommended Build Order

1. Finalize naming and public offer.
2. Update the public funnel and homepage CTAs.
3. Rename or replace `playbook_signups` to match the new tester application language.
4. Add Lance-friendly status tracking only if needed for daily review.
5. Decide coach access model.
6. Build coach request creation.
7. Build client-facing AI interview page.
8. Build private result page.
9. Email the private result page link to the coach.
