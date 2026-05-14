"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  assertLocalOutreach,
  getNextUnenriched,
  upsertEnrichment,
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
