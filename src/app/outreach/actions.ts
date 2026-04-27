"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  assertLocalOutreach,
  getNextUnenriched,
  upsertEnrichment,
} from "@/lib/pn-outreach/db";
import { checkWebsite } from "@/lib/pn-outreach/enrichment";
import { DEFAULT_OUTREACH_EMAIL_TEMPLATE, getOutreachEmailTemplate } from "@/lib/pn-outreach/email-templates";
import { createGmailDraftsForCoachIds, isGmailConnected, syncTrackedGmailThreads } from "@/lib/pn-outreach/gmail";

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
  for (const key of ["gmail", "gmailDrafts", "gmailDraftCount", "gmailSync", "gmailSyncChecked", "gmailSyncSent", "gmailSyncReplied", "gmailError"]) {
    url.searchParams.delete(key);
  }
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }
  return `${url.pathname}?${url.searchParams.toString()}`;
}

function parseSelectedIds(formData: FormData) {
  try {
    const parsed = JSON.parse(formString(formData, "selectedIds") || "[]");
    if (!Array.isArray(parsed)) return [];
    return [...new Set(parsed.map(Number).filter((id) => Number.isInteger(id) && id > 0))].slice(0, 250);
  } catch {
    return [];
  }
}

function selectedTemplateKey(formData: FormData) {
  return getOutreachEmailTemplate(formString(formData, "templateKey") || DEFAULT_OUTREACH_EMAIL_TEMPLATE).key;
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

export async function createGmailDrafts(formData: FormData) {
  assertLocalOutreach();
  const returnTo = safeReturnTo(formData);
  const selectedIds = parseSelectedIds(formData).slice(0, 50);
  const templateKey = selectedTemplateKey(formData);
  if (!selectedIds.length) {
    redirect(withGmailResult(returnTo, { gmailDrafts: "created", gmailDraftCount: "0" }));
  }

  if (!(await isGmailConnected())) {
    redirect(withGmailResult(returnTo, { gmail: "needs_auth" }));
  }

  let result: Awaited<ReturnType<typeof createGmailDraftsForCoachIds>>;
  try {
    result = await createGmailDraftsForCoachIds(selectedIds, templateKey);
  } catch (error) {
    console.error(error);
    redirect(withGmailResult(returnTo, { gmailError: "draft_failed" }));
  }

  redirect(withGmailResult(returnTo, { gmailDrafts: "created", gmailDraftCount: String(result.created) }));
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
    console.error(error);
    redirect(withGmailResult(returnTo, { gmailError: "sync_failed" }));
  }

  revalidatePath("/outreach");
  redirect(withGmailResult(returnTo, {
    gmailSync: "done",
    gmailSyncChecked: String(result.checked),
    gmailSyncSent: String(result.sent),
    gmailSyncReplied: String(result.replied),
  }));
}
