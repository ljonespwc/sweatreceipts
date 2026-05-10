import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createServiceRoleClient } from "@/lib/supabase/service-role";

type MagicLinkPayload = {
  email?: unknown;
};

const messages = {
  invalidEmail: "Enter a valid email address.",
  notAccepted: "That email has not been approved for coach access yet.",
  sent:
    "Check your email for a secure sign-in link. It may take a minute to arrive.",
  accessCheckFailed: "Could not check coach access.",
  sendFailed: "Could not send the sign-in link.",
};

function isEmail(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
  );
}

async function readEmail(request: NextRequest) {
  const contentType = request.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    const body = (await request.json()) as MagicLinkPayload;
    return {
      email: body.email,
      isFormSubmit: false,
    };
  }

  const formData = await request.formData();
  return {
    email: formData.get("email"),
    isFormSubmit: true,
  };
}

function redirectToLogin(request: NextRequest, params: Record<string, string>) {
  const url = new URL("/coach/login", request.url);
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));
  return NextResponse.redirect(url, 303);
}

export async function POST(request: NextRequest) {
  const { email: rawEmail, isFormSubmit } = await readEmail(request);

  if (!isEmail(rawEmail)) {
    if (isFormSubmit) return redirectToLogin(request, { error: "invalid-email" });

    return NextResponse.json(
      { error: messages.invalidEmail },
      { status: 400 }
    );
  }

  const email = rawEmail.trim().toLowerCase();
  const serviceSupabase = createServiceRoleClient();
  const { data: coach, error: coachError } = await serviceSupabase
    .from("coaches")
    .select("id")
    .eq("email", email)
    .eq("access_status", "accepted")
    .maybeSingle();

  if (coachError) {
    console.error("[coach magic link] accepted coach lookup failed:", coachError);
    if (isFormSubmit) return redirectToLogin(request, { error: "access-check-failed" });

    return NextResponse.json(
      { error: messages.accessCheckFailed },
      { status: 500 }
    );
  }

  if (!coach) {
    if (isFormSubmit) return redirectToLogin(request, { error: "not-accepted" });

    return NextResponse.json(
      { error: messages.notAccepted },
      { status: 403 }
    );
  }

  const requestUrl = new URL(request.url);
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${requestUrl.origin}/auth/callback?next=/coach`,
    },
  });

  if (error) {
    console.error("[coach magic link] signInWithOtp failed:", error);
    if (isFormSubmit) return redirectToLogin(request, { error: "send-failed" });

    return NextResponse.json(
      { error: messages.sendFailed },
      { status: 500 }
    );
  }

  if (isFormSubmit) return redirectToLogin(request, { sent: "1" });

  return NextResponse.json({
    ok: true,
    message: messages.sent,
  });
}
