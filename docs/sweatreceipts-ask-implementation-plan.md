# SweatReceipts Client Story Request Implementation Plan

Status: Phase 2 implementation plan; product refinement mostly complete  
Last updated: 2026-05-10

## Purpose

Build the first real SweatReceipts product wedge: a coach can ask one client for one stronger testimonial through a guided Client Story Request workflow inside SweatReceipts.

This plan is intentionally detailed so implementation can follow it closely without inventing architecture on the fly.

## Build Tracker

| Batch | Scope | Status | Notes |
| --- | --- | --- | --- |
| Foundation | Supabase migration, approved question config, token helper | Done | Added 2026-05-07. Remote Supabase migration applied through CLI. `supabase db lint --linked`, `npm run lint`, and `npm run build` pass. |
| Coach request | Magic-link accepted coach access, request creation page/API, generated client link | Done | Added 2026-05-07. `npm run lint`, `npm run build`, `supabase db lint --linked`, and unauthenticated route/API checks pass. Full happy-path request creation needs an accepted coach row plus magic-link session. |
| Client interview shell | Public interview page, consent, session start, first assistant message | Done | Added 2026-05-07. Public `/interview/[token]`, GET/start APIs, consent gate, session creation, and stored scripted first assistant message are working. |
| AI interview behavior | Message route, Gemini call, ordered transcript, one-question-at-a-time progression | Done | Added 2026-05-07. Message route now stores client answers, gets assistant decisions through the existing Gemini API-key pattern, allows one focused follow-up for vague answers, advances through selected questions, and completes the interview after the final answer. |
| Results | Transcript, richer coach-facing result assets, token-only result page | Done | Added 2026-05-07; cleaned up and expanded 2026-05-08; polished 2026-05-10. Completion now generates/stores `testimonial_results`, creates a private `res_` token, and exposes token-only `/results/[token]`. Raw answers and notable quotes were removed because they duplicated the transcript. The result page now shows a proof summary, ready-to-use testimonial copy, best client lines, suggested uses, a SweatReceipts system preview, and the full transcript. Coach home links to completed results. |
| Email and QA | Result email, lint/build/browser checks, docs | Done | Result email added 2026-05-07 using the existing Resend pattern and `lance@send.sweatreceipts.com`. Full API/browser QA passed, the completed result email was delivered through Resend, `npm run lint`, `npm run build`, and `supabase db lint --linked` pass, and the remaining browser image warnings were cleaned. |
| UX refinement | Streaming responses, more conversational interview behavior, result-page clarity, coach request polish, human end-to-end test | In progress | Client interview UX pass added 2026-05-07: warmer opener, rationale-backed follow-ups, human transitions/wrap-up, immediate user message display, SSE streaming assistant words through `/message/stream`, JSON `/message` fallback retained, full flow moved to `gemini-3.1-flash-lite`, and clarification questions stay on the current ask. Coach request creation, proof-job/question selection, result-page clarity, prompt language, preview flow, and First 100 landing page copy/design have been polished. Lance will run ongoing human end-to-end testing. |
| Results cleanup | Remove duplicate raw answers/notable quotes result outputs | Done | Added 2026-05-08. Removed raw answers and notable quotes from the Gemini result prompt, app storage writes, result page display, and `testimonial_results` schema. The full transcript remains the source record. |
| Rich result output | Add proof summary, draft variations, best usable lines, suggested uses, and a preview of future SweatReceipts asset formats | Done | Added 2026-05-08; polished 2026-05-10. Gemini now creates the coach-facing result package after completion, and the page shows proof summary, testimonial copy, best client lines, suggested uses, a teaser gallery for future SweatReceipts asset formats, and the full transcript. The asset previews are intentionally a non-interactive preview of the broader SweatReceipts system for now. Excludes `What this proves` and coach notes. |
| Coach send-message options | Always-visible copy options for texting/emailing the client interview link after a coach creates a request | Done | Added 2026-05-10. After link creation, the coach sees the secure client link, copy/reset feedback, four copy/paste message angles, and a safe client-experience preview link. Previewing in a new tab does not save anything for the client or remove the created secure link from the form. |
| Review notes | Coach request form, coach result output, and Gemini prompt-language review | Done | Completed 2026-05-10. The coach request form was polished, proof-job/question copy was simplified, the result page was rebuilt around higher-value coach output, and Gemini prompt language was tuned for simple wording, no em dashes unless critical, clearer client-facing questions, natural follow-ups, and stronger answer quality. Speech-to-text remains deferred until coaches/clients ask for it. |
| Auth email delivery | Supabase auth email template polish and Resend SMTP routing | Done | Supabase confirmation and magic-link templates were customized on 2026-05-11. Supabase Auth now routes email through Resend SMTP from `lance@send.sweatreceipts.com`, with the Auth email limit raised from the built-in sender's low testing limit to 30/hour. |

