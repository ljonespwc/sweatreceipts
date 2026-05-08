import type { SupabaseClient, User } from "@supabase/supabase-js";

export type AcceptedCoach = {
  id: string;
  email: string;
  name: string | null;
  business_name: string | null;
  access_status: "accepted" | "revoked";
};

export async function getAuthenticatedUser(supabase: SupabaseClient) {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) return null;
  return user;
}

export async function getAcceptedCoachForUser(
  supabase: SupabaseClient,
  user: User
): Promise<AcceptedCoach | null> {
  if (!user.email) return null;

  const { data, error } = await supabase
    .from("coaches")
    .select("id, email, name, business_name, access_status")
    .eq("email", user.email.trim().toLowerCase())
    .eq("access_status", "accepted")
    .maybeSingle();

  if (error || !data) return null;
  return data as AcceptedCoach;
}
