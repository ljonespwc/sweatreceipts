import { NextResponse, type NextRequest } from "next/server";
import { GMAIL_SCOPE, hasGmailConfig } from "@/lib/pn-outreach/gmail";

export const runtime = "nodejs";

function callbackUrl(request: NextRequest) {
  return process.env.GOOGLE_GMAIL_REDIRECT_URI || new URL("/outreach/gmail/callback", request.url).toString();
}

function redirectBack(request: NextRequest, params: Record<string, string>) {
  const url = new URL("/outreach", request.url);
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }
  return NextResponse.redirect(url);
}

export function GET(request: NextRequest) {
  const redirectUri = callbackUrl(request);
  if (!hasGmailConfig(redirectUri)) {
    return redirectBack(request, { gmailError: "missing_config" });
  }

  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.searchParams.set("client_id", process.env.GOOGLE_GMAIL_CLIENT_ID ?? "");
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", GMAIL_SCOPE);
  url.searchParams.set("access_type", "offline");
  url.searchParams.set("prompt", "consent");
  url.searchParams.set("state", "/outreach");

  return NextResponse.redirect(url);
}