## Market Testing Notes

- Supabase Auth email delivery now uses Resend SMTP, but Supabase still enforces the Auth email rate limit. Current setting: 30 emails/hour. Raise this before broader market testing, paid traffic, or any launch moment where First 100 signups plus returning coach sign-ins could exceed 30 auth emails in an hour.

## Planned Coach Send-Message Options

When a coach creates a new client interview link, show a small always-visible section with copy/paste message options for sending the link by text or email.

Working options:

1. Fresh win / while it is still fresh:
   "That was a huge win today. If you're open to it, I'd love to ask you a few quick questions while it's fresh. No pressure, and you can skip anything. Your answers help me explain this work to people who are where you were a few months ago."
2. Low-pressure / casual:
   "No pressure at all, but if you're open to it, I made a quick link with a few simple questions about your progress. You can answer casually and skip anything you don't want to answer."
3. Grateful / helping others:
   "I'm really proud of the work you've put in. If you're willing, a few quick answers here would help other people understand what's possible when they are starting from a similar place."
4. Specific-result / proof-focused:
   "Your progress on [specific win] is exactly the kind of real example that helps people believe this can work for them too. If you're open to it, this link asks a few quick questions so we can capture the details in your own words."

## Guardrails

- Keep the First 100 funnel and the Client Story Request workflow as separate surfaces.
- Do not add a dashboard, billing, organization model, analytics suite, or embed/widget system in this phase.
- Do not copy `conversion-help` wholesale. Borrow patterns only where they reduce risk.
- Public marketing pages must not initialize auth.
- Client interview pages must not require client auth.
- Coach access should stay light: magic-link access for accepted coaches.
- Use the linked cloud Supabase project for this work; do not run a local Supabase stack unless Lance asks.
- Client input is text first. Speech-to-text can be added later as an input convenience, not as AI voice output.
- Store the transcript. Produce richer coach-facing result assets only after the raw material is captured.

## Conversion Help Discovery Summary

Correct reference project: `/Users/lancejones/projects/conversion-help`.

Useful files inspected:

- `src/hooks/useChat.ts`
- `src/components/widget/ChatInterface.tsx`
- `src/components/widget/VoiceWidget.tsx`
- `src/components/widget/WidgetModal.tsx`
- `src/app/api/chat/route.ts`
- `src/app/api/conversations/messages/route.ts`
- `src/app/api/admin/conversations/[session_id]/share/route.ts`
- `src/app/share/[token]/page.tsx`
- `src/app/api/share/[token]/route.ts`
- `src/lib/gemini-file-search.ts`
- `src/lib/api-keys.ts`
- `src/lib/ratelimit.ts`
- `docs/PROGRESS.md`
- `docs/SECURITY_AUDIT.md`

### Patterns To Borrow

#### Unguessable public tokens

Conversion Help generates share tokens with:

```ts
'sh_' + randomBytes(16).toString('hex')
```

Pattern to reuse:

- Generate server-side with Node `crypto.randomBytes`.
- Prefix by purpose, e.g. `cwi_` for client interview links and `res_` for private result links.
- Store token on the owning row.
- Reuse an existing token if one already exists.
- Public token lookup should return 404 for missing/invalid tokens without exposing detail.

#### Client-side chat state

