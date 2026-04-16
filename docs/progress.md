# Progress log

Daily notes on what's been built, decided, or blocked. Newest entries on top.

Format:

```
## YYYY-MM-DD

- What shipped / was decided
- Blockers or open questions
- Next up
```

---

## 2026-04-15 (evening)

- Landing page plan finalized: 15 skills across 19 steps, 5 phases.
- Plan file saved at: `~/.claude/plans/cozy-marinating-mountain.md`
- Key decisions: copy first (then build), data-led narrative arc from testimonials research, no pricing/FAQ/differentiation sections (pre-launch waitlist only), `impeccable teach` for visual identity setup, `shape` for UX planning before build.
- **Next up:** Execute Phase 0 — `product-marketing-context` then `impeccable teach`.

## 2026-04-15 (afternoon)

- Git initialized (`main` branch), initial commit with all scaffold + docs.
- GitHub CLI (`gh`) installed; private repo created at `ljonespwc/sweatreceipts`.
- Vercel CLI linked and first production deploy live.
- GitHub integration on Vercel needs repo access granted — deferred; CLI deploys work fine for now.
- Resend keys (API + webhook secret) added to `.env.local` and Vercel.
- **Next up:** Supabase project setup, then start building.

### Setup status

| Item | Status | Blocking? |
|---|---|---|
| Git + GitHub repo (`ljonespwc/sweatreceipts`, private) | ✅ Done | — |
| Vercel project + production deploy | ✅ Done | — |
| Docs (strategy, PRD, mindset, context, progress) | ✅ Done | — |
| AGENTS.md / CLAUDE.md wired up | ✅ Done | — |
| Env vars on Vercel (OpenAI, Gemini, Resend, Supabase) | ✅ Done | — |
| Supabase project (`wdfgcnrnmrlthmbnkmga`, us-east-1) | ✅ Done | — |
| Auth decision (Clerk vs Supabase Auth) | TBD in PRD | **Soft yes** — affects the first authenticated page |
| Upstash Redis | Placeholder keys | No — caching/rate limiting can come later |
| Satori + Sharp | Not installed | No — install when building card generation |
| Domain (sweatreceipts.com → Vercel) | Not connected | No — cosmetic until launch |
| GitHub ↔ Vercel auto-deploys | Not connected | No — CLI deploys work fine |
| CI/CD, monitoring, testing | Nothing set up | No — no code to test yet |

## 2026-04-15

- Project scaffolded (Next.js 16.2.3 + React 19 + Tailwind 4 + TypeScript).
- Authoritative docs landed in `docs/`: strategy, PRD, testimonials research, mindset, this progress log.
- `AGENTS.md` updated to point new sessions at `docs/README.md` and enforce reading `mindset.md` first.
- `.gitignore` verified: `.env*` already covered; added `.claude/settings.local.json` while keeping `.claude/launch.json` trackable.
- `.claude/launch.json` wired up for `preview_start` (next-dev on :3000).
- **Next up:** `git init` + initial commit, then GitHub + Vercel.
