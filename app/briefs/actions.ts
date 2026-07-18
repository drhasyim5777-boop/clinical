"use server";

import { redirect } from "next/navigation";
import { createClient } from "../../lib/supabase/server";

export async function createBrief(formData: FormData) {
  const supabase = await createClient();
  const fields = ["topic", "issuing_body", "published_at", "source_url", "change_summary", "practice_impact", "review_required"] as const;
  const payload = Object.fromEntries(fields.map((field) => [field, String(formData.get(field) || "").trim()]));
  const { error } = await supabase.from("public_update_briefs").insert(payload);
  if (error) redirect(`/briefs/new?error=${encodeURIComponent(error.message)}`);
  redirect("/briefs");
}
