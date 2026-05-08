import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createServiceRoleClient } from "@/lib/supabase/service-role";

type MagicLinkPayload = {
  email?: unknown;
};

function isEmail(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
  );
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as MagicLinkPayload;

  if (!isEmail(body.email)) {
    return NextResponse.json(
      { error: "Enter a valid email address." },
      { status: 400 }
    );
  }

  const email = body.email.trim().toLowerCase();
  const serviceSupabase = createServiceRoleClient();
  const { data: coach, error: coachError } = await serviceSupabase
    .from("coaches")
    .select("id")
    .eq("email", email)
    .eq("access_status", "accepted")
    .maybeSingle();

  if (coachError) {
    console.error("[coach magic link] accepted coach lookup failed:", coachError);
    return NextResponse.json(
      { error: "Could not check coach access." },
      { status: 500 }
    );
  }

  if (!coach) {
    return NextResponse.json({
      ok: true,
      message: "If this email has access, a sign-in link is on the way.",
    });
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
    return NextResponse.json(
      { error: "Could not send the sign-in link." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    ok: true,
    message: "If this email has access, a sign-in link is on the way.",
  });
}
