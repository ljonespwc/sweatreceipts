# Testimonial Request Tool Light PRD

Status: Draft for discussion  
Related planning note: `docs/testimonial-request-plan.md`

## 1. Summary

SweatReceipts is pivoting the current `/playbook` lead magnet away from a PDF download and toward an early tester funnel plus the first real product wedge: helping a coach ask one client for a stronger testimonial.

The public offer:

> We are inviting 100 coaches to test a new way to ask clients for testimonials. No commitment, no obligation, no credit card. Answer a few quick questions and Lance will be in touch within 24 hours.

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

Replace the current playbook/PDF funnel with an early tester application page.

### Existing assets to reuse

- Current `/playbook` route structure.
- Email capture.
- Four-question form pattern.
- Supabase insert flow.
- Founder notification email.
- UTM/source capture.

### Existing assets to change

- Page metadata.
- Hero copy.
- Visual "playbook cover" treatment.
- Form labels and success message.
- API route naming/copy.
- Confirmation email copy.
- Homepage final CTA.
- Nav CTA.
- Blog CTA.
- Any "download PDF" or `testimonial-playbook.pdf` assumptions.

### Proposed public page promise

- We are inviting 100 coaches.
- You will test a new testimonial-request system.
- No credit card.
- No obligation.
- Lance reviews submissions.
- Accepted coaches hear back within 24 hours.

### Submission behavior

When a coach submits the form:

- Store the email and answers.
- Add/keep the contact in Resend.
- Send Lance a notification with the answers.
- Send the coach a short confirmation email.
- Do not send a PDF link.

### Open naming question

The route and CTA should probably stop saying `playbook`, but the new name is not settled.

Working labels:

- Testimonial Sprint
- Testimonial Pilot
- Client Proof Pilot
- Proof Request
- Testimonial Request Lab
- First 100 Coaches

## 4. Phase 2: Testimonial Request Tool

### Goal

Build the smallest complete tool that lets one approved coach request one useful testimonial from one client.

### Coach flow

1. Coach signs in or opens an approved access link.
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

### First testimonial types to consider

These should be narrowed before build:

- Fresh win: a recent milestone or breakthrough.
- Before/after transformation: a larger progress story.
- Objection-overcome: what almost stopped the client from starting.
- Referral-style: what the client would tell a friend.

## 5. Conversion Help Patterns To Borrow

The `conversion-help` project has useful patterns, but it is built for a different product.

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

`conversion-help-voice` has Layercode voice infrastructure, but voice should be treated as a later enhancement unless Lance makes it a v1 requirement.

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
- business_name
- created_at

### testimonial_requests

One request a coach creates for one client.

- id
- coach_id
- share_token
- testimonial_type
- coach_intro
- selected_questions
- client_name
- client_email optional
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
- raw_summary
- useful_quotes
- key_results
- objections_or_before_state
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
- Approved coaches get a magic link or account invite.
- Likely best fit if we want control without building a big admin system.

## 8. Out Of Scope For V1

- Paid plans.
- Credit cards.
- Full coach dashboard analytics.
- Automatic email/text sending to clients.
- Full asset generation.
- Wall of Love or case study publishing.
- Voice input, unless explicitly pulled into v1.
- Multi-coach teams.
- Complex admin workflows.

## 9. Key Open Questions

1. Is the public offer "apply to test" or "join the first 100"?
2. Do all 100 coaches need manual approval before getting access?
3. What should the new landing page route be?
4. What is the product/tool name for this first wedge?
5. Should the four public funnel questions stay exactly as-is or change for the tester offer?
6. Should the coach receive an immediate confirmation email, or only Lance's follow-up?
7. For v1, does a coach need a password login, a magic link, or an admin-created access link?
8. What coach context is required before generating the client link?
9. Should clients provide name/email before the AI chat starts?
10. Should the AI output raw answers only, a polished testimonial draft, or both?
11. Where should the completed result go first: email to coach, private result page, or both?
12. What are the first 3-4 testimonial types?
13. Should every client request include a consent/usage checkbox in v1?
14. Is voice input part of v1 or later?

## 10. Recommended Build Order

1. Finalize naming and public offer.
2. Update the public funnel and homepage CTAs.
3. Rename or replace `playbook_signups` to match the new tester application language.
4. Add Lance-friendly status tracking only if needed for daily review.
5. Decide coach access model.
6. Build coach request creation.
7. Build client-facing AI interview page.
8. Build result delivery.

