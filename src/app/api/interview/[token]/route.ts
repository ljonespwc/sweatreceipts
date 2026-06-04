import { NextResponse, type NextRequest } from "next/server";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import type {
  ClientInterviewMessage,
  ClientSafeInterviewRequest,
} from "@/lib/sweatreceipts-ask/interview";
import { isClientInterviewToken } from "@/lib/sweatreceipts-ask/tokens";

type RouteParams = {
  token: string;
};

export async function GET(
  _request: NextRequest,
  context: RouteContext<"/api/interview/[token]">
) {
  const { token } = (await context.params) as RouteParams;

  if (!isClientInterviewToken(token)) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  const supabase = createServiceRoleClient();
  const { data: request, error } = await supabase
    .from("testimonial_requests")
    .select(
      "id, client_token, coach_name, coach_business_name, client_first_name, result_or_win, intro_note, selected_questions, status, archived_at"
    )
    .eq("client_token", token)
    .maybeSingle();

  if (error) {
    console.error("[interview] request lookup failed:", error);
    return NextResponse.json({ error: "Could not load interview." }, { status: 500 });
  }

  if (!request || request.archived_at) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  const { data: session } = await supabase
    .from("client_interview_sessions")
    .select("session_id, status")
    .eq("testimonial_request_id", request.id)
    .in("status", ["active", "completed"])
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  let messages: ClientInterviewMessage[] = [];

  if (session?.session_id) {
    const { data: messageRows, error: messagesError } = await supabase
      .from("client_interview_messages")
      .select("role, message, sequence, created_at")
      .eq("session_id", session.session_id)
      .order("sequence", { ascending: true });

    if (messagesError) {
      console.error("[interview] message lookup failed:", messagesError);
    } else {
      messages = (messageRows || []) as ClientInterviewMessage[];
    }
  }

  const clientRequest: ClientSafeInterviewRequest = {
    client_token: request.client_token,
    coach_name: request.coach_name,
    coach_business_name: request.coach_business_name,
    client_first_name: request.client_first_name,
    result_or_win: request.result_or_win,
    intro_note: request.intro_note,
    selected_questions: request.selected_questions,
    status: request.status,
  };

  return NextResponse.json({
    request: clientRequest,
    session: session || null,
    messages,
  });
}
