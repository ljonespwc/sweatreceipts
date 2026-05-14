import { NextResponse } from "next/server";
import { sendNextDraftsPath } from "../../gmail-actions";

export async function POST(request: Request) {
  const redirectTo = await sendNextDraftsPath(await request.formData());
  return NextResponse.redirect(new URL(redirectTo, request.url), 303);
}
