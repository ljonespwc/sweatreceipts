import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import {
  getAcceptedCoachForUser,
  getAuthenticatedUser,
} from "@/lib/sweatreceipts-ask/coach-access";

export async function GET() {
  const supabase = await createClient();
  const user = await getAuthenticatedUser(supabase);

  if (!user) {
    return NextResponse.json({ acceptedCoach: false });
  }

  const coach = await getAcceptedCoachForUser(supabase, user);

  return NextResponse.json({ acceptedCoach: Boolean(coach) });
}
