export type SupabasePublicConfig = {
  url: string;
  publishableKey: string;
};

export type SupabasePublicConfigResult =
  | { ok: true; config: SupabasePublicConfig }
  | { ok: false; reason: "missing" | "invalid" };

export function getSupabasePublicConfig(): SupabasePublicConfigResult {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

  if (!url || !publishableKey) {
    return { ok: false, reason: "missing" };
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(url);
  } catch {
    return { ok: false, reason: "invalid" };
  }

  if (
    parsedUrl.protocol !== "https:" &&
    !(
      parsedUrl.protocol === "http:" &&
      ["localhost", "127.0.0.1", "[::1]"].includes(parsedUrl.hostname)
    )
  ) {
    return { ok: false, reason: "invalid" };
  }

  return { ok: true, config: { url, publishableKey } };
}
