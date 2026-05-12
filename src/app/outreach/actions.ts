"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  assertLocalOutreach,
  getGmailTotals,
  getNextLiveNewCandidateIds,
  getNextUnenriched,
  upsertEnrichment,
} from "@/lib/pn-outreach/db";
import { checkWebsite } from "@/lib/pn-outreach/enrichment";
import { DEFAULT_OUTREACH_EMAIL_TEMPLATE, OUTREACH_EMAIL_TEMPLATES } from "@/lib/pn-outreach/email-templates";
import { createGmailDraftsForAssignments, isGmailAuthError, isGmailConnected, sendNextGmailDrafts, syncTrackedGmailThreads } from "@/lib/pn-outreach/gmail";

function formString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function safeReturnTo(formData: FormData) {
  const returnTo = formString(formData, "returnTo");
  return returnTo.startsWith("/outreach") ? returnTo : "/outreach";
}

function withGmailResult(returnTo: string, params: Record<string, string>) {
  const url = new URL(returnTo, "http://localhost");
  for (const key of ["gmail", "gmailDrafts", "gmailDraftCount", "gmailSent", "gmailSentCount", "gmailSync", "gmailSyncChecked", "gmailSyncSent", "gmailSyncReplied", "gmailSyncTotalSent", "gmailSyncTotalReplied", "gmailSyncDraftsLeft", "gmailError"]) {
    url.searchParams.delete(key);
  }
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }
  return `${url.pathname}?${url.searchParams.toString()}`;
}

export async function enrichNextBatch(formData: FormData) {
  assertLocalOutreach();
  const limit = Math.min(Math.max(Number(formString(formData, "limit") || 100), 1), 250);
  const rows = getNextUnenriched(limit);
  for (const row of rows) {
    const result = await checkWebsite(row.website, 10000);
    upsertEnrichment(row.id, result);
  }
  revalidatePath("/outreach");
  redirect(safeReturnTo(formData));
}

export async function createTodaysGmailDrafts(formData: FormData) {
  assertLocalOutreach();
  const returnTo = safeReturnTo(formData);

  if (!(await isGmailConnected())) {
    redirect(withGmailResult(returnTo, { gmail: "needs_auth" }));
  }

  const ids = getNextLiveNewCandidateIds(60);
  const assignments = ids.map((coachId, index) => ({
    coachId,
    templateKey: OUTREACH_EMAIL_TEMPLATES[index % OUTREACH_EMAIL_TEMPLATES.length]?.key ?? DEFAULT_OUTREACH_EMAIL_TEMPLATE,
  }));

  let result: Awaited<ReturnType<typeof createGmailDraftsForAssignments>>;
  try {
    result = await createGmailDraftsForAssignments(assignments);
  } catch (error) {
    if (isGmailAuthError(error)) {
      redirect(withGmailResult(returnTo, { gmail: "needs_auth" }));
    }
    console.error(error);
    redirect(withGmailResult(returnTo, { gmailError: "draft_failed" }));
  }

  redirect(withGmailResult(returnTo, { gmailDrafts: "created", gmailDraftCount: String(result.created) }));
}

export async function sendNextDrafts(formData: FormData) {
  assertLocalOutreach();
  const returnTo = safeReturnTo(formData);

  if (!(await isGmailConnected())) {
    redirect(withGmailResult(returnTo, { gmail: "needs_auth" }));
  }

  let result: Awaited<ReturnType<typeof sendNextGmailDrafts>>;
  try {
    result = await sendNextGmailDrafts(15);
  } catch (error) {
    if (isGmailAuthError(error)) {
      redirect(withGmailResult(returnTo, { gmail: "needs_auth" }));
    }
    console.error(error);
    redirect(withGmailResult(returnTo, { gmailError: "send_failed" }));
  }

  revalidatePath("/outreach");
  redirect(withGmailResult(returnTo, { gmailSent: "done", gmailSentCount: String(result.sent) }));
}

export async function syncGmail(formData: FormData) {
  assertLocalOutreach();
  const returnTo = safeReturnTo(formData);

  if (!(await isGmailConnected())) {
    redirect(withGmailResult(returnTo, { gmail: "needs_auth" }));
  }

  let result: Awaited<ReturnType<typeof syncTrackedGmailThreads>>;
  try {
    result = await syncTrackedGmailThreads();
  } catch (error) {
    if (isGmailAuthError(error)) {
      redirect(withGmailResult(returnTo, { gmail: "needs_auth" }));
    }
    console.error(error);
    redirect(withGmailResult(returnTo, { gmailError: "sync_failed" }));
  }

  const totals = getGmailTotals();
  revalidatePath("/outreach");
  redirect(withGmailResult(returnTo, {
    gmailSync: "done",
    gmailSyncChecked: String(result.checked),
    gmailSyncSent: String(result.sent),
    gmailSyncReplied: String(result.replied),
    gmailSyncTotalSent: String(totals.sent),
    gmailSyncTotalReplied: String(totals.replied),
    gmailSyncDraftsLeft: String(totals.unsentDrafts),
  }));
}
