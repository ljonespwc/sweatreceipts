import { notFound } from "next/navigation";
import {
  CERT_LEVELS,
  STATUSES,
  getDashboardData,
  isLocalOutreachEnabled,
  readFilters,
  type OutreachFilters,
} from "@/lib/pn-outreach/db";
import { enrichNextBatch } from "./actions";
import { OutreachTable } from "./outreach-table";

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

const visibleStatuses = STATUSES.filter((status) => status !== "queued" && status !== "skip");

function returnToFrom(filters: OutreachFilters) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries({
    status: filters.status,
    cert: filters.cert,
    websiteStatus: filters.websiteStatus,
    state: filters.state,
    country: filters.country,
    limit: String(filters.limit),
  })) {
    if (value) params.set(key, value);
  }
  const query = params.toString();
  return query ? `/outreach?${query}` : "/outreach";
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
    <label className="grid gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">
      <span>{label}</span>
      <select
        name={name}
        defaultValue={value ?? ""}
        className="h-9 rounded-md border border-slate-300 bg-white px-3 text-sm font-medium normal-case tracking-normal text-slate-900 outline-none transition focus:border-blue-500"
      >
        {children}
      </select>
    </label>
  );
}

function Pill({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "good" | "warn" | "dark" | "bad" }) {
  const classes = {
    neutral: "border-slate-200 bg-slate-50 text-slate-600",
    good: "border-emerald-200 bg-emerald-50 text-emerald-800",
    warn: "border-amber-200 bg-amber-50 text-amber-800",
    dark: "border-blue-200 bg-blue-50 text-blue-700",
    bad: "border-red-200 bg-red-50 text-red-700",
  };
  return (
    <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold ${classes[tone]}`}>
      {children}
    </span>
  );
}

function FilterRail({
  filters,
  data,
}: {
  filters: OutreachFilters;
  data: ReturnType<typeof getDashboardData>;
}) {
  return (
    <aside className="border-r border-slate-200 bg-slate-50/80 px-4 py-5">
      <div className="mb-5 flex items-center justify-between border-b border-slate-200 pb-3">
        <h2 className="text-sm font-bold text-slate-950">Filters</h2>
        <a href="/outreach" className="text-xs font-semibold text-slate-500 hover:text-blue-700">Reset</a>
      </div>

      <form className="space-y-4">
        <Select name="status" label="Status" value={filters.status}>
          <option value="">Any</option>
          {visibleStatuses.map((status) => <option key={status} value={status}>{statusLabels[status]}</option>)}
        </Select>
        <Select name="cert" label="Cert" value={filters.cert}>
          <option value="">Any</option>
          {CERT_LEVELS.map((cert) => <option key={cert} value={cert}>{cert}</option>)}
        </Select>
        <Select name="websiteStatus" label="Website" value={filters.websiteStatus}>
          <option value="">Any</option>
          <option value="unchecked">Unchecked</option>
          <option value="live">Live</option>
          <option value="failed">Dead/Failed</option>
        </Select>
        <Select name="state" label="State" value={filters.state}>
          <option value="">Any</option>
          {data.states.map((state) => <option key={state} value={state}>{state}</option>)}
        </Select>
        <Select name="limit" label="Show" value={filters.limit}>
          {[50, 100, 150, 250].map((value) => <option key={value} value={value}>{value}</option>)}
        </Select>
        <button className="h-9 w-full rounded-md bg-slate-950 text-sm font-bold text-white transition hover:bg-slate-800">
          Apply filters
        </button>
      </form>
    </aside>
  );
}

export default async function OutreachPage({ searchParams }: PageProps) {
  if (!isLocalOutreachEnabled()) notFound();

  const params = await searchParams;
  const filters = readFilters(params);
  const data = getDashboardData(filters);
  const returnTo = returnToFrom(filters);
  const uncheckedCount = Math.max(0, data.counts.total - data.counts.enriched);

  return (
    <main className="min-h-screen overflow-hidden bg-[#f6f8fb] text-slate-950">
      <section className="min-w-0">
          <header className="grid h-auto border-b border-slate-200 bg-white lg:h-[72px] lg:grid-cols-[minmax(250px,1fr)_auto]">
            <div className="flex min-w-0 items-center gap-4 px-5 py-4">
              <div>
                <h1 className="text-2xl font-extrabold tracking-tight text-slate-950">PN Outreach</h1>
                <p className="mt-0.5 text-xs font-medium text-slate-500">Founder prospecting workbench</p>
              </div>
              <Pill tone="good">{data.candidates.length} shown</Pill>
            </div>
            <div className="flex flex-wrap items-center gap-3 px-5 pb-4 lg:pb-0">
              <form action={enrichNextBatch}>
                <input type="hidden" name="returnTo" value={returnTo} />
                <input type="hidden" name="limit" value="100" />
                <button className="h-10 rounded-md border border-slate-300 bg-white px-4 text-sm font-bold text-slate-800 transition hover:border-primary hover:text-primary">
                  Enrich next 100
                </button>
              </form>
              <Pill>Unchecked {uncheckedCount}</Pill>
              <Pill tone="good">Live {data.counts.live}</Pill>
              <Pill tone="bad">Dead/Failed {data.counts.failed}</Pill>
            </div>
          </header>

          <div className="grid h-[calc(100vh-72px)] min-h-[680px] grid-cols-[220px_minmax(900px,1fr)] overflow-hidden">
            <FilterRail filters={filters} data={data} />
            <OutreachTable candidates={data.candidates} filters={filters} counts={data.counts} filteredCount={data.filteredCount} />
          </div>
      </section>
    </main>
  );
}
