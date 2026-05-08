import { NextResponse } from "next/server";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { isClientInterviewToken } from "@/lib/sweatreceipts-ask/tokens";

type RouteParams = {
  token: string;
};

export async function POST(
  _request: Request,
  context: RouteContext<"/api/interview/[token]/dev-reset">
) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  const { token } = (await context.params) as RouteParams;

  if (!isClientInterviewToken(token)) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  const supabase = createServiceRoleClient();
  const { data: requestRow, error: requestError } = await supabase
    .from("testimonial_requests")
    .select("id")
    .eq("client_token", token)
    .maybeSingle();

  if (requestError) {
    console.error("[interview dev reset] request lookup failed:", requestError);
    return NextResponse.json(
      { error: "Could not reset demo interview." },
      { status: 500 }
    );
  }

  if (!requestRow) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  const { data: sessions, error: sessionsError } = await supabase
    .from("client_interview_sessions")
    .select("session_id")
    .eq("testimonial_request_id", requestRow.id);

  if (sessionsError) {
    console.error("[interview dev reset] session lookup failed:", sessionsError);
    return NextResponse.json(
      { error: "Could not reset demo interview." },
      { status: 500 }
    );
  }

  const sessionIds = (sessions || []).map((session) => session.session_id);

  if (sessionIds.length > 0) {
    const { error: messagesError } = await supabase
      .from("client_interview_messages")
      .delete()
      .in("session_id", sessionIds);

    if (messagesError) {
      console.error("[interview dev reset] message delete failed:", messagesError);
      return NextResponse.json(
        { error: "Could not reset demo interview." },
        { status: 500 }
      );
    }
  }

  const { error: resultsError } = await supabase
    .from("testimonial_results")
    .delete()
    .eq("testimonial_request_id", requestRow.id);

  if (resultsError) {
    console.error("[interview dev reset] result delete failed:", resultsError);
    return NextResponse.json(
      { error: "Could not reset demo interview." },
      { status: 500 }
    );
  }

  const { error: sessionsDeleteError } = await supabase
    .from("client_interview_sessions")
    .delete()
    .eq("testimonial_request_id", requestRow.id);

  if (sessionsDeleteError) {
    console.error("[interview dev reset] session delete failed:", sessionsDeleteError);
    return NextResponse.json(
      { error: "Could not reset demo interview." },
      { status: 500 }
    );
  }

  const { error: requestUpdateError } = await supabase
    .from("testimonial_requests")
    .update({
      status: "active",
      completed_at: null,
      result_token: null,
      client_consent_acknowledged_at: null,
    })
    .eq("id", requestRow.id);

  if (requestUpdateError) {
    console.error("[interview dev reset] request update failed:", requestUpdateError);
    return NextResponse.json(
      { error: "Could not reset demo interview." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
