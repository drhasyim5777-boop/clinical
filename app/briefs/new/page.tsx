import Link from "next/link";
import { redirect } from "next/navigation";
import { Header } from "../../../components/header";
import { createClient } from "../../../lib/supabase/server";
import { createBrief } from "../actions";

export default async function NewBriefPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const supabase = await createClient(); const { data: { user } } = await supabase.auth.getUser(); if (!user) redirect("/login");
  const params = await searchParams;
  return <main><Header email={user.email || "Signed in"} /><Link href="/briefs">← Back to briefs</Link><h1 style={{ marginTop: "24px" }}>Create clinical update brief</h1>
    <p className="notice"><strong>Review template only.</strong> Enter verified content from the original guideline. Do not enter identifiable patient information or use this form for patient-specific treatment decisions.</p>
    <form className="card" action={createBrief}>{params.error && <p className="error">{params.error}</p>}<div className="grid">
      <div><label htmlFor="topic">Condition or topic</label><input id="topic" name="topic" required placeholder="e.g. Hypertension management" /></div>
      <div><label htmlFor="published_at">Publication/update date</label><input id="published_at" name="published_at" required placeholder="e.g. July 2026" /></div>
      <div><label htmlFor="issuing_body">Issuing body</label><input id="issuing_body" name="issuing_body" required placeholder="Guideline organisation" /></div>
      <div><label htmlFor="source_url">Primary source URL or citation</label><input id="source_url" name="source_url" type="url" required placeholder="https://" /></div>
      <div className="wide"><label htmlFor="change_summary">Verified change summary</label><textarea id="change_summary" name="change_summary" required /></div>
      <div className="wide"><label htmlFor="practice_impact">Potential practice impact</label><textarea id="practice_impact" name="practice_impact" /></div>
      <div className="wide"><label htmlFor="review_required">Clinical/local review required</label><textarea id="review_required" name="review_required" required /></div>
    </div><p><button type="submit">Save review brief</button></p></form>
  </main>;
}
