# SweatReceipts Ask Implementation Plan

Status: Draft implementation plan after read-only discovery of `/Users/lancejones/projects/conversion-help`  
Last updated: 2026-05-06

## Purpose

Build the first real SweatReceipts product wedge: a coach can ask one client for one stronger testimonial through a guided SweatReceipts Ask.

This plan is intentionally detailed so implementation can follow it closely without inventing architecture on the fly.

## Guardrails

- Keep the First 100 funnel and the SweatReceipts Ask tool as separate surfaces.
- Do not add a dashboard, billing, organization model, analytics suite, or embed/widget system in this phase.
- Do not copy `conversion-help` wholesale. Borrow patterns only where they reduce risk.
- Public marketing pages must not initialize auth.
- Client interview pages must not require client auth.
- Coach access should stay light: magic-link access for accepted coaches.
- Client input is text first. Speech-to-text can be added later as an input convenience, not as AI voice output.
- Store raw answers and the transcript. Produce a polished draft only after the raw material is captured.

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
3. Choose a testimonial type and suggested questions.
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
2. Raw client answers.
3. Full transcript.
4. A polished testimonial draft clearly marked as a draft.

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
- `testimonial_type text not null`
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
- `raw_answers jsonb not null`
- `polished_draft text`
- `notable_quotes jsonb`
- `missing_context jsonb`
- `created_at timestamptz default now()`
- `updated_at timestamptz default now()`

Notes:

- `raw_answers` should map selected question id to verbatim client answer(s).
- `polished_draft` must be editable later; for v1 it can simply be displayed.
- `missing_context` lets the AI note if an answer is thin instead of pretending.

## Question Set Plan

Start with a local TypeScript config file, not a database table.

Proposed file:

- `src/lib/sweatreceipts-ask/questions.ts`

Shape:

```ts
type TestimonialType = {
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

Initial types:

- `fresh-win`
- `transformation`
- `objection-overcome`
- `referral`

Default behavior:

- Coach selects one type.
- UI preselects the suggested set.
- Coach can uncheck/check questions.
- Require at least 3 selected questions.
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
- Testimonial type.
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
- Raw answers by question.
- Full transcript.
- Polished draft.
- Notable quotes if generated.
- Missing context notes if any.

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
- testimonial type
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

### Model

Use the same provider/model pattern already used in SweatReceipts or the simplest available server-side model route at implementation time. `conversion-help` uses Gemini 2.5 Flash, but do not add Gemini only because Conversion Help uses it if SweatReceipts already has a simpler provider path.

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
  "raw_answers": [
    {
      "question_id": "string",
      "question": "string",
      "answer": "verbatim client answer or concise stitched answer from transcript",
      "supporting_quotes": ["verbatim quote"]
    }
  ],
  "notable_quotes": ["verbatim quote"],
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

- `raw_answers.answer` should stay close to the client's wording.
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

- `Your SweatReceipts Ask is ready`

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
- Radio/segmented control for testimonial type.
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
- Raw answers.
- Notable quotes.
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
2. What exact sender/from address should send coach result emails?
3. Should the result page be token-only private, or require coach login?
4. Which model/provider should SweatReceipts use for the interview and extraction?
5. Should the first version include a coach-editable polished draft, or display-only draft?
6. What are the exact initial question sets for the four testimonial types?

## Recommended Next Work Session

Start with the open decisions above. After they are answered, implement Step 1 through Step 3 as the first code batch:

- migration
- question config
- token helper

Then stop, verify, and review before building UI/API flows.
