"use client";

import { useMemo, useState, type FormEvent } from "react";
import type { DashboardCounts, OutreachCandidate, OutreachFilters } from "@/lib/pn-outreach/db";
import { createTodaysGmailDrafts, sendNextDrafts, syncGmail } from "./actions";

const statusLabels: Record<string, string> = {
  new: "New",
  queued: "Queued",
  sent: "Sent",
  replied: "Replied",
  skip: "Skip",
};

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

function safeHost(link: string) {
  try {
    return new URL(link).hostname.replace(/^www\./, "");
  } catch {
    return link.replace(/^https?:\/\//, "").replace(/^www\./, "").split("/")[0];
  }
}

function externalHref(link: string) {
  return /^https?:\/\//i.test(link) ? link : `https://${link}`;
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

type PillTone = "neutral" | "good" | "warn" | "dark" | "bad";

function statusTone(status: OutreachCandidate["outreach_status"]): PillTone {
  return status === "replied"
    ? "good"
    : status === "queued"
      ? "warn"
      : status === "new"
        ? "dark"
        : "neutral";
}

function displayStatus(candidate: OutreachCandidate) {
  if (candidate.gmail_replied_at) return { label: "Replied", tone: "good" as const };
  if (candidate.gmail_sent_at) return { label: "Sent", tone: "good" as const };
  if (candidate.gmail_draft_created_at) return { label: "Drafted", tone: "warn" as const };
  return { label: statusLabels[candidate.outreach_status], tone: statusTone(candidate.outreach_status) };
}

function websiteLabel(candidate: OutreachCandidate) {
  if (!candidate.checked_at) return "Unchecked";
  if (candidate.website_status === "live") return "Live";
  return "Dead/Failed";
}

function websiteTone(candidate: OutreachCandidate): "neutral" | "good" | "bad" {
  if (candidate.website_status === "live") return "good";
  if (!candidate.checked_at) return "neutral";
  return "bad";
}

function statusHref(filters: OutreachFilters, status: string) {
  const params = new URLSearchParams();
  if (status) params.set("status", status);
  if (filters.cert) params.set("cert", filters.cert);
  if (filters.websiteStatus) params.set("websiteStatus", filters.websiteStatus);
  if (filters.state) params.set("state", filters.state);
  params.set("limit", String(filters.limit));
  return `/outreach?${params.toString()}`;
}

function StatusTabs({ filters, counts }: { filters: OutreachFilters; counts: DashboardCounts }) {
  const tabs = [
    ["", "All", counts.total],
    ["new", "New", counts.total - counts.queued - counts.sent - counts.replied - counts.skipped],
    ["sent", "Sent", counts.sent],
    ["replied", "Replied", counts.replied],
  ] as const;

  return (
    <nav className="flex h-full items-stretch overflow-x-auto">
      {tabs.map(([status, label, count]) => {
        const active = (filters.status ?? "") === status;
        return (
          <a
            key={label}
            href={statusHref(filters, status)}
            className={`flex shrink-0 items-center gap-2 border-r border-slate-200 px-4 text-sm font-bold ${
              active ? "bg-blue-50 text-blue-700 shadow-[inset_0_-2px_0_rgb(37_99_235)]" : "text-slate-700 hover:bg-slate-50"
            }`}
          >
            {label}
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{Math.max(0, count)}</span>
          </a>
        );
      })}
    </nav>
  );
}

export function OutreachTable({
  candidates,
  filters,
  counts,
  filteredCount,
  returnTo,
  isGmailConnected,
  gmailNotice,
}: {
  candidates: OutreachCandidate[];
  filters: OutreachFilters;
  counts: DashboardCounts;
  filteredCount: number;
  returnTo: string;
  isGmailConnected: boolean;
  gmailNotice?: { tone: "good" | "warn" | "bad"; text: string };
}) {
  const [selectedIds, setSelectedIds] = useState<Set<number>>(() => new Set());
  const visibleIds = useMemo(() => candidates.map((candidate) => candidate.id), [candidates]);
  const visibleSelectedCount = visibleIds.filter((id) => selectedIds.has(id)).length;
  const allVisibleSelected = visibleIds.length > 0 && visibleSelectedCount === visibleIds.length;

  function toggleCandidate(candidateId: number) {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(candidateId)) {
        next.delete(candidateId);
      } else {
        next.add(candidateId);
      }
      return next;
    });
  }

  function toggleVisible() {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (allVisibleSelected) {
        for (const id of visibleIds) next.delete(id);
      } else {
        for (const id of visibleIds) next.add(id);
      }
      return next;
    });
  }

  function confirmGmailSync(event: FormEvent<HTMLFormElement>) {
    const ok = window.confirm("Read tracked Gmail threads to update Sent and Replied status? This only checks threads created from this dashboard.");
    if (!ok) event.preventDefault();
  }

  function confirmTodaysDrafts(event: FormEvent<HTMLFormElement>) {
    const ok = window.confirm("Create up to 60 Gmail drafts for the next New + Live coaches? This will split the batch evenly across the four email versions. Nothing will be sent.");
    if (!ok) event.preventDefault();
  }

  function confirmSendNextDrafts(event: FormEvent<HTMLFormElement>) {
    if (counts.unsentDrafts <= 0) {
      event.preventDefault();
      return;
    }

    const sendCount = Math.min(15, counts.unsentDrafts);
    const ok = window.confirm(`Send the next ${sendCount} unsent Gmail drafts from your Gmail account? This will actually email those coaches.`);
    if (!ok) event.preventDefault();
  }

  return (
    <section className="min-w-0">
      <div className="flex h-14 items-center justify-between border-b border-slate-200 bg-white">
        <StatusTabs filters={filters} counts={counts} />
        <div className="flex items-center gap-3 px-4 text-sm text-slate-500">
          {gmailNotice ? (
            <span className={`rounded-full border px-2.5 py-1 text-xs font-bold ${
              gmailNotice.tone === "good"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : gmailNotice.tone === "bad"
                  ? "border-red-200 bg-red-50 text-red-700"
                  : "border-amber-200 bg-amber-50 text-amber-800"
            }`}>
              {gmailNotice.text}
            </span>
          ) : null}
          <span>
            Showing <strong className="text-slate-800">{candidates.length}</strong> of <strong className="text-slate-800">{filteredCount}</strong>
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
            {visibleSelectedCount} selected
          </span>
          {isGmailConnected ? (
            <>
              <form action={createTodaysGmailDrafts} onSubmit={confirmTodaysDrafts}>
                <input type="hidden" name="returnTo" value={returnTo} />
                <button
                  title="Create up to 60 drafts for the next New + Live coaches, split evenly across the four templates. Nothing will be sent."
                  className="h-9 rounded-md border border-amber-500 bg-amber-50 px-3 text-xs font-bold text-amber-900 transition hover:border-amber-600 hover:bg-amber-100"
                >
                  Create today&apos;s 60 drafts
                </button>
              </form>
              <form action={sendNextDrafts} onSubmit={confirmSendNextDrafts}>
                <input type="hidden" name="returnTo" value={returnTo} />
                <button
                  disabled={counts.unsentDrafts <= 0}
                  title={counts.unsentDrafts > 0 ? `${counts.unsentDrafts} unsent drafts are waiting. Requires confirmation before sending.` : "No unsent Gmail drafts are waiting."}
                  className="h-9 rounded-md border border-blue-600 bg-blue-600 px-3 text-xs font-bold text-white transition hover:border-blue-700 hover:bg-blue-700 disabled:border-slate-300 disabled:bg-slate-100 disabled:text-slate-400"
                >
                  Send next {Math.min(15, counts.unsentDrafts)} drafts
                </button>
              </form>
              <form action={syncGmail} onSubmit={confirmGmailSync}>
                <input type="hidden" name="returnTo" value={returnTo} />
                <button
                  title="Read tracked Gmail threads and update sent/replied status."
                  className="h-9 rounded-md border border-teal-500 bg-teal-50 px-3 text-xs font-bold text-teal-900 transition hover:border-teal-600 hover:bg-teal-100"
                >
                  Sync Gmail
                </button>
              </form>
            </>
          ) : (
            <a
              href="/outreach/gmail/start"
              className="inline-flex h-9 items-center rounded-md border border-slate-300 bg-white px-3 text-xs font-bold text-slate-800 transition hover:border-blue-500 hover:text-blue-700"
            >
              Connect Gmail
            </a>
          )}
        </div>
      </div>

      {candidates.length ? (
        <div className="min-h-0 overflow-hidden border-r border-slate-200 bg-white">
          <div className="grid grid-cols-[44px_minmax(220px,1.1fr)_minmax(220px,1fr)_72px_150px_minmax(190px,0.9fr)_88px] border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.08em] text-slate-500">
            <span>
              <input
                aria-label="Select all visible rows"
                type="checkbox"
                checked={allVisibleSelected}
                onChange={toggleVisible}
                className="h-4 w-4 rounded border-slate-300"
              />
            </span>
            <span>Coach</span>
            <span>Email</span>
            <span>Cert</span>
            <span>Location</span>
            <span>Website</span>
            <span>Status</span>
          </div>
          <div className="max-h-[calc(100vh-177px)] overflow-y-auto">
            {candidates.map((candidate) => {
              const selected = selectedIds.has(candidate.id);
              const website = candidate.final_url ?? candidate.website;
              const status = displayStatus(candidate);
              return (
                <div
                  id={`coach-${candidate.id}`}
                  key={candidate.id}
                  className={`grid grid-cols-[44px_minmax(220px,1.1fr)_minmax(220px,1fr)_72px_150px_minmax(190px,0.9fr)_88px] items-center border-b border-slate-200 px-4 py-2.5 text-sm transition ${
                    selected ? "bg-blue-50 shadow-[inset_3px_0_0_rgb(37_99_235)]" : "bg-white hover:bg-blue-50/55"
                  }`}
                >
                  <span>
                    <input
                      aria-label={`Select ${candidate.name}`}
                      type="checkbox"
                      checked={selected}
                      onChange={() => toggleCandidate(candidate.id)}
                      className="h-4 w-4 rounded border-slate-300"
                    />
                  </span>
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                      {initials(candidate.name)}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-bold text-slate-950">{candidate.name}</span>
                      <span className="block truncate text-xs text-slate-500">{candidate.business_name || candidate.specialties || "Coach"}</span>
                    </span>
                  </span>
                  <span className="truncate text-xs font-semibold text-slate-700">{candidate.email}</span>
                  <span><Pill tone={candidate.cert_level?.includes("Level 2") ? "good" : "warn"}>{candidate.cert_level?.replace("Level ", "L") ?? "?"}</Pill></span>
                  <span className="text-xs leading-snug text-slate-600">{[candidate.state, candidate.country].filter(Boolean).join(", ") || "Unknown"}</span>
                  <span className="flex min-w-0 items-center gap-2 text-xs text-slate-600">
                    <Pill tone={websiteTone(candidate)}>{websiteLabel(candidate)}</Pill>
                    {website ? (
                      <a href={externalHref(website)} target="_blank" rel="noreferrer" className="truncate font-semibold text-blue-600 hover:text-blue-700">
                        {safeHost(website)}
                      </a>
                    ) : (
                      <span className="truncate">No website</span>
                    )}
                  </span>
                  <span><Pill tone={status.tone}>{status.label}</Pill></span>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="p-10 text-center text-slate-500">No candidates match those filters.</div>
      )}
    </section>
  );
}
