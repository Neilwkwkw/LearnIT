"use client";

import { createBrowserClient } from "@supabase/ssr";
import { getSupabasePublicConfig } from "@/lib/supabase/config";
import type { Database } from "@/lib/supabase/database.types";

export function createSupabaseBrowserClient() {
  const result = getSupabasePublicConfig();
  if (!result.ok) {
    throw new Error(
      result.reason === "missing"
        ? "Supabase public environment variables are not configured."
        : "Supabase public environment variables are invalid.",
    );
  }

  return createBrowserClient<Database>(
    result.config.url,
    result.config.publishableKey,
  );
}
