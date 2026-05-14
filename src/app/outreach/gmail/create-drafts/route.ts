import { NextResponse } from "next/server";
import { createTodaysGmailDraftsPath } from "../../gmail-actions";

export async function POST(request: Request) {
  const redirectTo = await createTodaysGmailDraftsPath(await request.formData());
  return NextResponse.redirect(new URL(redirectTo, request.url), 303);
}
