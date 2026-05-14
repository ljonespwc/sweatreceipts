import { revalidatePath } from "next/cache";
import {
  assertLocalOutreach,
  getGmailTotals,
  getNextLiveNewCandidateIds,
} from "@/lib/pn-outreach/db";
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

export function withGmailResult(returnTo: string, params: Record<string, string>) {
  const url = new URL(returnTo, "http://localhost");
  for (const key of ["gmail", "gmailDrafts", "gmailDraftCount", "gmailSent", "gmailSentCount", "gmailSync", "gmailSyncChecked", "gmailSyncSent", "gmailSyncReplied", "gmailSyncTotalSent", "gmailSyncTotalReplied", "gmailSyncDraftsLeft", "gmailError"]) {
    url.searchParams.delete(key);
  }
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }
  return `${url.pathname}?${url.searchParams.toString()}`;
}

export async function createTodaysGmailDraftsPath(formData: FormData) {
  assertLocalOutreach();
  const returnTo = safeReturnTo(formData);

  if (!(await isGmailConnected())) {
    return withGmailResult(returnTo, { gmail: "needs_auth" });
  }

  const ids = getNextLiveNewCandidateIds(60);
  const assignments = ids.map((coachId, index) => ({
    coachId,
    templateKey: OUTREACH_EMAIL_TEMPLATES[index % OUTREACH_EMAIL_TEMPLATES.length]?.key ?? DEFAULT_OUTREACH_EMAIL_TEMPLATE,
  }));

  try {
    const result = await createGmailDraftsForAssignments(assignments);
    return withGmailResult(returnTo, { gmailDrafts: "created", gmailDraftCount: String(result.created) });
  } catch (error) {
    if (isGmailAuthError(error)) {
      return withGmailResult(returnTo, { gmail: "needs_auth" });
    }
    console.error(error);
    return withGmailResult(returnTo, { gmailError: "draft_failed" });
  }
}

export async function sendNextDraftsPath(formData: FormData) {
  assertLocalOutreach();
  const returnTo = safeReturnTo(formData);

  if (!(await isGmailConnected())) {
    return withGmailResult(returnTo, { gmail: "needs_auth" });
  }

  try {
    const result = await sendNextGmailDrafts(15);
    revalidatePath("/outreach");
    return withGmailResult(returnTo, { gmailSent: "done", gmailSentCount: String(result.sent) });
  } catch (error) {
    if (isGmailAuthError(error)) {
      return withGmailResult(returnTo, { gmail: "needs_auth" });
    }
    console.error(error);
    return withGmailResult(returnTo, { gmailError: "send_failed" });
  }
}

export async function syncGmailPath(formData: FormData) {
  assertLocalOutreach();
  const returnTo = safeReturnTo(formData);

  if (!(await isGmailConnected())) {
    return withGmailResult(returnTo, { gmail: "needs_auth" });
  }

  try {
    const result = await syncTrackedGmailThreads();
    const totals = getGmailTotals();
    revalidatePath("/outreach");
    return withGmailResult(returnTo, {
      gmailSync: "done",
      gmailSyncChecked: String(result.checked),
      gmailSyncSent: String(result.sent),
      gmailSyncReplied: String(result.replied),
      gmailSyncTotalSent: String(totals.sent),
      gmailSyncTotalReplied: String(totals.replied),
      gmailSyncDraftsLeft: String(totals.unsentDrafts),
    });
  } catch (error) {
    if (isGmailAuthError(error)) {
      return withGmailResult(returnTo, { gmail: "needs_auth" });
    }
    console.error(error);
    return withGmailResult(returnTo, { gmailError: "sync_failed" });
  }
}
