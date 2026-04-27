import { NextResponse, type NextRequest } from "next/server";
import { exchangeGmailCode } from "@/lib/pn-outreach/gmail";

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

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const error = request.nextUrl.searchParams.get("error");

  if (error) return redirectBack(request, { gmailError: "auth_denied" });
  if (!code) return redirectBack(request, { gmailError: "missing_code" });

  try {
    await exchangeGmailCode(code, callbackUrl(request));
    return redirectBack(request, { gmail: "connected" });
  } catch (exchangeError) {
    console.error(exchangeError);
    return redirectBack(request, { gmailError: "auth_failed" });
  }
}