Conversion Help `useChat.ts` has a good basic rhythm:

- Generate a client session id.
- Keep messages in React state.
- Add the user message optimistically.
- POST the message to an API route.
- Append the assistant response.
- Show loading and error states.
- Restore transcript from a server route when needed.

Pattern to adapt:

- Create a SweatReceipts-specific hook such as `useSweatReceiptsAsk`.
- Remove API keys, page URLs, widget settings, quick actions, ratings, escalation, PostHog, and localStorage-per-domain behavior.
- Start from the server-created `testimonial_request_id` or token, not from an embed API key.

#### Server-side session and message persistence

Conversion Help `/api/chat` ensures a conversation session exists, inserts every user/assistant message, and restores prior messages from DB into model context.

Pattern to adapt:

- Have a server route create or load one `client_interview_sessions` row for a testimonial request.
- Insert every message into `client_interview_messages`.
- Rebuild model context from stored messages instead of relying only on module-level memory.
- Keep any in-memory history optional and non-authoritative.

#### Shared result page

Conversion Help has:

- Admin action generates/stores `share_token`.
- Public `/share/[token]` fetches the session and messages.
- API route verifies the token and returns sanitized data.

Pattern to adapt:

- Create private coach result route, e.g. `/results/[token]`.
- Token should be result-specific, not the same as the client interview token.
- The result route should show raw transcript, extracted raw answers, and polished draft.
- Email the result link to the coach.

#### Rate limiting

Conversion Help uses Upstash rate limits in production and mock limits in development.

Pattern to consider only if already available in SweatReceipts:

- For public client interview message route, rate limit by IP and/or request token.
- Keep it simple. Do not introduce Upstash only for this unless Lance approves.

### Patterns To Avoid

- Widget iframe and `public/widget.js`.
- API key / organization / page matching system.
- Domain validation and group ids.
- File Search / RAG architecture.
- Consultative selling classification.
- Quick action buttons.
- Ratings, thumbs-up/down, escalation, support email capture.
- PostHog events.
- Admin analytics and conversation management.
- Download transcript button.
- Broad share-demo/example machinery.

## Phase 2 Scope

### Build Goal

An accepted coach can:

1. Open a magic-link protected coach setup page.
2. Create one testimonial request for one client.
3. Choose a proof job and suggested questions.
4. Generate a unique client link.
5. Send that link manually.

A client can:

1. Open the unique link without logging in.
2. See who is asking and what this is.
3. Check a light consent/acknowledgement box.
4. Answer the selected questions through an AI-guided text chat.
5. Finish when the system has enough raw material.

The coach receives:

1. A private result link by email.
2. A proof summary.
3. Best usable client lines.
4. Suggested uses.
5. Draft variations.
6. Full transcript.

## Data Model Plan

Use Supabase migrations. Keep tables direct and readable.

### `coaches`

Purpose: accepted First 100 coaches who can access the tool.

Fields:

- `id uuid primary key default gen_random_uuid()`
- `email text not null unique`
- `name text`
- `business_name text`
- `access_status text not null default 'accepted'`
- `created_at timestamptz default now()`
- `updated_at timestamptz default now()`

Notes:

- Link to Supabase Auth user later only if needed.
- Email is enough for magic-link lookup in v1.

### `testimonial_requests`

Purpose: one coach-created request for one client.

Fields:

- `id uuid primary key default gen_random_uuid()`
- `coach_id uuid not null references coaches(id)`
- `client_token text not null unique`
- `result_token text unique`
- `proof_job text not null`
- `selected_questions jsonb not null`
- `coach_name text not null`
- `coach_business_name text`
- `client_first_name text not null`
- `result_or_win text not null`
- `intro_note text`
- `status text not null default 'draft'`
- `client_consent_acknowledged_at timestamptz`
- `created_at timestamptz default now()`
- `updated_at timestamptz default now()`
- `completed_at timestamptz`

Status values:

- `draft`
- `active`
- `in_progress`
- `completed`

### `client_interview_sessions`

Purpose: one interview attempt for a testimonial request.

Fields:

