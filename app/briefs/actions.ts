"use server";

import { redirect } from "next/navigation";
import { createClient } from "../../lib/supabase/server";

export async function createBrief(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: membership } = await supabase.from("team_members").select("team_id").eq("user_id", user.id).limit(1).single();
  if (!membership) redirect("/briefs/new?error=Your%20team%20workspace%20is%20still%20being%20created.%20Please%20try%20again.");
  const fields = ["topic", "issuing_body", "published_at", "source_url", "change_summary", "practice_impact", "review_required"] as const;
  const payload = Object.fromEntries(fields.map((field) => [field, String(formData.get(field) || "").trim()]));
  const { error } = await supabase.from("clinical_briefs").insert({ ...payload, team_id: membership.team_id, created_by: user.id });
  if (error) redirect(`/briefs/new?error=${encodeURIComponent(error.message)}`);
  redirect("/briefs");
}
