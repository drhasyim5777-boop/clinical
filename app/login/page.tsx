import { signIn } from "./actions";

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string; sent?: string }> }) {
  const params = await searchParams;
  return <main><div className="card" style={{ maxWidth: "540px", margin: "72px auto" }}>
    <p className="muted">Clinical Update Brief</p><h1>Sign in securely</h1>
    <p>Use your work email. We’ll send a secure sign-in link.</p>
    {params.error && <p className="error">{params.error}</p>}
    {params.sent ? <p className="notice">Check your email for the secure sign-in link.</p> : <form action={signIn}><label htmlFor="email">Email address</label><input id="email" name="email" type="email" required autoComplete="email" placeholder="you@clinic.com" /><p><button type="submit">Send sign-in link</button></p></form>}
  </div></main>;
}
