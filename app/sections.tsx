import Image from "next/image";
import Link from "next/link";

const contact = "mailto:hello@dott.com?subject=Book%20a%20DOTT%20walkthrough";
const transactions = [
  ["Nile Foods Co.", "INV-2048", "Dec 14", "Paid", "EGP 28,500"],
  ["Cedar Properties", "INV-2047", "Dec 13", "Pending", "EGP 18,400"],
  ["Cloudline Hosting", "EXP-0912", "Dec 12", "Paid", "−EGP 3,200"],
];

function Brand({ footer = false }: { footer?: boolean }) {
  return <Link className={`brand${footer ? " footer-brand" : ""}`} href="/#home" aria-label="DOTT home"><Image src="/dott-logo.png" alt="DOTT" width={1120} height={282} /></Link>;
}

function ChartPreview() {
  return <div className="preview-chart-card">
    <div className="preview-panel-heading"><span><b>Revenue &amp; expenses</b><small>Sample workspace · Last 30 days</small></span><span className="preview-select">Last 30 days⌄</span></div>
    <div className="preview-plot"><div className="preview-y-labels"><span>EGP 80k</span><span>EGP 60k</span><span>EGP 40k</span><span>EGP 20k</span></div><div className="preview-plot-lines"><i/><i/><i/><i/><svg viewBox="0 0 700 180" preserveAspectRatio="none" role="img" aria-label="Sample revenue and expenses trend"><path className="preview-area" d="M0 139 L100 129 L200 138 L300 96 L400 106 L500 66 L600 40 L700 27 L700 180 L0 180Z"/><polyline className="preview-revenue-line" points="0,139 100,129 200,138 300,96 400,106 500,66 600,40 700,27"/><polyline className="preview-expense-line" points="0,151 100,144 200,148 300,134 400,139 500,124 600,128 700,132"/></svg></div></div>
    <div className="preview-chart-legend"><span><i className="legend-revenue"/> Revenue</span><span><i className="legend-expenses"/> Expenses</span><b>EGP 248.6k <small>revenue this period</small></b></div>
  </div>;
}

function ProductPreview() {
  return <div className="product-preview" id="product" data-reveal="up" aria-label="DOTT sample dashboard preview">
    <aside className="product-preview-sidebar"><Brand/><span className="preview-workspace"><i>D</i><span><b>DOTT Workspace</b><small>Preview workspace</small></span></span><div className="preview-nav-title">WORKSPACE</div><div className="preview-nav-item is-selected"><i>◫</i> Overview</div><div className="preview-nav-item"><i>♧</i> Clients</div><div className="preview-nav-item"><i>▤</i> Invoices</div><div className="preview-nav-item"><i>↗</i> Expenses</div><div className="preview-nav-title preview-nav-second">INSIGHTS</div><div className="preview-nav-item"><i>⌁</i> Reports</div><div className="preview-nav-item"><i>▥</i> Analytics</div><span className="preview-user"><i>JD</i><span><b>Jordan Davis</b><small>Preview profile</small></span></span></aside>
    <div className="product-preview-main"><div className="preview-topbar"><span>Workspace <i>/</i> <b>Overview</b></span><span>⌕ &nbsp;Search <kbd>⌘ K</kbd></span><i className="preview-user-mini">JD</i></div><div className="preview-content"><div className="preview-page-head"><span><small>BUSINESS OVERVIEW</small><b>Dashboard</b><em>A clear view of your business performance.</em></span><span className="preview-data-badge"><i/> PREVIEW DATA</span></div><div className="preview-kpis"><div><small>Revenue</small><b>EGP 248,600</b><em>↑ 12.8% <span>vs previous period</span></em></div><div><small>Expenses</small><b>EGP 86,420</b><em className="preview-down">↓ 3.2% <span>vs previous period</span></em></div><div><small>Net profit</small><b>EGP 162,180</b><em>↑ 18.4% <span>vs previous period</span></em></div><div><small>Outstanding invoices</small><b>EGP 53,750</b><em className="preview-invoice-note">3 invoices awaiting payment</em></div></div><ChartPreview/><div className="preview-transactions"><b>Recent transactions</b><small>Illustrative records</small><span>Nile Foods Co. <i>Paid</i> <strong>EGP 28,500</strong></span><span>Cedar Properties <i className="is-pending">Pending</i> <strong>EGP 18,400</strong></span></div></div></div>
  </div>;
}

