import { NextResponse } from "next/server";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { isResultToken } from "@/lib/sweatreceipts-ask/tokens";

type InterestRouteProps = {
  params: Promise<{
    token: string;
  }>;
};

export async function POST(_request: Request, { params }: InterestRouteProps) {
  const { token } = await params;

  if (!isResultToken(token)) {
    return NextResponse.json({ error: "Invalid result link." }, { status: 400 });
  }

  const supabase = createServiceRoleClient();
  const { data: testimonialRequest } = await supabase
    .from("testimonial_requests")
    .select("id")
    .eq("result_token", token)
    .maybeSingle();

  if (!testimonialRequest) {
    return NextResponse.json({ error: "Result not found." }, { status: 404 });
  }

  const { error } = await supabase
    .from("result_interest_requests")
    .upsert(
      { testimonial_request_id: testimonialRequest.id },
      { onConflict: "testimonial_request_id", ignoreDuplicates: true }
    );

  if (error) {
    console.error("[result interest] insert failed:", error);
    return NextResponse.json(
      { error: "Could not record interest." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
