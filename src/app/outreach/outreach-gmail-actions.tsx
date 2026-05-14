"use client";

import { type FormEvent } from "react";
import type { DashboardCounts } from "@/lib/pn-outreach/db";

export function OutreachGmailActions({
  counts,
  returnTo,
  isGmailConnected,
  gmailNotice,
}: {
  counts: DashboardCounts;
  returnTo: string;
  isGmailConnected: boolean;
  gmailNotice?: { tone: "good" | "warn" | "bad"; text: string };
}) {
  function confirmGmailSync(event: FormEvent<HTMLFormElement>) {
    const ok = window.confirm("Read tracked Gmail threads to update Sent and Replied status? This only checks threads created from this dashboard.");
    if (!ok) event.preventDefault();
  }

  function confirmTodaysDrafts(event: FormEvent<HTMLFormElement>) {
    if (!isGmailConnected) {
      event.preventDefault();
      return;
    }

    const ok = window.confirm("Create up to 60 Gmail drafts for the next New + Live coaches? This will split the batch evenly across the four email versions. Nothing will be sent.");
    if (!ok) event.preventDefault();
  }

  function confirmSendNextDrafts(event: FormEvent<HTMLFormElement>) {
    if (!isGmailConnected || counts.unsentDrafts <= 0) {
      event.preventDefault();
      return;
    }

    const sendCount = Math.min(15, counts.unsentDrafts);
    const ok = window.confirm(`Send the next ${sendCount} unsent Gmail drafts from your Gmail account? This will actually email those coaches.`);
    if (!ok) event.preventDefault();
  }

  return (
    <div className="flex items-center gap-3 px-4 text-sm text-slate-500">
      {gmailNotice && gmailNotice.text !== "Reconnect Gmail" ? (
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
      {!isGmailConnected ? (
        <a
          href="/outreach/gmail/start"
          className="inline-flex h-9 items-center rounded-md border border-amber-500 bg-amber-50 px-3 text-xs font-bold text-amber-900 transition hover:border-amber-600 hover:bg-amber-100"
        >
          Reconnect Gmail
        </a>
      ) : null}
      <form action="/outreach/gmail/create-drafts" method="post" onSubmit={confirmTodaysDrafts}>
        <input type="hidden" name="returnTo" value={returnTo} />
        <button
          disabled={!isGmailConnected}
          title={isGmailConnected ? "Create up to 60 drafts for the next New + Live coaches, split evenly across the four templates. Nothing will be sent." : "Reconnect Gmail before creating drafts."}
          className="h-9 rounded-md border border-amber-500 bg-amber-50 px-3 text-xs font-bold text-amber-900 transition hover:border-amber-600 hover:bg-amber-100 disabled:border-slate-300 disabled:bg-slate-100 disabled:text-slate-400"
        >
          Create today&apos;s 60 drafts
        </button>
      </form>
      <form action="/outreach/gmail/send-next" method="post" onSubmit={confirmSendNextDrafts}>
        <input type="hidden" name="returnTo" value={returnTo} />
        <button
          disabled={!isGmailConnected || counts.unsentDrafts <= 0}
          title={!isGmailConnected ? "Reconnect Gmail before sending drafts." : counts.unsentDrafts > 0 ? `${counts.unsentDrafts} unsent drafts are waiting. Requires confirmation before sending.` : "No unsent Gmail drafts are waiting."}
          className="h-9 rounded-md border border-blue-600 bg-blue-600 px-3 text-xs font-bold text-white transition hover:border-blue-700 hover:bg-blue-700 disabled:border-slate-300 disabled:bg-slate-100 disabled:text-slate-400"
        >
          Send next {Math.min(15, counts.unsentDrafts)} drafts
        </button>
      </form>
      <form action="/outreach/gmail/sync" method="post" onSubmit={confirmGmailSync}>
        <input type="hidden" name="returnTo" value={returnTo} />
        <button
          disabled={!isGmailConnected}
          title={isGmailConnected ? "Read tracked Gmail threads and update sent/replied status." : "Reconnect Gmail before syncing."}
          className="h-9 rounded-md border border-teal-500 bg-teal-50 px-3 text-xs font-bold text-teal-900 transition hover:border-teal-600 hover:bg-teal-100 disabled:border-slate-300 disabled:bg-slate-100 disabled:text-slate-400"
        >
          Sync Gmail
        </button>
      </form>
    </div>
  );
}
