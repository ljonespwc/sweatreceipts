"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

export default function CoachAuthHashHandler() {
  useEffect(() => {
    const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const accessToken = hashParams.get("access_token");
    const refreshToken = hashParams.get("refresh_token");

    if (!accessToken || !refreshToken) return;

    const supabase = createClient();

    supabase.auth
      .setSession({
        access_token: accessToken,
        refresh_token: refreshToken,
      })
      .then(({ error }) => {
        window.history.replaceState(null, "", window.location.pathname);

        if (error) {
          console.error("[coach auth] could not set hash session:", error);
          return;
        }

        window.location.assign("/coach");
      });
  }, []);

  return null;
}