- `id uuid primary key default gen_random_uuid()`
- `testimonial_request_id uuid not null references testimonial_requests(id)`
- `session_id text not null unique`
- `client_first_name text`
- `started_at timestamptz default now()`
- `ended_at timestamptz`
- `status text not null default 'active'`
- `completion_reason text`
- `current_question_index integer not null default 0`
- `current_question_followups integer not null default 0`
- `created_at timestamptz default now()`

Status values:

- `active`
- `completed`
- `abandoned`

### `client_interview_messages`

Purpose: ordered transcript.

Fields:

- `id uuid primary key default gen_random_uuid()`
- `session_id text not null references client_interview_sessions(session_id)`
- `role text not null check (role in ('user', 'assistant'))`
- `message text not null`
- `created_at timestamptz default now()`
- `sequence integer not null`

Index:

- `(session_id, sequence)`

### `testimonial_results`

Purpose: extracted output from completed interview.

Fields:

- `id uuid primary key default gen_random_uuid()`
- `testimonial_request_id uuid not null unique references testimonial_requests(id)`
- `proof_summary jsonb`
- `best_usable_lines jsonb`
- `suggested_uses jsonb`
- `draft_variations jsonb`
- `polished_draft text`
- `missing_context jsonb`
- `created_at timestamptz default now()`
- `updated_at timestamptz default now()`

Notes:

- `polished_draft` is a legacy compatibility field. The page should present draft variations instead of a standalone polished draft section.
- `proof_summary` gives the coach a quick read on the win, credibility, strongest detail, and marketing angle.
- `best_usable_lines` gives the coach ready-to-use client language.
- `suggested_uses` gives practical ideas for where the story fits.
- `draft_variations` gives the coach multiple usable versions of the testimonial.
- `missing_context` lets the AI note if an answer is thin instead of pretending.
- The full transcript remains the source record; do not duplicate transcript content into result fields.

## Question Set Plan

Start with a local TypeScript config file, not a database table.

Proposed file:

- `src/lib/sweatreceipts-ask/questions.ts`

Shape:

```ts
type ProofJob = {
  id: string;
  label: string;
  description: string;
  suggestedQuestions: Array<{
    id: string;
    text: string;
    purpose: string;
  }>;
};
```

Initial proof jobs:

- `fresh-win`
- `transformation`
- `hesitation`
- `process-belief`

This should be framed as the four most common proof jobs, not as a broad menu of testimonial formats. The two article drafts are strongest when they treat each testimonial as proof with a job:

- show transformation
- reduce hesitation
- make the process believable
- prove specificity
- create identification

The "7 questions" article should supply the universal core questions. The "testimonials that sell" article should supply the sharper job-specific follow-ups.

For v1, keep the coach-facing choice to these four proof jobs. More buckets add thinking time and make the form feel heavier than it needs to be.

Approved v1 question sets:

| Proof job | Use when the coach wants | Suggested questions |
| --- | --- | --- |
| `fresh-win` | A quick capture right after a milestone | "What happened that made this feel like a win?", "What can you do now that you couldn't do 90 days ago?", "What specific numbers, milestones, or details changed?", "Where did you notice this outside the gym or program?" |
| `transformation` | A fuller before/after story | "What were you struggling with before we started working together?", "What almost stopped you from signing up?", "What can you do now that you couldn't do 90 days ago?", "What specific numbers changed?", "How does this feel different from where you started?" |
| `hesitation` | Proof that answers a nervous buyer's doubt | "What almost stopped you from signing up?", "What had you tried before this, and why didn't it stick?", "What did you believe about yourself before you started?", "What would you tell someone with the same worry?" |
| `process-belief` | Proof that the coaching felt doable and personal | "What surprised you most about the process?", "What made the plan easier to follow?", "When did you feel supported during the process?", "What changed in your weekly routine?" |

Do not include `screenshot` or `case-study` as v1 choices. They are useful ideas, but too complicated for this first version.

Default behavior:

