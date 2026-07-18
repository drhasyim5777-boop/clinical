import Link from "next/link";

export function Header({ email }: { email: string }) {
  return <header className="topbar"><Link className="brand" href="/briefs">Clinical Update Brief</Link><div className="actions"><span className="muted">{email}</span><Link className="button secondary" href="/briefs/new">New brief</Link></div></header>;
}
