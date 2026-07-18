import Link from "next/link";
import { redirect } from "next/navigation";
import { Header } from "../../components/header";
import { createClient } from "../../lib/supabase/server";

export default async function BriefsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: briefs, error } = await supabase.from("clinical_briefs").select("id, topic, issuing_body, published_at, created_at").order("created_at", { ascending: false });
  return <main><Header email={user.email || "Signed in"} /><h1>Your clinical update briefs</h1><p className="muted">A shared, review-ready workspace for your team.</p>
    <p className="notice"><strong>Clinical review required.</strong> Verify every item against the original guideline and applicable local protocol before changing practice.</p>
    <div className="card"><div className="actions" style={{ justifyContent: "space-between" }}><h2>Recent briefs</h2><Link className="button" href="/briefs/new">Create a brief</Link></div>
      {error ? <p className="error">Unable to load briefs: {error.message}</p> : briefs?.length ? <ul className="list">{briefs.map((brief) => <li key={brief.id}><strong>{brief.topic}</strong><br /><span className="muted">{brief.issuing_body} · {brief.published_at || "Date not recorded"}</span></li>)}</ul> : <p>No briefs yet. Create your first verified clinical update brief.</p>}
    </div></main>;
}
