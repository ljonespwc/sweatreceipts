import { NextResponse } from "next/server";
import { syncGmailPath } from "../../gmail-actions";

export async function POST(request: Request) {
  const redirectTo = await syncGmailPath(await request.formData());
  return NextResponse.redirect(new URL(redirectTo, request.url), 303);
}
