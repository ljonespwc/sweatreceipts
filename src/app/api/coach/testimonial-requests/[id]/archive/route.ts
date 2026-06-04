import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import {
  getAcceptedCoachForUser,
  getAuthenticatedUser,
} from "@/lib/sweatreceipts-ask/coach-access";

type RouteParams = {
  id: string;
};

export async function POST(
  _request: NextRequest,
  context: RouteContext<"/api/coach/testimonial-requests/[id]/archive">
) {
  const { id } = (await context.params) as RouteParams;
  const supabase = await createClient();
  const user = await getAuthenticatedUser(supabase);

  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const coach = await getAcceptedCoachForUser(supabase, user);

  if (!coach) {
    return NextResponse.json({ error: "Coach access required." }, { status: 403 });
  }

  const { data: requestRow, error: requestError } = await supabase
    .from("testimonial_requests")
    .select("id, result_token, archived_at")
    .eq("id", id)
    .eq("coach_id", coach.id)
    .maybeSingle();

  if (requestError) {
    console.error("[coach request archive] lookup failed:", requestError);
    return NextResponse.json({ error: "Could not archive request." }, { status: 500 });
  }

  if (!requestRow) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  if (requestRow.result_token) {
    return NextResponse.json(
      { error: "Completed results cannot be archived from the dashboard." },
      { status: 400 }
    );
  }

  if (requestRow.archived_at) {
    return NextResponse.json({ ok: true });
  }

  const { error: updateError } = await supabase
    .from("testimonial_requests")
    .update({ archived_at: new Date().toISOString() })
    .eq("id", id)
    .eq("coach_id", coach.id)
    .is("result_token", null);

  if (updateError) {
    console.error("[coach request archive] update failed:", updateError);
    return NextResponse.json({ error: "Could not archive request." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
