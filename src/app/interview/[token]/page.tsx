import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InterviewShell from "@/components/sweatreceipts-ask/interview-shell";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import type {
  ClientInterviewMessage,
  ClientSafeInterviewRequest,
} from "@/lib/sweatreceipts-ask/interview";
import { isClientInterviewToken } from "@/lib/sweatreceipts-ask/tokens";

export const metadata: Metadata = {
  title: "A few quick questions from your coach",
  description:
    "Open this short guided conversation and answer in your own words.",
  openGraph: {
    title: "A few quick questions from your coach",
    description:
      "Open this short guided conversation and answer in your own words.",
    images: [
      {
        url: "/images/client-interview-og.png",
        width: 1200,
        height: 630,
        alt: "A calm guided conversation preview",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "A few quick questions from your coach",
    description:
      "Open this short guided conversation and answer in your own words.",
    images: ["/images/client-interview-og.png"],
  },
};

type InterviewPageProps = {
  params: Promise<{
    token: string;
  }>;
};

export default async function InterviewPage({ params }: InterviewPageProps) {
  const { token } = await params;

  if (!isClientInterviewToken(token)) notFound();

  const supabase = createServiceRoleClient();
  const { data: request } = await supabase
    .from("testimonial_requests")
    .select(
      "id, client_token, coach_name, coach_business_name, client_first_name, result_or_win, intro_note, selected_questions, status, archived_at"
    )
    .eq("client_token", token)
    .maybeSingle();

  if (!request || request.archived_at) notFound();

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
    const { data: messageRows } = await supabase
      .from("client_interview_messages")
      .select("role, message, sequence, created_at")
      .eq("session_id", session.session_id)
      .order("sequence", { ascending: true });

    messages = (messageRows || []) as ClientInterviewMessage[];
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

  return (
    <main className="mesh-blue min-h-screen bg-bg px-6 py-8 md:py-12">
      <InterviewShell
        token={token}
        initialRequest={clientRequest}
        initialMessages={messages}
        hasActiveSession={!!session}
        initialSessionId={session?.session_id || null}
        showDevReset={process.env.NODE_ENV !== "production"}
      />
    </main>
  );
}