- Coach selects one proof job.
- UI preselects the suggested set.
- Coach can uncheck/check questions.
- Require at least 2 selected questions for a small fresh win.
- Recommend 3 to 5 selected questions for fuller stories.
- Store full question text snapshot on the request, not just ids.

## Route Plan

### Coach Routes

#### `/coach`

Purpose: simple coach home after magic-link login.

Shows:

- Coach name/email.
- Button to create a request.
- List of recent requests if any.

Do not build:

- Full dashboard analytics.
- Team/org settings.
- Billing.

#### `/coach/requests/new`

Purpose: create one testimonial request.

Fields:

- Coach name.
- Optional business name.
- Client first name.
- Result/win.
- Proof job.
- Question selection.
- Optional intro note.

Submit behavior:

- Create `testimonial_requests` row.
- Generate `client_token`.
- Set status `active`.
- Show the client link with copy button.

#### `/coach/requests/[id]`

Purpose: show request detail.

Shows:

- Client link.
- Status.
- Selected questions.
- Result link if completed.

Keep minimal.

### Client Routes

#### `/interview/[token]`

Purpose: client-facing interview page.

On load:

- Fetch request by `client_token`.
- 404 if not found.
- If already completed, show a simple completed state.

Before chat:

- Show coach/client context.
- Show light consent checkbox.
- Button: `Start interview`.

Chat:

- Guided AI conversation.
- Text input.
- Progress indicator based on selected questions.
- Finish state when completed.

### Result Routes

#### `/results/[token]`

Purpose: private result page for coach.

On load:

- Fetch by `result_token`.
- 404 if not found.

Shows:

- Client name.
- Coach/result context.
- Proof summary.
- Best usable lines.
- Suggested uses.
- Draft variations.
- Missing context notes if any.
- Full transcript.

No auth in v1 if the result token is unguessable. Revisit if results become sensitive enough to require login.

## API Route Plan

### `POST /api/coach/testimonial-requests`

Auth:

- Requires accepted coach session.

Input:

- coach name
- optional business name
- client first name
- result/win
- proof job
- selected questions
- optional intro note

Behavior:

- Validate inputs.
- Generate `client_token` using `randomBytes(16).toString('hex')`.
- Insert `testimonial_requests`.
- Return created request and client URL.

### `GET /api/interview/[token]`

Auth:

- Public token.

Behavior:

- Validate token prefix.
- Load request by `client_token`.
- Return only client-safe fields:
  - coach name
  - business name
  - client first name
  - result/win
  - selected questions
  - intro note
  - status

### `POST /api/interview/[token]/start`

Auth:

- Public token.

Input:

- consent acknowledged boolean.

Behavior:

- Require consent.
- Set `client_consent_acknowledged_at` if missing.
- Create or return active `client_interview_sessions` row.
- Insert first assistant message if needed.
- Set testimonial request status to `in_progress`.
- Return session id and initial messages.

### `POST /api/interview/[token]/message`

Auth:

- Public token.

Input:

- session id
- message

Behavior:

- Validate token and session belong together.
- Insert user message.
- Load request, selected questions, and prior messages.
- Build interview prompt.
- Call model.
- Insert assistant response.
- If completion criteria are met, finalize interview.
- Return assistant response and completion state.

### `POST /api/interview/[token]/complete`

May be folded into `/message` if the AI returns completion state.

Behavior:

- Extract raw answers by question.
- Generate polished draft.
- Generate `result_token` if missing.
- Insert/update `testimonial_results`.
- Mark request/session completed.
- Email coach the result link.
- Return completed state.

## AI Interview Plan

### Conversation UX Notes

Captured 2026-05-07 after the first local demo:

- The client interview is technically working, but it does not yet feel ready for real testers.
- Add streaming AI responses so the assistant feels alive instead of posting static blocks.
- Make the interview feel more conversational and less regimented.
- The AI should ask stronger follow-up questions when an answer is vague, and it should briefly explain why the follow-up helps the coach capture a better testimonial.
- Improve the answer experience before inviting real clients into the flow.

### Model

Use the same provider/model pattern that is already working well in `conversion-help` / EasyAsk.

Implementation direction:

