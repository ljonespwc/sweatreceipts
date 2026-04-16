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

## 2026-04-15

- Project scaffolded (Next.js 16.2.3 + React 19 + Tailwind 4 + TypeScript).
- Authoritative docs landed in `docs/`: strategy, PRD, testimonials research, mindset, this progress log.
- `AGENTS.md` updated to point new sessions at `docs/README.md` and enforce reading `mindset.md` first.
- `.gitignore` verified: `.env*` already covered; added `.claude/settings.local.json` while keeping `.claude/launch.json` trackable.
- `.claude/launch.json` wired up for `preview_start` (next-dev on :3000).
- **Next up:** `git init` + initial commit, then GitHub + Vercel.
