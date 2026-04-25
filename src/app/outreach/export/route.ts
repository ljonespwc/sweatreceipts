import { NextResponse } from "next/server";
import { getCandidatesForExport, parseArray, readFilters } from "@/lib/pn-outreach/db";

export const dynamic = "force-dynamic";

function csvEscape(value: unknown) {
  const text = value == null ? "" : String(value);
  return `"${text.replace(/"/g, '""')}"`;
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const filters = readFilters(Object.fromEntries(url.searchParams.entries()));
  const rows = getCandidatesForExport(filters);
  const headers = [
    "coach_id",
    "priority",
    "status",
    "name",
    "business_name",
    "cert_level",
    "state",
    "country",
    "email",
    "website",
    "final_url",
    "page_title",
    "homepage_focus",
    "detected_signals",
    "social_links",
    "booking_links",
    "notes",
    "skip_reason",
    "specialties",
  ];
  const lines = [
    headers.join(","),
    ...rows.map((row) =>
      [
        row.id,
        row.priority,
        row.outreach_status,
        row.name,
        row.business_name,
        row.cert_level,
        row.state,
        row.country,
        row.email,
        row.website,
        row.final_url,
        row.page_title,
        row.homepage_focus,
        parseArray(row.detected_signals).join("; "),
        parseArray(row.social_links).join("; "),
        parseArray(row.booking_links).join("; "),
        row.notes,
        row.skip_reason,
        row.specialties,
      ].map(csvEscape).join(","),
    ),
  ];

  return new NextResponse(`${lines.join("\n")}\n`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="pn-outreach-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