- Use Gemini 2.5 Flash through the existing `GEMINI_API_KEY` pattern.
- Use the direct Gemini REST endpoint in v1 to avoid adding a new dependency.
- Reuse the existing `GEMINI_API_KEY` environment-variable pattern.
- Do not add File Search, RAG, or a new provider abstraction for v1.

### Prompt Responsibilities

The AI should:

- Explain the question in plain language.
- Ask one question at a time.
- Use the selected questions as the interview agenda.
- Follow up for specificity when answers are vague.
- Preserve the client's natural words.
- Avoid inventing results, numbers, or emotional claims.
- Stop when all selected questions have usable answers.

The AI should not:

- Sound like a sales bot.
- Ask for photos/measurements unless the selected question requires it.
- Produce final marketing copy before the interview is complete.
- Pressure the client.
- Ask for sensitive health details beyond what the client volunteers.

### Completion Detection

Keep completion simple and inspectable.

Option A: deterministic app logic plus AI assistance.

- Track current question index in app state or infer from transcript.
- Require at least one client answer per selected question.
- Let AI ask at most one follow-up per question unless the answer is empty or unclear.
- After final question, ask "Anything else you'd want your coach to know?"
- Then complete.

Recommended v1: Option A. It is easier to explain and debug than open-ended AI completion.

### Structured Extraction

After completion, run a separate extraction step that returns JSON:

```json
{
  "missing_context": [
    {
      "question_id": "string",
      "note": "what is thin or missing"
    }
  ],
  "polished_draft": "clearly polished testimonial draft"
}
```

Important:

- `polished_draft` can clean up structure but must not add facts.
- Store the JSON result exactly.

## Email Plan

Use existing SweatReceipts email infrastructure.

### Coach Result Email

Trigger:

- Interview completed and `testimonial_results` saved.

To:

- Coach email from `coaches`.

Subject idea:

- `Your SweatReceipts dashboard is ready`

Body:

- Client first name.
- Result/win.
- Private result link.
- Brief note that raw answers and a draft are included.

### Client Email

None in v1 unless Lance asks. Coach sends link manually.

## Minimal UI Components

### Coach Setup Form

Component:

- `src/components/sweatreceipts-ask/request-form.tsx`

Controls:

- Text inputs for coach/client/result.
- Optional business name.
- Radio/segmented control for proof job.
- Checkboxes for selected questions.
- Submit button.

### Client Interview Chat

Component:

- `src/components/sweatreceipts-ask/interview-chat.tsx`

Borrow from Conversion Help:

- Message list.
- Textarea.
- Send button.
- Loading state.
- Error state.

Do not borrow:

- Quick actions.
- Ratings.
- Escalation tray.
- Branding footer.
- Embed/modal shell.
- Download/refresh controls.

### Result Page

Component:

- `src/components/sweatreceipts-ask/result-view.tsx`

Sections:

- Summary.
- Polished draft.
- Transcript.
- Missing context notes.

## Implementation Sequence

### Step 1: Add data model migration

Create Supabase migration with:

- `coaches`
- `testimonial_requests`
- `client_interview_sessions`
- `client_interview_messages`
- `testimonial_results`
- indexes
- simple RLS policies

Keep RLS simple:

- Public insert/select only where token APIs need service-role access.
- Server routes can use service role and explicitly validate tokens.

Verification:

- Apply migration locally/remote as appropriate.
- Confirm tables exist.

### Step 2: Add question set config

Create local question config.

Verification:

- Unit or simple import check if project has tests.
- Build passes.

### Step 3: Add token helper

Create:

- `src/lib/sweatreceipts-ask/tokens.ts`

Functions:

- `generateClientInterviewToken()`
- `generateResultToken()`
- `isClientInterviewToken()`
- `isResultToken()`

Token format:

- `cwi_` + 32 hex chars
- `res_` + 32 hex chars

### Step 4: Add coach request creation

Build:

- `/coach/requests/new`
- `POST /api/coach/testimonial-requests`

Temporary access option if magic-link wiring is not ready:

- Lance can manually seed coach rows and access a protected coach page via existing Supabase Auth.

