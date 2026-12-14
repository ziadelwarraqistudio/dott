"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

type Transaction = { id: string; name: string; reference: string; date: string; category: string; status: "Paid" | "Pending" | "Overdue"; amount: number };

const groups = [
  { title: "WORKSPACE", items: [["◫", "Overview"], ["♧", "Clients"], ["▤", "Invoices"], ["↗", "Expenses"]] },
  { title: "INSIGHTS", items: [["⌁", "Reports"], ["▥", "Analytics"]] },
];

const transactions: Transaction[] = [
  { id: "INV-2048", name: "Nile Foods Co.", reference: "Annual bookkeeping", date: "2026-12-14", category: "Services", status: "Paid", amount: 28500 },
  { id: "INV-2047", name: "Cedar Properties", reference: "Quarterly retainer", date: "2026-12-13", category: "Retainer", status: "Pending", amount: 18400 },
  { id: "EXP-0912", name: "Cloudline Hosting", reference: "Infrastructure · monthly", date: "2026-12-12", category: "Software", status: "Paid", amount: -3200 },
  { id: "INV-2046", name: "Atlas Medical Group", reference: "Payroll services", date: "2026-12-11", category: "Services", status: "Overdue", amount: 12750 },
  { id: "EXP-0911", name: "The Workshop", reference: "Team planning session", date: "2026-12-10", category: "Operations", status: "Paid", amount: -4650 },
  { id: "INV-2045", name: "Mosaic Retail", reference: "Monthly accounting", date: "2026-12-09", category: "Retainer", status: "Paid", amount: 22100 },
  { id: "EXP-0910", name: "Delta Office Supply", reference: "Office supplies", date: "2026-12-08", category: "Operations", status: "Pending", amount: -1780 },
  { id: "INV-2044", name: "Greenway Logistics", reference: "Tax preparation", date: "2026-12-06", category: "Services", status: "Paid", amount: 9800 },
];

const chartSeries: Record<string, { labels: string[]; revenue: number[]; expenses: number[]; scale: number; total: string }> = {
  "Last 30 days": { labels: ["Nov 17", "Nov 22", "Nov 27", "Dec 02", "Dec 07", "Dec 12", "Dec 14"], revenue: [34, 39, 32, 52, 48, 67, 74], expenses: [22, 26, 24, 31, 28, 36, 33], scale: 80, total: "EGP 248.6k" },
  "Last 90 days": { labels: ["Sep", "Sep 15", "Oct", "Oct 15", "Nov", "Nov 15", "Dec"], revenue: [108, 117, 102, 145, 135, 162, 188], expenses: [64, 72, 73, 83, 88, 94, 101], scale: 200, total: "EGP 957k" },
  "This year": { labels: ["Jan", "Mar", "May", "Jul", "Sep", "Nov", "Dec"], revenue: [118, 151, 169, 192, 224, 248, 276], expenses: [82, 96, 108, 121, 133, 147, 156], scale: 320, total: "EGP 1.38m" },
};

const money = (amount: number) => new Intl.NumberFormat("en-EG", { style: "currency", currency: "EGP", maximumFractionDigits: 0 }).format(amount);
const csvCell = (value: string | number) => `"${String(value).replaceAll('"', '""')}"`;

function PerformanceChart({ period }: { period: string }) {
  const series = chartSeries[period];
  const points = (values: number[]) => values.map((value, index) => `${28 + index * 114},${144 - value / series.scale * 122}`).join(" ");
  return <div className="performance-chart">
    <div className="chart-scale" aria-hidden="true">{[1, .75, .5, .25].map(part => <span key={part}>EGP {Math.round(series.scale * part)}k</span>)}</div>
    <div className="chart-plot">
      <div className="chart-gridlines" aria-hidden="true"><i/><i/><i/><i/></div>
      <svg viewBox="0 0 740 160" preserveAspectRatio="none" role="img" aria-label={`Sample revenue and expense trend for ${period}`}>
        <defs><linearGradient id="revenueFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#c4a25d" stopOpacity=".2"/><stop offset="1" stopColor="#c4a25d" stopOpacity="0"/></linearGradient></defs>
        <polygon className="chart-area" points={`28,160 ${points(series.revenue)} 740,160`} fill="url(#revenueFill)" />
        <polyline className="chart-line chart-line-revenue" points={points(series.revenue)} />
        <polyline className="chart-line chart-line-expenses" points={points(series.expenses)} />
        {series.revenue.map((value, index) => <circle key={index} className="chart-dot" cx={28 + index * 114} cy={144 - value / series.scale * 122} r="3" />)}
      </svg>
      <div className="chart-labels">{series.labels.map(label => <span key={label}>{label}</span>)}</div>
    </div>
  </div>;
}

