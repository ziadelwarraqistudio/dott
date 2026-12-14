import Link from "next/link";

export default function LoginPage() {
  return <main className="login-page">
    <header className="login-header"><Link className="erp-brand" href="/" aria-label="DOTT home"><span className="erp-mark">D</span><span>DOTT</span></Link><Link href="/" className="login-back">Back to website <span aria-hidden="true">↗</span></Link></header>
    <section className="login-panel" aria-labelledby="login-title">
      <div className="login-card">
        <div className="login-card-brand"><span className="erp-mark">D</span></div>
        <p className="page-eyebrow">WORKSPACE PREVIEW</p>
        <h1 id="login-title">Welcome to DOTT</h1>
        <p className="login-intro">Explore a sample view of your business finances.</p>
        <Link className="sign-in-button" href="/dashboard">Open workspace <span aria-hidden="true">→</span></Link>
        <p className="login-help">No sign-in required. This preview uses illustrative sample data.</p>
      </div>
      <p className="login-legal">A clear view of your business finances</p>
    </section>
  </main>;
}
