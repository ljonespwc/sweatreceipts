import { notFound } from "next/navigation";
import {
  CERT_LEVELS,
  SIGNALS,
  STATUSES,
  WEBSITE_STATUSES,
  getDashboardData,
  isLocalOutreachEnabled,
  parseArray,
  readFilters,
  scoreCandidate,
  type OutreachCandidate,
  type OutreachFilters,
} from "@/lib/pn-outreach/db";
import {
  createBatch,
  enrichCoach,
  enrichNextBatch,
  quickSetStatus,
  saveCoachState,
} from "./actions";

export const dynamic = "force-dynamic";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const statusLabels: Record<string, string> = {
  new: "New",
  queued: "Queued",
  sent: "Sent",
  replied: "Replied",
  skip: "Skip",
};

const signalLabels: Record<string, string> = {
  online_coaching: "Online",
  nutrition: "Nutrition",
  strength: "Strength",
  weight_loss: "Weight loss",
  body_recomp: "Body recomp",
  transformation: "Results",
  booking: "Booking",
};

function returnToFrom(filters: OutreachFilters) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries({
    status: filters.status,
    cert: filters.cert,
    websiteStatus: filters.websiteStatus,
    state: filters.state,
    country: filters.country,
    signal: filters.signal,
    minPriority: filters.minPriority ? String(filters.minPriority) : undefined,
    limit: String(filters.limit),
  })) {
    if (value) params.set(key, value);
  }
  const query = params.toString();
  return query ? `/outreach?${query}` : "/outreach";
}

function exportHref(filters: OutreachFilters) {
  const returnTo = returnToFrom(filters);
  return `/outreach/export${returnTo.includes("?") ? returnTo.slice(returnTo.indexOf("?")) : ""}`;
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-border bg-white/70 p-4 shadow-sm">
      <div className="font-display text-3xl font-bold text-text">{value.toLocaleString()}</div>
      <div className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-text-muted">{label}</div>
    </div>
  );
}

function Select({
  name,
  label,
  value,
  children,
}: {
  name: string;
  label: string;
  value?: string | number;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-1 text-sm font-semibold text-text">
      <span>{label}</span>
      <select
        name={name}
        defaultValue={value ?? ""}
        className="h-10 rounded-md border border-border bg-white px-3 text-sm text-text shadow-sm outline-none transition focus:border-primary"
      >
        {children}
      </select>
    </label>
  );
}