export default function DashboardPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [query, setQuery] = useState("");
  const [period, setPeriod] = useState("Last 30 days");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [sortBy, setSortBy] = useState<keyof Transaction>("date");
  const [sortAsc, setSortAsc] = useState(false);
  const [page, setPage] = useState(1);
  const [notice, setNotice] = useState("");
  const [refreshed, setRefreshed] = useState(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setDrawer(false);
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        document.querySelector<HTMLInputElement>(".dashboard-search input")?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredTransactions = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return transactions
      .filter(item => statusFilter === "All statuses" || item.status === statusFilter)
      .filter(item => !needle || `${item.id} ${item.name} ${item.reference} ${item.category} ${item.status}`.toLowerCase().includes(needle))
      .sort((a, b) => {
        const left = a[sortBy]; const right = b[sortBy];
        const compare = typeof left === "number" && typeof right === "number" ? left - right : String(left).localeCompare(String(right));
        return sortAsc ? compare : -compare;
      });
  }, [query, sortAsc, sortBy, statusFilter]);
  const pageSize = 5;
  const pageCount = Math.max(1, Math.ceil(filteredTransactions.length / pageSize));
  const visibleTransactions = filteredTransactions.slice((page - 1) * pageSize, page * pageSize);

  function sort(field: keyof Transaction) {
    if (sortBy === field) setSortAsc(!sortAsc);
    else { setSortBy(field); setSortAsc(field === "name" || field === "category" || field === "status"); }
    setPage(1);
  }
  function exportCsv() {
    const rows = [["Reference", "Client", "Description", "Date", "Category", "Status", "Amount (EGP)"], ...filteredTransactions.map(item => [item.id, item.name, item.reference, item.date, item.category, item.status, item.amount])];
    const csv = rows.map(row => row.map(csvCell).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a"); link.href = url; link.download = "dott-sample-transactions.csv"; link.click(); URL.revokeObjectURL(url);
    setNotice(`Exported ${filteredTransactions.length} sample transactions.`);
  }
  function refreshSample() { setRefreshed(true); setNotice("Sample workspace data is up to date."); window.setTimeout(() => setRefreshed(false), 650); }

  return <div className={`erp-shell${collapsed ? " sidebar-collapsed" : ""}`}>
    {drawer && <button className="drawer-shade" aria-label="Close navigation" onClick={() => setDrawer(false)} />}
    <aside className={`erp-sidebar${drawer ? " drawer-open" : ""}`}>
      <div className="sidebar-brand"><Link className="erp-brand" href="/" aria-label="DOTT home"><Image src="/dott-logo.png" alt="DOTT" width={1120} height={282} priority /></Link></div>
      <button className="workspace-select" onClick={() => setNotice("Workspace switching will be available when accounts are connected.")}><span className="workspace-avatar">D</span><span className="workspace-copy"><b>DOTT Workspace</b><small>Preview workspace</small></span><span className="workspace-caret">⌄</span></button>
      <nav className="erp-nav" aria-label="Workspace navigation">{groups.map(group => <section className="nav-group" key={group.title}><h2>{group.title}</h2>{group.items.map(([icon, label]) => label === "Overview" || label === "Clients" ? <Link href={label === "Overview" ? "/dashboard" : "/dashboard/clients"} onClick={() => setDrawer(false)} className={`erp-nav-link${label === "Overview" ? " active" : ""}`} key={label} aria-current={label === "Overview" ? "page" : undefined}><span className="nav-icon">{icon}</span><span className="nav-label">{label}</span></Link> : <button type="button" onClick={() => setNotice(`${label} is not connected to this sample workspace.`)} className="erp-nav-link" key={label}><span className="nav-icon">{icon}</span><span className="nav-label">{label}</span></button>)}</section>)}</nav>
      <div className="sidebar-bottom"><button className="erp-nav-link" onClick={() => setNotice("Settings will be available when workspace accounts are connected.")}><span className="nav-icon">⚙</span><span className="nav-label">Settings</span></button><div className="sidebar-profile"><div className="profile-avatar">JD</div><div className="profile-meta"><b>Jordan Davis</b><small>Sample profile</small></div></div></div>
    </aside>

    <section className="erp-main-column">
      <header className="erp-topbar"><button className="icon-button sidebar-toggle" aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} title={collapsed ? "Expand navigation" : "Collapse navigation"} onClick={() => setCollapsed(!collapsed)}>{collapsed ? "›" : "‹"}</button><button className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => setDrawer(true)}>☰</button><div className="breadcrumbs"><span>Workspace</span></div><label className="global-search dashboard-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.5 15.5 4.2 4.2"/></svg><input value={query} onChange={event => { setQuery(event.target.value); setPage(1); }} placeholder="Search your workspace" aria-label="Search your workspace"/><kbd>⌘ K</kbd></label><div className="topbar-actions">
         <button className="icon-button notification-button" aria-label="Notifications" onClick={() => setNotice("You have 2 recent updates: a payment received and an invoice awaiting review.")}>♧<i /></button><span className="topbar-divider" /><button className="dashboard-user" aria-label="Jordan Davis, sample profile" onClick={() => setNotice("You are viewing the Jordan Davis sample profile.")}>JD</button>
        
      </div></header>

      <main className="erp-content">
        <div className="page-heading"><div><h1>Dashboard</h1><p className="page-subtitle">A clear overview of your business performance.</p></div><div className="heading-actions"><span className="sample-data-badge"><i/> Preview data</span><button className="outline-button" onClick={refreshSample}><span className={refreshed ? "refreshing" : ""} aria-hidden="true">↻</span><span>Refresh data</span></button></div></div>
        <section className="dashboard-welcome" aria-label="Workspace summary">
          <div className="welcome-copy"><span className="welcome-kicker"><i/> YOUR BUSINESS, IN SYNC</span><h2>Good things are<br/><span>adding up.</span></h2><p>Here’s the whole picture, from the money coming in to the momentum you’re building.</p><button onClick={() => document.getElementById("recent-transactions")?.scrollIntoView({ behavior: "smooth", block: "start" })}>Explore your activity <span>↗</span></button></div>
          <div className="welcome-art" aria-hidden="true"><div className="welcome-orbit orbit-one"/><div className="welcome-orbit orbit-two"/><div className="welcome-disc"><span>D</span><i/><i/><i/><i/><i/><i/><i/><i/></div><div className="welcome-note"><small>NET PROFIT</small><strong>EGP 162,180</strong><span>↗ 18.4% <i>this month</i></span></div><span className="welcome-star star-one">✳</span><span className="welcome-star star-two">✦</span></div>
          <div className="welcome-footer"><span><i/> ALL SYSTEMS SINGING</span><span>YOUR WORKSPACE AT A GLANCE <b>↓</b></span></div>
        </section>
        <section className="kpi-grid" aria-label="Business performance metrics">
          <article className="kpi-card"><div className="kpi-top"><span>Revenue</span><i>↗</i></div><strong>EGP 248,600</strong><small className="kpi-positive">↑ 12.8% <span>vs previous period</span></small><div className="kpi-sparkline spark-revenue" aria-hidden="true"><i/></div></article>
          <article className="kpi-card"><div className="kpi-top"><span>Expenses</span><i>↘</i></div><strong>EGP 86,420</strong><small className="kpi-neutral">↓ 3.2% <span>vs previous period</span></small><div className="kpi-sparkline spark-expenses" aria-hidden="true"><i/></div></article>
          <article className="kpi-card"><div className="kpi-top"><span>Net profit</span><i>=</i></div><strong>EGP 162,180</strong><small className="kpi-positive">↑ 18.4% <span>vs previous period</span></small><div className="kpi-sparkline spark-profit" aria-hidden="true"><i/></div></article>
          <article className="kpi-card"><div className="kpi-top"><span>Outstanding invoices</span><i>▤</i></div><strong>EGP 53,750</strong><small className="kpi-neutral">3 invoices <span>awaiting payment</span></small><div className="invoice-progress"><i/></div></article>
        </section>

        <section className="insight-strip" aria-label="Business insight"><div className="insight-icon">✳</div><div className="insight-copy"><span>YOUR MOMENTUM <i>·</i> THIS MONTH</span><p>Your profit margin is <strong>65.2%</strong> — revenue is up while expenses are down.</p></div><div className="insight-bars" aria-hidden="true">{[24, 39, 30, 54, 46, 72, 58, 86, 68, 100, 78, 92].map((height, index) => <i key={index} style={{ height: `${height}%` }}/>)}</div><button onClick={() => document.getElementById("recent-transactions")?.scrollIntoView({ behavior: "smooth", block: "start" })}>See what’s moving <span>↗</span></button></section>

        <div className="dashboard-grid">
          <section className="panel performance-panel"><div className="panel-heading"><div><h2>Revenue &amp; expenses</h2><p>Cash flow over time</p></div><select value={period} onChange={event => setPeriod(event.target.value)} aria-label="Performance period"><option>Last 30 days</option><option>Last 90 days</option><option>This year</option></select></div><PerformanceChart period={period}/><div className="chart-legend"><span><i className="legend-revenue"/> Revenue</span><span><i className="legend-expenses"/> Expenses</span><span className="chart-total">{chartSeries[period].total} <small>revenue this period</small></span></div></section>
          <section className="panel activity-panel"><div className="panel-heading"><div><h2>Recent activity</h2><p>Latest workspace updates</p></div><button className="text-button" onClick={() => document.getElementById("recent-transactions")?.scrollIntoView({ behavior: "smooth", block: "start" })}>View transactions <span>→</span></button></div><div className="activity-list"><article><i className="activity-dot activity-success">✓</i><div><b>Payment received</b><p>Nile Foods Co. paid invoice INV-2048</p><small>Today, 10:42 AM</small></div><strong>+EGP 28,500</strong></article><article><i className="activity-dot activity-pending">◷</i><div><b>Invoice awaiting payment</b><p>Cedar Properties · INV-2047</p><small>Yesterday, 3:18 PM</small></div><strong>EGP 18,400</strong></article><article><i className="activity-dot activity-info">↗</i><div><b>Expense recorded</b><p>Cloudline Hosting subscription</p><small>Dec 12, 9:06 AM</small></div><strong>−EGP 3,200</strong></article></div></section>
        </div>

          <section className="panel transactions-panel" id="recent-transactions"><div className="panel-heading transactions-heading"><div><h2>Recent transactions</h2><p>Activity across your workspace</p></div><div className="table-tools"><label className="table-search"><span aria-hidden="true">⌕</span><input value={query} onChange={event => { setQuery(event.target.value); setPage(1); }} placeholder="Search transactions" aria-label="Search transactions"/></label><select className="filter-select" value={statusFilter} onChange={event => { setStatusFilter(event.target.value); setPage(1); }} aria-label="Filter by status"><option>All statuses</option><option>Paid</option><option>Pending</option><option>Overdue</option></select><button className="outline-button export-button" onClick={exportCsv}><span aria-hidden="true">↓</span><span>Export</span></button></div></div>
          <div className="table-scroll"><table><thead><tr><th><button onClick={() => sort("name")}>CLIENT <span className="sort-mark">{sortBy === "name" ? (sortAsc ? "↑" : "↓") : "↕"}</span></button></th><th><button onClick={() => sort("date")}>DATE <span className="sort-mark">{sortBy === "date" ? (sortAsc ? "↑" : "↓") : "↕"}</span></button></th><th><button onClick={() => sort("category")}>CATEGORY <span className="sort-mark">{sortBy === "category" ? (sortAsc ? "↑" : "↓") : "↕"}</span></button></th><th><button onClick={() => sort("status")}>STATUS <span className="sort-mark">{sortBy === "status" ? (sortAsc ? "↑" : "↓") : "↕"}</span></button></th><th><button onClick={() => sort("amount")}>AMOUNT <span className="sort-mark">{sortBy === "amount" ? (sortAsc ? "↑" : "↓") : "↕"}</span></button></th><th>REFERENCE</th></tr></thead><tbody>{visibleTransactions.map(item => <tr key={item.id}><td><div className="transaction-client"><span className={`transaction-symbol client-symbol ${item.category.toLowerCase()}`} aria-hidden="true">{item.name.split(/\s+/).filter(Boolean).slice(0, 2).map(word => word[0]).join("").toUpperCase()}</span><span><b>{item.name}</b><small>{item.id}</small></span></div></td><td>{new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(new Date(`${item.date}T12:00:00`))}</td><td>{item.category}</td><td><span className={`status-badge status-${item.status.toLowerCase()}`}><i/>{item.status}</span></td><td className={item.amount < 0 ? "amount-expense" : "amount-income"}>{money(Math.abs(item.amount))}</td><td className="transaction-reference">{item.reference}</td></tr>)}</tbody></table>
            {visibleTransactions.length === 0 && <div className="table-empty"><span className="empty-icon">⌕</span><b>No matching transactions</b><p>Try adjusting your search or status filter.</p><button className="clear-filters" onClick={() => { setQuery(""); setStatusFilter("All statuses"); }}>Clear filters</button></div>}
          </div>
          <div className="table-footer"><span>Showing {filteredTransactions.length ? (page - 1) * pageSize + 1 : 0}–{Math.min(page * pageSize, filteredTransactions.length)} of {filteredTransactions.length} transactions</span><div><button disabled={page <= 1} onClick={() => setPage(page - 1)} aria-label="Previous page">←</button><span>Page {page} of {pageCount}</span><button disabled={page >= pageCount} onClick={() => setPage(page + 1)} aria-label="Next page">→</button></div></div>
        </section>
        <footer className="erp-footer"><span>© 2026 DOTT</span><span>Preview workspace · Illustrative data</span><Link href="/login">Workspace preview</Link></footer>
      </main>
      {notice && <div role="status" className="toast-message">{notice}<button onClick={() => setNotice("")} aria-label="Dismiss">×</button></div>}
    </section>
  </div>;
}


