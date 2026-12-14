"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";

type Client = {
  id: string;
  name: string;
  initials: string;
  industry: string;
  contact: string;
  email: string;
  location: string;
  since: string;
  billed: number;
  outstanding: number;
  status: "Active" | "Needs attention";
  color: string;
};

const seedClients: Client[] = [
  { id: "CL-1048", name: "Nile Foods Co.", initials: "NF", industry: "Food & beverage", contact: "Mariam Hassan", email: "mariam@nilefoods.example", location: "Cairo, Egypt", since: "Mar 2024", billed: 142500, outstanding: 0, status: "Active", color: "mint" },
  { id: "CL-1047", name: "Cedar Properties", initials: "CP", industry: "Real estate", contact: "Omar Khaled", email: "omar@cedar.example", location: "New Cairo, Egypt", since: "Jun 2024", billed: 221800, outstanding: 18400, status: "Needs attention", color: "lavender" },
  { id: "CL-1046", name: "Atlas Medical Group", initials: "AM", industry: "Healthcare", contact: "Nour El-Sayed", email: "nour@atlasmedical.example", location: "Giza, Egypt", since: "Aug 2024", billed: 96750, outstanding: 12750, status: "Needs attention", color: "peach" },
  { id: "CL-1045", name: "Mosaic Retail", initials: "MR", industry: "Retail", contact: "Salma Youssef", email: "salma@mosaic.example", location: "Cairo, Egypt", since: "Oct 2024", billed: 188400, outstanding: 0, status: "Active", color: "blue" },
  { id: "CL-1044", name: "Greenway Logistics", initials: "GL", industry: "Logistics", contact: "Tarek Amin", email: "tarek@greenway.example", location: "Alexandria, Egypt", since: "Jan 2025", billed: 76400, outstanding: 22600, status: "Needs attention", color: "lime" },
  { id: "CL-1043", name: "The Workshop", initials: "TW", industry: "Professional services", contact: "Layla Farouk", email: "layla@theworkshop.example", location: "Cairo, Egypt", since: "Feb 2025", billed: 53500, outstanding: 0, status: "Active", color: "rose" },
  { id: "CL-1042", name: "Delta Office Supply", initials: "DO", industry: "Office & supplies", contact: "Karim Adel", email: "karim@deltaoffice.example", location: "Giza, Egypt", since: "May 2025", billed: 31900, outstanding: 0, status: "Active", color: "yellow" },
  { id: "CL-1041", name: "Cloudline Hosting", initials: "CH", industry: "Technology", contact: "Hana Mostafa", email: "hana@cloudline.example", location: "Cairo, Egypt", since: "Sep 2025", billed: 42800, outstanding: 0, status: "Active", color: "aqua" },
];

const money = (value: number) => new Intl.NumberFormat("en-EG", { style: "currency", currency: "EGP", maximumFractionDigits: 0 }).format(value);
const csvCell = (value: string | number) => `"${String(value).replaceAll('"', '""')}"`;