function Pill({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "good" | "warn" | "dark" }) {
  const classes = {
    neutral: "border-border bg-white/70 text-text-muted",
    good: "border-emerald-200 bg-emerald-50 text-emerald-800",
    warn: "border-primary/20 bg-primary-light text-primary-hover",
    dark: "border-bg-dark bg-bg-dark text-text-on-dark",
  };
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${classes[tone]}`}>
      {children}
    </span>
  );
}

function LinkList({ links }: { links: string[] }) {
  if (!links.length) return <span className="text-text-muted">None found</span>;
  return (
    <div className="flex flex-wrap gap-2">
      {links.slice(0, 5).map((link) => (
        <a
          key={link}
          href={link}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-border bg-white px-2.5 py-1 text-xs font-semibold text-text hover:border-primary hover:text-primary"
        >
          {new URL(link).hostname.replace(/^www\./, "")}
        </a>
      ))}
      {links.length > 5 ? <Pill>+{links.length - 5} more</Pill> : null}
    </div>
  );
}

function CandidateCard({ candidate, returnTo }: { candidate: OutreachCandidate; returnTo: string }) {
  const signals = parseArray(candidate.detected_signals);
  const socialLinks = parseArray(candidate.social_links);
  const bookingLinks = parseArray(candidate.booking_links);
  const score = candidate.priority || scoreCandidate(candidate).score;
  const statusTone = candidate.outreach_status === "replied"
    ? "good"
    : candidate.outreach_status === "skip"
      ? "neutral"
      : candidate.outreach_status === "queued"
        ? "warn"
        : "dark";

  return (
    <article className="rounded-lg border border-border bg-white/80 p-5 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display text-2xl font-bold leading-tight text-text">{candidate.name}</h2>
            <Pill tone={statusTone}>{statusLabels[candidate.outreach_status] ?? candidate.outreach_status}</Pill>
            <Pill>{candidate.cert_level ?? "Unknown cert"}</Pill>
            <Pill tone={candidate.website_status === "live" ? "good" : "neutral"}>
              {candidate.website_status ?? "unenriched"}
            </Pill>
          </div>
          <p className="mt-1 text-sm text-text-muted">
            {[candidate.business_name, candidate.state, candidate.country].filter(Boolean).join(" · ")}
          </p>
          <div className="mt-3 flex flex-wrap gap-2 text-sm">
            <a className="font-semibold text-primary hover:text-primary-hover" href={`mailto:${candidate.email}`}>
              {candidate.email}
            </a>
            {candidate.final_url || candidate.website ? (
              <a className="font-semibold text-text hover:text-primary" href={candidate.final_url ?? candidate.website ?? ""} target="_blank" rel="noreferrer">
                Website
              </a>
            ) : null}
          </div>
        </div>

        <div className="rounded-lg border border-border bg-surface px-4 py-3 text-right">
          <div className="font-display text-3xl font-bold text-text">{score}</div>
          <div className="text-xs font-semibold uppercase tracking-[0.14em] text-text-muted">Priority</div>
        </div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          <section>
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Homepage read</h3>
            <p className="mt-2 text-sm font-semibold text-text">{candidate.page_title ?? "No title captured"}</p>
            <p className="mt-2 text-sm leading-relaxed text-text-muted">{candidate.homepage_focus ?? candidate.hero_text ?? "Run enrichment to capture homepage focus."}</p>
            {candidate.services_text ? (
              <p className="mt-2 rounded-md border border-border bg-bg px-3 py-2 text-sm leading-relaxed text-text-muted">
                {candidate.services_text}
              </p>
            ) : null}
          </section>

          <section>
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Directory notes</h3>
            <p className="mt-2 text-sm leading-relaxed text-text-muted">{candidate.specialties || "No specialties listed."}</p>
          </section>
        </div>

        <div className="space-y-4">
          <section>
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Signals</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {signals.length ? signals.map((signal) => <Pill key={signal}>{signalLabels[signal] ?? signal}</Pill>) : <Pill>None yet</Pill>}
            </div>
          </section>
          <section>
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Social</h3>
            <div className="mt-2"><LinkList links={socialLinks} /></div>
          </section>
          <section>
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Booking</h3>
            <div className="mt-2"><LinkList links={bookingLinks} /></div>
          </section>
        </div>
      </div>

      <div className="mt-5 grid gap-3 border-t border-border pt-5 lg:grid-cols-[1fr_auto]">
        <form action={saveCoachState} className="grid gap-3 lg:grid-cols-[130px_110px_1fr_1fr_auto]">
          <input type="hidden" name="coachId" value={candidate.id} />
          <input type="hidden" name="returnTo" value={returnTo} />
          <select name="status" defaultValue={candidate.outreach_status} className="h-10 rounded-md border border-border bg-white px-3 text-sm">
            {STATUSES.map((status) => (
              <option key={status} value={status}>{statusLabels[status]}</option>
            ))}
          </select>
          <input name="priority" type="number" min="0" max="999" defaultValue={score} className="h-10 rounded-md border border-border bg-white px-3 text-sm" />
          <input name="notes" defaultValue={candidate.notes ?? ""} placeholder="Notes" className="h-10 rounded-md border border-border bg-white px-3 text-sm" />
          <input name="skipReason" defaultValue={candidate.skip_reason ?? ""} placeholder="Skip reason" className="h-10 rounded-md border border-border bg-white px-3 text-sm" />
          <button className="h-10 rounded-md bg-bg-dark px-4 text-sm font-bold text-text-on-dark transition hover:bg-text">
            Save
          </button>
        </form>

        <div className="flex flex-wrap gap-2 lg:justify-end">
          {(["queued", "sent", "replied", "skip"] as const).map((status) => (
            <form key={status} action={quickSetStatus}>
              <input type="hidden" name="coachId" value={candidate.id} />
              <input type="hidden" name="returnTo" value={returnTo} />
              <input type="hidden" name="status" value={status} />
              <input type="hidden" name="priority" value={score} />
              <input type="hidden" name="notes" value={candidate.notes ?? ""} />
              <input type="hidden" name="skipReason" value={candidate.skip_reason ?? ""} />
              <button className="h-10 rounded-md border border-border bg-white px-3 text-xs font-bold text-text transition hover:border-primary hover:text-primary">
                {statusLabels[status]}
              </button>
            </form>
          ))}
          <form action={enrichCoach}>
            <input type="hidden" name="coachId" value={candidate.id} />
            <input type="hidden" name="returnTo" value={returnTo} />
            <button className="h-10 rounded-md border border-primary/30 bg-primary-light px-3 text-xs font-bold text-primary-hover transition hover:border-primary">
              Enrich
            </button>
          </form>
        </div>
      </div>
    </article>
  );
}

export default async function OutreachPage({ searchParams }: PageProps) {
  if (!isLocalOutreachEnabled()) notFound();

  const params = await searchParams;
  const filters = readFilters(params);
  const returnTo = returnToFrom(filters);
  const data = getDashboardData(filters);

  return (
    <main className="min-h-screen bg-bg px-5 py-8 text-text lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="rounded-lg border border-border bg-white/75 p-6 shadow-sm">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Local PN outreach</p>
              <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-text lg:text-5xl">
                Outreach workbench
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-text-muted">
                Review enriched PN coach leads, queue daily batches, and track outreach state. This page only reads and writes the local SQLite database.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <form action={enrichNextBatch}>
                <input type="hidden" name="returnTo" value={returnTo} />
                <input type="hidden" name="limit" value="10" />
                <button className="h-11 rounded-md border border-primary/30 bg-primary-light px-4 text-sm font-bold text-primary-hover transition hover:border-primary">
                  Enrich next 10
                </button>
              </form>
              <form action={createBatch}>
                <input type="hidden" name="returnTo" value={returnTo} />
                <button className="h-11 rounded-md bg-primary px-4 text-sm font-bold text-white transition hover:bg-primary-hover">
                  Queue today&apos;s 50
                </button>
              </form>
              <a
                href={exportHref(filters)}
                className="inline-flex h-11 items-center rounded-md border border-border bg-white px-4 text-sm font-bold text-text transition hover:border-primary hover:text-primary"
              >
                Export CSV
              </a>
            </div>
          </div>
        </header>

        <section className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
          <StatCard label="Candidates" value={data.counts.total} />
          <StatCard label="Enriched" value={data.counts.enriched} />
          <StatCard label="Live sites" value={data.counts.live} />
          <StatCard label="Queued" value={data.counts.queued} />
          <StatCard label="Sent" value={data.counts.sent} />
          <StatCard label="Replied" value={data.counts.replied} />
          <StatCard label="Skipped" value={data.counts.skipped} />
        </section>

        <form className="mt-5 rounded-lg border border-border bg-white/75 p-4 shadow-sm">
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8">
            <Select name="status" label="Status" value={filters.status}>
              <option value="">Any</option>
              {STATUSES.map((status) => <option key={status} value={status}>{statusLabels[status]}</option>)}
            </Select>
            <Select name="cert" label="Cert" value={filters.cert}>
              <option value="">Any</option>
              {CERT_LEVELS.map((cert) => <option key={cert} value={cert}>{cert}</option>)}
            </Select>
            <Select name="websiteStatus" label="Website" value={filters.websiteStatus}>
              <option value="">Any</option>
              {WEBSITE_STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
            </Select>
            <Select name="country" label="Country" value={filters.country}>
              <option value="">Any</option>
              {data.countries.map((country) => <option key={country} value={country}>{country}</option>)}
            </Select>
            <Select name="state" label="State" value={filters.state}>
              <option value="">Any</option>
              {data.states.map((state) => <option key={state} value={state}>{state}</option>)}
            </Select>
            <Select name="signal" label="Signal" value={filters.signal}>
              <option value="">Any</option>
              {SIGNALS.map((signal) => <option key={signal} value={signal}>{signalLabels[signal]}</option>)}
            </Select>
            <Select name="minPriority" label="Priority" value={filters.minPriority}>
              <option value="">Any</option>
              {[50, 70, 90].map((value) => <option key={value} value={value}>{value}+</option>)}
            </Select>
            <Select name="limit" label="Show" value={filters.limit}>
              {[50, 100, 150, 250].map((value) => <option key={value} value={value}>{value}</option>)}
            </Select>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-text-muted">
              Showing {data.candidates.length.toLocaleString()} of {data.filteredCount.toLocaleString()} matching candidates.
            </p>
            <div className="flex gap-2">
              <a href="/outreach" className="inline-flex h-10 items-center rounded-md border border-border bg-white px-4 text-sm font-bold text-text">
                Reset
              </a>
              <button className="h-10 rounded-md bg-bg-dark px-4 text-sm font-bold text-text-on-dark">
                Apply filters
              </button>
            </div>
          </div>
        </form>

        <section className="mt-5 space-y-4">
          {data.candidates.length ? (
            data.candidates.map((candidate) => (
              <CandidateCard key={candidate.id} candidate={candidate} returnTo={returnTo} />
            ))
          ) : (
            <div className="rounded-lg border border-border bg-white/75 p-8 text-center text-text-muted">
              No candidates match those filters.
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
