import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import {
  getAcceptedCoachForUser,
  getAuthenticatedUser,
} from "@/lib/sweatreceipts-ask/coach-access";
import {
  getProofJob,
  type SweatReceiptsAskQuestion,
} from "@/lib/sweatreceipts-ask/questions";
import { generateClientInterviewToken } from "@/lib/sweatreceipts-ask/tokens";

type CreateRequestPayload = {
  coachName?: unknown;
  coachBusinessName?: unknown;
  clientFirstName?: unknown;
  resultOrWin?: unknown;
  proofJob?: unknown;
  selectedQuestionIds?: unknown;
  introNote?: unknown;
};

function cleanRequiredString(value: unknown) {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function cleanOptionalString(value: unknown) {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function selectedQuestionsFromIds(
  allQuestions: SweatReceiptsAskQuestion[],
  selectedQuestionIds: unknown
) {
  if (!Array.isArray(selectedQuestionIds)) return [];

  const selectedIds = new Set(
    selectedQuestionIds.filter((id): id is string => typeof id === "string")
  );

  return allQuestions.filter((question) => selectedIds.has(question.id));
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const user = await getAuthenticatedUser(supabase);

  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const coach = await getAcceptedCoachForUser(supabase, user);

  if (!coach) {
    return NextResponse.json({ error: "Coach access required." }, { status: 403 });
  }

  const body = (await request.json()) as CreateRequestPayload;
  const coachName = cleanRequiredString(body.coachName);
  const clientFirstName = cleanRequiredString(body.clientFirstName);
  const resultOrWin = cleanRequiredString(body.resultOrWin);
  const proofJobId = cleanRequiredString(body.proofJob);
  const proofJob = proofJobId ? getProofJob(proofJobId) : undefined;

  if (!coachName || !clientFirstName || !resultOrWin || !proofJob) {
    return NextResponse.json(
      { error: "Please complete the required request fields." },
      { status: 400 }
    );
  }

  const selectedQuestions = selectedQuestionsFromIds(
    proofJob.suggestedQuestions,
    body.selectedQuestionIds
  );

  if (selectedQuestions.length < 2) {
    return NextResponse.json(
      { error: "Choose at least two questions." },
      { status: 400 }
    );
  }

  const clientToken = generateClientInterviewToken();
  const { data, error } = await supabase
    .from("testimonial_requests")
    .insert({
      coach_id: coach.id,
      client_token: clientToken,
      proof_job: proofJob.id,
      selected_questions: selectedQuestions,
      coach_name: coachName,
      coach_business_name: cleanOptionalString(body.coachBusinessName),
      client_first_name: clientFirstName,
      result_or_win: resultOrWin,
      intro_note: cleanOptionalString(body.introNote),
      status: "active",
    })
    .select("id, client_token, proof_job, client_first_name, result_or_win, status")
    .single();

  if (error) {
    console.error("[coach request] insert failed:", error);
    return NextResponse.json(
      { error: "Could not create the request." },
      { status: 500 }
    );
  }

  const requestUrl = new URL(request.url);

  return NextResponse.json({
    request: data,
    clientUrl: `${requestUrl.origin}/interview/${clientToken}`,
  });
}