export default function ClientsPage() {
  const [clients, setClients] = useState(seedClients);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All clients");
  const [sort, setSort] = useState<"name" | "billed" | "outstanding">("name");
  const [sortAsc, setSortAsc] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [selected, setSelected] = useState<Client | null>(null);
  const [notice, setNotice] = useState("");
  const [mobileNav, setMobileNav] = useState(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") { setFormOpen(false); setSelected(null); setMobileNav(false); }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        document.querySelector<HTMLInputElement>(".clients-search input")?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const visibleClients = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return clients
      .filter(client => filter === "All clients" || (filter === "Active" ? client.status === "Active" : client.status === "Needs attention"))
      .filter(client => !needle || `${client.name} ${client.industry} ${client.contact} ${client.email} ${client.location}`.toLowerCase().includes(needle))
      .sort((a, b) => {
        const comparison = sort === "name" ? a.name.localeCompare(b.name) : a[sort] - b[sort];
        return sortAsc ? comparison : -comparison;
      });
  }, [clients, filter, query, sort, sortAsc]);

  function selectSort(field: "name" | "billed" | "outstanding") {
    if (sort === field) setSortAsc(value => !value);
    else { setSort(field); setSortAsc(field === "name"); }
  }

  function exportClients() {
    const rows = [["Client ID", "Client", "Industry", "Contact", "Email", "Location", "Client since", "Total billed (EGP)", "Outstanding (EGP)", "Status"], ...visibleClients.map(client => [client.id, client.name, client.industry, client.contact, client.email, client.location, client.since, client.billed, client.outstanding, client.status])];
    const url = URL.createObjectURL(new Blob([rows.map(row => row.map(csvCell).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a"); link.href = url; link.download = "dott-clients.csv"; link.click(); URL.revokeObjectURL(url);
    setNotice(`Exported ${visibleClients.length} clients.`);
  }

  function addClient(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const contact = String(data.get("contact") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const industry = String(data.get("industry") ?? "Professional services");
    if (!name || !contact || !email) return;
    const initials = name.split(/\s+/).slice(0, 2).map(word => word[0]).join("").toUpperCase();
    setClients(current => [{ id: `CL-${1050 + current.length}`, name, initials, industry, contact, email, location: "Cairo, Egypt", since: "Today", billed: 0, outstanding: 0, status: "Active", color: "mint" }, ...current]);
    setFilter("All clients"); setQuery(""); setFormOpen(false); setNotice(`${name} has been added to your clients.`);
  }

  const sidebar = <>
    <div className="sidebar-brand"><Link className="erp-brand" href="/" aria-label="DOTT home"><Image src="/dott-logo.png" alt="DOTT" width={1120} height={282} priority /></Link></div>
    <button className="workspace-select" onClick={() => setNotice("Workspace switching will be available when accounts are connected.")}><span className="workspace-avatar">D</span><span className="workspace-copy"><b>DOTT Workspace</b><small>Preview workspace</small></span><span className="workspace-caret">⌄</span></button>
    <nav className="erp-nav" aria-label="Workspace navigation">
      <section className="nav-group"><h2>WORKSPACE</h2><Link className="erp-nav-link" href="/dashboard"><span className="nav-icon">◫</span><span className="nav-label">Overview</span></Link><Link className="erp-nav-link active" href="/dashboard/clients" aria-current="page"><span className="nav-icon">♧</span><span className="nav-label">Clients</span></Link><button className="erp-nav-link" onClick={() => setNotice("Invoices are coming soon.")}><span className="nav-icon">▤</span><span className="nav-label">Invoices</span></button><button className="erp-nav-link" onClick={() => setNotice("Expenses are coming soon.")}><span className="nav-icon">↗</span><span className="nav-label">Expenses</span></button></section>
      <section className="nav-group"><h2>INSIGHTS</h2><button className="erp-nav-link" onClick={() => setNotice("Reports are coming soon.")}><span className="nav-icon">⌁</span><span className="nav-label">Reports</span></button><button className="erp-nav-link" onClick={() => setNotice("Analytics are coming soon.")}><span className="nav-icon">▥</span><span className="nav-label">Analytics</span></button></section>
    </nav>
    <div className="sidebar-bottom"><button className="erp-nav-link" onClick={() => setNotice("Settings are coming soon.")}><span className="nav-icon">⚙</span><span className="nav-label">Settings</span></button><div className="sidebar-profile"><div className="profile-avatar">JD</div><div className="profile-meta"><b>Jordan Davis</b><small>Sample profile</small></div></div></div>
  </>;

  return <div className="erp-shell clients-shell">
    {mobileNav && <button className="drawer-shade" aria-label="Close navigation" onClick={() => setMobileNav(false)} />}
    <aside className={`erp-sidebar${mobileNav ? " drawer-open" : ""}`}>{sidebar}</aside>
    <section className="erp-main-column">
      <header className="erp-topbar clients-topbar"><button className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => setMobileNav(true)}>☰</button><div className="breadcrumbs"><Link href="/dashboard">Workspace</Link><span>/</span><strong>Clients</strong></div><label className="global-search dashboard-search clients-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.5 15.5 4.2 4.2"/></svg><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search clients or contacts" aria-label="Search clients and contacts"/><kbd>⌘ K</kbd></label><div className="topbar-actions"><button className="icon-button notification-button" aria-label="Notifications" onClick={() => setNotice("You have 2 recent updates: a payment received and an invoice awaiting review.")}>♧<i /></button><span className="topbar-divider"/><button className="dashboard-user" aria-label="Jordan Davis, sample profile" onClick={() => setNotice("You are viewing the Jordan Davis sample profile.")}>JD</button></div></header>
      <main className="erp-content clients-content">
        <div className="clients-breadcrumb-kicker"><span>YOUR BUSINESS, IN SYNC</span><i/> RELATIONSHIPS</div>
        <div className="page-heading clients-page-heading"><div><h1>Your clients</h1><p className="page-subtitle">The people behind the progress. All in one place.</p></div><div className="heading-actions"><span className="sample-data-badge"><i/> Preview data</span><button className="outline-button clients-export" onClick={exportClients}><span>↓</span><span>Export</span></button><button className="clients-add-button" onClick={() => setFormOpen(true)}><span>＋</span> Add client</button></div></div>

        <section className="clients-hero" aria-label="Client portfolio overview"><div className="clients-hero-copy"><span><i/> THE PEOPLE BEHIND YOUR BUSINESS</span><h2>Good work starts<br/>with <em>good people.</em></h2><p>Keep every relationship close, every follow-up on time, and every detail right where it belongs.</p><button onClick={() => setFormOpen(true)}>Meet someone new <b>＋</b></button></div><div className="clients-hero-art" aria-hidden="true"><div className="client-orbit client-orbit-a"/><div className="client-orbit client-orbit-b"/><div className="client-faces"><span className="client-face face-a">NF</span><span className="client-face face-b">CP</span><span className="client-face face-c">AM</span><span className="client-face face-d">MR</span><span className="client-face face-e">+</span></div><div className="clients-hero-note"><small>RELATIONSHIPS GROWING</small><strong>{clients.length} brilliant businesses</strong><span><i/> Your community is thriving</span></div><span className="client-spark spark-a">✳</span><span className="client-spark spark-b">✦</span></div><div className="clients-hero-foot"><span><i/> {clients.length} CLIENT RELATIONSHIPS</span><span>BUILT ON GOOD WORK <b>✳</b></span></div></section>

        <section className="client-metrics" aria-label="Client portfolio metrics"><article><span className="metric-label"><i className="metric-dot dot-green"/> TOTAL CLIENTS</span><strong>{clients.length.toString().padStart(2, "0")}</strong><small><b>+1</b> relationship starts here</small><span className="metric-ornament clients-ornament">✳</span></article><article><span className="metric-label"><i className="metric-dot dot-blue"/> TOTAL BILLED</span><strong>{money(clients.reduce((sum, client) => sum + client.billed, 0))}</strong><small>Across your client portfolio</small><span className="metric-mini-chart"><i/><i/><i/><i/><i/><i/><i/></span></article><article><span className="metric-label"><i className="metric-dot dot-orange"/> OUTSTANDING</span><strong>{money(clients.reduce((sum, client) => sum + client.outstanding, 0))}</strong><small>Across {clients.filter(client => client.outstanding > 0).length} open invoices</small><span className="metric-ornament">◷</span></article><article className="metric-attention"><span className="metric-label"><i className="metric-dot dot-purple"/> NEEDS A FOLLOW-UP</span><strong>{clients.filter(client => client.status === "Needs attention").length.toString().padStart(2, "0")}</strong><small>Clients with open balances</small><span className="attention-pulse"/></article></section>

        <section className="panel clients-directory" aria-label="Client directory"><div className="directory-heading"><div><span className="directory-eyebrow">YOUR PEOPLE</span><h2>The directory <span>{visibleClients.length}</span></h2><p>A little more personal. A lot more organized.</p></div><div className="directory-art" aria-hidden="true"><span>✳</span><i/><i/><i/><i/><i/></div></div><div className="directory-controls"><div className="client-tabs" role="tablist" aria-label="Filter clients">{["All clients", "Active", "Needs attention"].map(tab => <button key={tab} role="tab" aria-selected={filter === tab} className={filter === tab ? "selected" : ""} onClick={() => setFilter(tab)}>{tab}{tab === "Needs attention" && <i>{clients.filter(client => client.status === "Needs attention").length}</i>}</button>)}</div><span className="directory-count">Showing <b>{visibleClients.length}</b> {visibleClients.length === 1 ? "relationship" : "relationships"}</span></div>
          <div className="client-table-wrap"><table className="client-table"><thead><tr><th><button onClick={() => selectSort("name")}>CLIENT <span>{sort === "name" ? (sortAsc ? "↑" : "↓") : "↕"}</span></button></th><th>INDUSTRY</th><th>STATUS</th><th><button onClick={() => selectSort("billed")}>TOTAL BILLED <span>{sort === "billed" ? (sortAsc ? "↑" : "↓") : "↕"}</span></button></th><th><button onClick={() => selectSort("outstanding")}>OUTSTANDING <span>{sort === "outstanding" ? (sortAsc ? "↑" : "↓") : "↕"}</span></button></th><th>CLIENT SINCE</th><th/></tr></thead><tbody>{visibleClients.map(client => <tr key={client.id} onClick={() => setSelected(client)}><td><div className="directory-client"><span className={`directory-avatar ${client.color}`}>{client.initials}</span><span><b>{client.name}</b><small>{client.contact} · {client.id}</small></span></div></td><td><span className="industry-pill">{client.industry}</span></td><td><span className={`client-status ${client.status === "Active" ? "client-active" : "client-attention"}`}><i/>{client.status}</span></td><td className="billed-value">{money(client.billed)}</td><td className={client.outstanding ? "outstanding-value" : "settled-value"}>{client.outstanding ? money(client.outstanding) : "—"}</td><td className="since-value">{client.since}</td><td><button className="client-row-open" aria-label={`View ${client.name}`} onClick={event => { event.stopPropagation(); setSelected(client); }}>↗</button></td></tr>)}</tbody></table>{visibleClients.length === 0 && <div className="clients-empty"><span>⌕</span><b>No clients found just yet</b><p>Try a different search or add someone new to your circle.</p><button onClick={() => { setQuery(""); setFilter("All clients"); }}>Clear filters</button></div>}</div>
          <div className="directory-footer"><span>Thoughtful work, stronger relationships.</span><span>{visibleClients.length} of {clients.length} clients</span></div>
        </section>
        <footer className="erp-footer"><span>© 2026 DOTT</span><span>Preview workspace · Illustrative data</span><Link href="/login">Workspace preview</Link></footer>
      </main>
      {formOpen && <div className="client-modal-shade" onMouseDown={event => { if (event.target === event.currentTarget) setFormOpen(false); }}><section className="client-modal" role="dialog" aria-modal="true" aria-labelledby="client-modal-title"><button className="client-modal-close" onClick={() => setFormOpen(false)} aria-label="Close">×</button><span className="modal-kicker">A NEW CHAPTER</span><h2 id="client-modal-title">Let’s make it official.</h2><p>Add someone new to your corner of the world.</p><form onSubmit={addClient}><label>Business name<input name="name" required placeholder="e.g. Brightside Studio" autoFocus/></label><label>Industry<select name="industry"><option>Professional services</option><option>Food &amp; beverage</option><option>Real estate</option><option>Healthcare</option><option>Retail</option><option>Technology</option><option>Other</option></select></label><div className="client-form-row"><label>Primary contact<input name="contact" required placeholder="Full name"/></label><label>Email address<input name="email" type="email" required placeholder="name@company.com"/></label></div><div className="client-form-actions"><button type="button" className="outline-button" onClick={() => setFormOpen(false)}>Maybe later</button><button className="clients-add-button" type="submit">Add to your clients <span>↗</span></button></div></form></section></div>}
      {selected && <div className="client-modal-shade" onMouseDown={event => { if (event.target === event.currentTarget) setSelected(null); }}><aside className="client-detail" role="dialog" aria-modal="true" aria-labelledby="client-detail-title"><button className="client-modal-close" onClick={() => setSelected(null)} aria-label="Close">×</button><span className={`directory-avatar detail-avatar ${selected.color}`}>{selected.initials}</span><span className="modal-kicker">CLIENT SINCE {selected.since.toUpperCase()}</span><h2 id="client-detail-title">{selected.name}</h2><span className="industry-pill">{selected.industry}</span><div className="detail-status"><span className={`client-status ${selected.status === "Active" ? "client-active" : "client-attention"}`}><i/>{selected.status}</span><span>{selected.id}</span></div><div className="detail-contact"><span>YOUR CONTACT</span><b>{selected.contact}</b><a href={`mailto:${selected.email}`}>{selected.email}</a><small>{selected.location}</small></div><div className="detail-finances"><div><span>Total billed</span><b>{money(selected.billed)}</b></div><div><span>Outstanding</span><b className={selected.outstanding ? "outstanding-value" : "settled-value"}>{selected.outstanding ? money(selected.outstanding) : "All settled"}</b></div></div><button className="detail-mail" onClick={() => { window.location.href = `mailto:${selected.email}`; }}>Send a note <span>↗</span></button><p className="detail-preview-note">Illustrative client details for your preview workspace.</p></aside></div>}
      {notice && <div role="status" className="toast-message">{notice}<button onClick={() => setNotice("")} aria-label="Dismiss">×</button></div>}
    </section>
  </div>;
}