function TransactionPreview() {
  return <div className="story-table" data-reveal="up"><div className="story-table-top"><span><b>Recent transactions</b><small>Sample records · December 2026</small></span><span className="story-search">⌕ &nbsp; Search transactions</span><span className="story-filter">All statuses⌄</span></div><div className="story-table-row story-table-head"><span>CLIENT</span><span>DATE</span><span>STATUS</span><span>AMOUNT</span></div>{transactions.map(row => <div className="story-table-row" key={row[1]}><span><b>{row[0]}</b><small>{row[1]}</small></span><span>{row[2]}</span><span><i className={`preview-status status-${row[3].toLowerCase()}`}>{row[3]}</i></span><b>{row[4]}</b></div>)}<div className="story-table-bottom"><span>Showing 3 of 8 sample transactions</span><span>Page 1 of 2 &nbsp; ← &nbsp; →</span></div></div>;
}

export function HeroSection() {
  return <section className="hero section-shell" data-reveal="up"><div className="hero-copy"><p className="eyebrow"><span/> FINANCE OPERATIONS <b>·</b> DOTT WORKSPACE</p><h1>Finance,<br/><span>in full view.</span></h1><p className="hero-text">Revenue, expenses, invoices, and the activity behind every number — together in one clear workspace.</p><div className="hero-actions"><a className="button button-primary" href={contact}>Book a walkthrough <span>↗</span></a><Link className="button button-quiet" href="/dashboard">Explore the preview <span aria-hidden="true">↗</span></Link></div><p className="hero-audience"><i aria-hidden="true"/> For accounting firms and growing businesses</p></div><ProductPreview/></section>;
}

export function ModuleTicker() {
  const modules = ["Clients", "Invoices", "Expenses", "Reports", "Analytics"];
  const list = (prefix: string) => modules.map(module => <span key={`${prefix}-${module}`}><i/>{module}</span>);
  return <section className="module-ticker" aria-label="DOTT workspace modules"><span className="module-ticker-label">ONE WORKSPACE<br/><b>Five essentials</b></span><div className="module-ticker-window"><div className="module-ticker-track"><div className="module-ticker-run">{list("main")}</div><div className="module-ticker-run" aria-hidden="true">{list("repeat")}</div></div></div></section>;
}

export function ProductSection() {
  return <section className="product-story section-shell" id="product" data-reveal="up"><div className="story-copy"><p className="section-kicker">ONE CLEAR VIEW</p><h2>Know where the month stands.</h2><p>Review revenue, expenses, profit, and outstanding invoices together. Choose a time period and understand how your business is performing.</p><Link className="inline-link" href="/dashboard">Explore the workspace preview <span>→</span></Link></div><ChartPreview/></section>;
}

export function FeaturesSection() {
  return <section className="features-section" id="modules"><div className="features-intro section-shell" data-reveal="up"><p className="section-kicker">BUILT FOR CLARITY</p><h2>From the big picture<br/>to every detail.</h2><p>Move from an at-a-glance overview to the transactions behind it.</p></div><div className="feature-story section-shell"><TransactionPreview/><div className="story-copy" data-reveal="up"><span className="story-index">01 <i/> FINANCIAL ACTIVITY</span><h3>Understand every number.</h3><p>See the client, date, category, status, and amount for each transaction. Search, sort, filter, and export records when you need a closer look.</p><Link className="inline-link" href="/dashboard">Explore the workspace <span>→</span></Link></div></div><div className="workspace-story section-shell" id="teams"><div className="story-copy" data-reveal="up"><span className="story-index">02 <i/> WORKSPACE</span><h3>Keep essential work together.</h3><p>Manage clients, invoices, expenses, reports, and analytics from one consistent workspace.</p><a className="inline-link" href={contact}>Speak with our team <span>↗</span></a></div><div className="module-list" data-reveal="up"><div><span>01</span><b>Clients</b><i>↗</i></div><div><span>02</span><b>Invoices</b><i>↗</i></div><div><span>03</span><b>Expenses</b><i>↗</i></div><div><span>04</span><b>Reports</b><i>↗</i></div><div><span>05</span><b>Analytics</b><i>↗</i></div></div></div></section>;
}

export function CtaSection() {
  return <section className="cta-section section-shell" id="contact" data-reveal="up"><div><p className="section-kicker">LET’S TALK</p><h2>A clearer view<br/>starts here.</h2><p>Tell us about your team and see how DOTT can support your day-to-day finance work.</p><a className="button button-primary" href={contact}>Book a walkthrough <span>↗</span></a></div><div className="cta-aside"><span>01 <i/> Revenue</span><span>02 <i/> Expenses</span><span>03 <i/> Invoices</span><span>04 <i/> Activity</span></div></section>;
}

export function Footer() {
  return <footer className="footer section-shell"><div className="footer-main"><Brand footer/><p>Clear financial operations for growing teams.</p><nav aria-label="Footer navigation"><a href="#product">Product</a><a href="#modules">Features</a><a href="#teams">Solutions</a><a href="#contact">Contact</a><Link href="/login">Workspace</Link></nav></div><div className="footer-bottom"><span>© 2026 DOTT</span><a href="mailto:hello@dott.com">hello@dott.com</a><span>Illustrative sample data is shown.</span></div></footer>;
}