Preferred v1:

- Supabase magic link for accepted coach email.

Verification:

- Create request.
- Client link generated.
- Row stored correctly.

### Step 5: Add client interview read/start

Build:

- `/interview/[token]`
- `GET /api/interview/[token]`
- `POST /api/interview/[token]/start`

Verification:

- Invalid token 404s.
- Valid token shows request context.
- Consent is required before session starts.
- First assistant message appears.

### Step 6: Add message route and chat UI

Build:

- `POST /api/interview/[token]/message`
- `useSweatReceiptsAsk` hook
- `interview-chat.tsx`

Verification:

- User message inserts.
- Assistant message inserts.
- Transcript remains ordered after reload.
- Model receives selected questions and prior transcript.

### Step 7: Add deterministic interview progression

Implement:

- Track which selected question is active.
- Ask one selected question at a time.
- Allow one follow-up when answer is vague.
- Complete after final wrap-up.

Verification:

- Interview cannot skip to completed with no answers.
- Interview completes after all selected questions have answers.

### Step 8: Add extraction and result generation

Build:

- extraction helper
- `testimonial_results` write
- `result_token` generation
- `/results/[token]`

Verification:

- Result page shows raw answers and transcript.
- Polished draft does not invent facts.
- Invalid result token 404s.

### Step 9: Email coach result link

Build:

- Send result email on completion.

Verification:

- Email sends in local/dev-safe mode according to existing SweatReceipts email patterns.
- Email includes private result link.

### Step 10: QA and docs

Run:

- `npm run lint`
- `npm run build`
- localhost browser checks for:
  - First 100 page
  - coach request creation
  - client interview
  - result page

Browser console standard:

- No fresh warnings.
- No errors.

Docs:

- Update `docs/progress.md`.
- Update `docs/testimonial-request-light-prd.md` with what shipped.

## Open Decisions Before Build

Resolve these before writing Phase 2 code:

1. Should Phase 2 use existing Supabase Auth magic links immediately, or should Lance manually seed/access accepted coaches first?
   - Decision: use Supabase magic links immediately, but only for accepted coaches.
   - Lance controls accepted coaches directly in Supabase for v1.
   - No admin UI in v1.
   - Access rule: a logged-in coach email must exist in `coaches` with `access_status = 'accepted'`.
2. What exact sender/from address should send coach result emails?
   - Decision direction: sender name should feel personal, likely `Lance at SweatReceipts`.
   - From address can use the existing Resend sender/domain setup if appropriate.
   - Final exact email address still needs confirmation before implementation.
3. Should the result page be token-only private, or require coach login?
   - Decision: token-only private result page for v1.
   - The result URL should be unguessable and emailed only to the coach.
   - No coach login required to view the result page in v1.
   - Revisit only if results later move into a fuller coach dashboard or need stricter access.
4. Which model/provider should SweatReceipts use for the interview and extraction?
   - Decision: use the provider/model path already working well in `conversion-help` / EasyAsk.
   - Implementation direction: Gemini 2.5 Flash via the existing `GEMINI_API_KEY` pattern.
   - Use the direct Gemini REST endpoint in v1 to avoid adding a new dependency.
   - Reuse the existing environment-variable pattern; do not introduce a new model abstraction in v1.
5. Should the first version include a coach-editable polished draft, or display-only draft?
   - Decision: display-only draft in v1.
   - Store raw answers and transcript.
   - Generate and display a polished testimonial draft, but do not make it coach-editable yet.
6. What are the exact initial question sets?
   - Decision: use the four approved v1 proof jobs in the Question Set Plan.
   - The approved proof jobs are `fresh-win`, `transformation`, `hesitation`, and `process-belief`.
   - Do not include screenshot or case-study choices in v1.

## Recommended Next Work Session

The full functional loop now exists. Next, run Step 10 QA/docs across the whole flow:

- First 100 page
- accepted-coach login
- coach request creation
- public client interview
- result generation
- result email
- token-only result page

Before real client testing, return to the Conversation UX Notes above and improve the interview experience.
