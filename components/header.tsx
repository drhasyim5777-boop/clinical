import Link from "next/link";

export function Header() {
  return <header className="topbar"><Link className="brand" href="/briefs">Clinical Update Brief</Link><div className="actions"><span className="muted">Shared team workspace</span><Link className="button secondary" href="/briefs/new">New brief</Link></div></header>;
}
