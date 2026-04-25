"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  STATUSES,
  assertLocalOutreach,
  createDailyBatch,
  getCoachWebsite,
  getNextUnenriched,
  updateOutreachState,
  upsertEnrichment,
  type OutreachStatus,
} from "@/lib/pn-outreach/db";
import { checkWebsite } from "@/lib/pn-outreach/enrichment";

function formString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function safeReturnTo(formData: FormData) {
  const returnTo = formString(formData, "returnTo");
  return returnTo.startsWith("/outreach") ? returnTo : "/outreach";
}

function parseCoachId(formData: FormData) {
  const coachId = Number(formString(formData, "coachId"));
  if (!Number.isInteger(coachId) || coachId <= 0) {
    throw new Error("Invalid coach id.");
  }
  return coachId;
}

function parseStatus(value: string): OutreachStatus {
  if (STATUSES.includes(value as OutreachStatus)) return value as OutreachStatus;
  return "new";
}

export async function saveCoachState(formData: FormData) {
  assertLocalOutreach();
  const coachId = parseCoachId(formData);
  const priority = Math.min(Math.max(Number(formString(formData, "priority") || 0), 0), 999);
  updateOutreachState({
    coachId,
    status: parseStatus(formString(formData, "status")),
    priority,
    notes: formString(formData, "notes").trim(),
    skipReason: formString(formData, "skipReason").trim(),
  });
  revalidatePath("/outreach");
  redirect(safeReturnTo(formData));
}

export async function quickSetStatus(formData: FormData) {
  assertLocalOutreach();
  const coachId = parseCoachId(formData);
  updateOutreachState({
    coachId,
    status: parseStatus(formString(formData, "status")),
    priority: Number(formString(formData, "priority") || 0),
    notes: formString(formData, "notes"),
    skipReason: formString(formData, "skipReason"),
  });
  revalidatePath("/outreach");
  redirect(safeReturnTo(formData));
}

export async function enrichCoach(formData: FormData) {
  assertLocalOutreach();
  const coachId = parseCoachId(formData);
  const website = getCoachWebsite(coachId);
  const result = await checkWebsite(website, 10000);
  upsertEnrichment(coachId, result);
  revalidatePath("/outreach");
  redirect(safeReturnTo(formData));
}

export async function enrichNextBatch(formData: FormData) {
  assertLocalOutreach();
  const limit = Math.min(Math.max(Number(formString(formData, "limit") || 10), 1), 50);
  const rows = getNextUnenriched(limit);
  for (const row of rows) {
    const result = await checkWebsite(row.website, 10000);
    upsertEnrichment(row.id, result);
  }
  revalidatePath("/outreach");
  redirect(safeReturnTo(formData));
}

export async function createBatch(formData: FormData) {
  assertLocalOutreach();
  createDailyBatch(50);
  revalidatePath("/outreach");
  redirect(safeReturnTo(formData));
}
