import { createClient } from "@supabase/supabase-js";

const DEFAULT_SUPABASE_URL = "https://heeswcoxfkpriaugnnhb.supabase.co";
const DEFAULT_SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_RiFW58rm4teQmTnkkykLvA_8bzdkqvo";

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || DEFAULT_SUPABASE_URL;
const supabasePublishableKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  DEFAULT_SUPABASE_PUBLISHABLE_KEY;

export const isSupabaseConfigured = Boolean(
  supabaseUrl && supabasePublishableKey
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabasePublishableKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    })
  : null;

/**
 * Save a website inquiry or trial booking to the Supabase `inquiries` table.
 * Note: `.select()` is intentionally omitted because public visitors only have
 * INSERT permission and cannot read submitted customer records.
 */
export async function submitInquiry({
  name,
  phone,
  email = null,
  practice,
  batch = "Flexible",
  message = null,
  source = "booking_form",
}) {
  if (!supabase) {
    throw new Error("Supabase is not configured. Check your environment variables.");
  }

  const payload = {
    full_name: name.trim(),
    phone: phone.trim(),
    email: email ? email.trim() : null,
    preferred_practice: practice.trim(),
    preferred_batch: batch,
    message: message ? message.trim() : null,
    source,
  };

  const { error } = await supabase.from("inquiries").insert(payload);

  if (error) {
    throw error;
  }

  return { ok: true };
}
