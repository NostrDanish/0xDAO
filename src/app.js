import { filterDaos, shortenIdentifier, classifyWalletProof } from "./domain.js";
import { scheduleServiceWorkerRegistration } from "./pwa.js";

const demoDaos = [
  { id: "ton-collective", name: "TON Collective", symbol: "TC", chain: "TON", address: "EQB7...demo01", mine: true, lpHolder: true, proposals: 3, description: "Community treasury and ecosystem grants.", status: "Active" },
  { id: "open-builders", name: "Open Builders", symbol: "BUILD", chain: "TON", address: "EQC2...demo02", mine: false, lpHolder: false, proposals: 1, description: "Open-source builders funding public goods.", status: "Active" },
  { id: "privacy-lab", name: "Privacy Lab", symbol: "PRIV", chain: "EVM", address: "0x91...demo03", mine: true, lpHolder: false, proposals: 0, description: "Privacy infrastructure research collective.", status: "Active" }
];

const demoVotes = [
  { title: "Fund the next community grant round", dao: "TON Collective", state: "Active", progress: 68, ends: "Demo deadline: 3 days" },
  { title: "Approve protocol documentation budget", dao: "Open Builders", state: "Active", progress: 42, ends: "Demo deadline: 6 days" },
  { title: "Renew privacy infrastructure support", dao: "Privacy Lab", state: "Passed", progress: 100, ends: "Demo result" }
];

const state = { tab: "home", filter: "all", query: "", selectedDao: null, nostrPubkey: null };
const root = document.querySelector("#app");

function shell(content) {
  return `
    <header class="topbar">
      <a class="brand" href="#" aria-label="0xDAO home"><span class="brand-mark">0x</span><span>DAO</span></a>
      <div class="top-actions"><span class="network-pill"><i></i> Read-only preview</span><div class="avatar" aria-label="Nostr account">N</div></div>
    </header>
    <div class="layout">
      <aside class="sidebar">
        <div class="side-label">WORKSPACE</div>
        <nav class="nav-list" aria-label="Main navigation">
          ${navItem("home","⌂","Overview")}
          ${navItem("daos","◈","DAOs")}
          ${navItem("votes","▤","Proposals")}
          ${navItem("wallets","◇","Wallets")}
        </nav>
        <div class="sidebar-bottom"><div class="privacy-note"><span>◉</span><div><b>Your keys stay yours</b><small>0xDAO never asks for seed phrases or private keys.</small></div></div><small class="version">0xDAO · experimental</small></div>
      </aside>
      <main class="main-content">${content}</main>
    </div>
    <nav class="mobile-nav" aria-label="Mobile navigation">
      ${navItem("home","⌂","Home")}${navItem("daos","◈","DAOs")}${navItem("votes","▤","Votes")}${navItem("wallets","◇","Wallets")}
    </nav>`;
}

function navItem(id, icon, label) {
  return `<button class="nav-item ${state.tab === id ? "active" : ""}" data-tab="${id}"><span class="nav-icon">${icon}</span><span>${label}</span></button>`;
}

function heading(eyebrow, title, sub, action = "") {
  return `<div class="page-heading"><div><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p>${sub}</p></div>${action}</div>`;
}

function homeView() {
  const identity = state.nostrPubkey
    ? `<div class="identity-state"><span class="status-dot"></span><div><b>Nostr signer connected</b><small>${shortenIdentifier(state.nostrPubkey, 8)}</small></div><span class="verified-tag">Public key read</span></div>`
    : `<div class="identity-empty"><div class="identity-symbol">N</div><div><b>Bring your Nostr identity</b><p>Connect through a compatible Nostr signer. No nsec required.</p></div><button class="button button-primary" id="connectNostr">Continue with Nostr <span>↗</span></button></div>`;
  return heading("YOUR GOVERNANCE SPACE","A clearer view of your DAOs.","One Nostr identity. Your wallets. Your governance — with every permission independently verified.")
    + `<section class="hero-panel"><div class="hero-copy"><div class="eyebrow light">WELCOME TO 0xDAO</div><h2>Governance, without the gatekeepers.</h2><p>Explore communities, follow proposals and keep control of every wallet action.</p><div class="hero-chips"><span>◈ Nostr-first</span><span>◇ Non-custodial</span><span>↗ Open ecosystem</span></div></div><div class="hero-orbit"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="orbit-core">0x</div><span class="orbit-node node-a">N</span><span class="orbit-node node-b">TON</span><span class="orbit-node node-c">EVM</span></div></section>
    <section class="section-block"><div class="section-title"><div><div class="eyebrow">IDENTITY</div><h2>Your account</h2></div></div><div class="identity-card">${identity}</div></section>
    <section class="stats-grid"><article class="stat-card"><span>DAOs in preview</span><strong>03</strong><small>Sample data only</small></article><article class="stat-card"><span>Active proposals</span><strong>02</strong><small>Illustrative records</small></article><article class="stat-card"><span>Verified wallets</span><strong>00</strong><small>No wallet proof connected</small></article></section>
    <section class="section-block"><div class="section-title"><div><div class="eyebrow">DISCOVER</div><h2>Explore DAOs</h2></div><button class="text-button" data-tab="daos">View all →</button></div><div class="dao-grid">${demoDaos.slice(0,2).map(daoCard).join("")}</div></section>
    <div class="demo-disclaimer">Preview environment · DAO names, proposals, counts and balances are illustrative and are not live XDAO data.</div>`;
}

function daoCard(dao) {
  return `<button class="dao-card" data-dao="${dao.id}"><div class="dao-card-top"><div class="dao-logo">${dao.symbol.slice(0,1)}</div><span class="chain-tag">${dao.chain}</span></div><h3>${dao.name}</h3><p>${dao.description}</p><div class="dao-card-footer"><span>${dao.proposals} proposals</span><span>Open DAO ↗</span></div></button>`;
}

function daosView() {
  const daos = filterDaos(demoDaos, state.filter, state.query);
  return heading("DISCOVER","DAO directory","Find communities and inspect the roles attached to each wallet.")
    + `<div class="toolbar"><label class="search-box"><span>⌕</span><input id="daoSearch" type="search" placeholder="Search name, address or token" value="${escapeHtml(state.query)}"></label><div class="filter-row">${[["all","All"],["mine","My DAOs"],["lp","LP holder"]].map(([id,label])=>`<button class="filter-chip ${state.filter===id?"selected":""}" data-filter="${id}">${label}</button>`).join("")}</div></div>
    <div class="result-caption">${daos.length} preview DAOs <span>· Sample records, not live data</span></div>
    <div class="dao-grid">${daos.length ? daos.map(daoCard).join("") : '<div class="empty-state">No preview DAOs match that search.</div>'}</div>
    <div class="demo-disclaimer">Live XDAO API integration is not connected. Do not rely on these records for membership, voting eligibility or balances.</div>`;
}

function votesView() {
  return heading("GOVERNANCE","Proposals","Follow decisions across communities. Voting remains disabled until verified wallet authorization is implemented.")
    + `<div class="proposal-list">${demoVotes.map(v=>`<article class="proposal-card"><div class="proposal-top"><span class="chain-tag">${v.dao}</span><span class="state-tag ${v.state.toLowerCase()}">${v.state}</span></div><h3>${v.title}</h3><div class="progress-label"><span>Illustrative progress</span><b>${v.progress}%</b></div><div class="progress-track"><span style="width:${v.progress}%"></span></div><div class="proposal-bottom"><span>${v.ends}</span><span>Read-only preview</span></div></article>`).join("")}</div>
    <div class="demo-disclaimer">Proposal titles, states and progress are demo content. No vote can be submitted from this preview.</div>`;
}

function walletsView() {
  return heading("ACCOUNT SECURITY","Connected wallets","Wallet ownership and DAO permissions are separate from your Nostr identity.")
    + `<section class="wallet-empty"><div class="wallet-illustration">◇</div><h2>No verified wallets yet</h2><p>When wallet connectors are implemented, you will be able to prove control of TON, EVM and Solana wallets independently.</p><div class="wallet-roadmap"><span>TON · TonConnect + TON Proof</span><span>EVM · SIWE</span><span>Solana · SIWS</span></div><button class="button button-disabled" disabled>Wallet connection not yet available</button></section>
    <div class="security-callout"><b>Security rule</b><p>An address typed or pasted into a form is never considered verified. Each wallet must sign a fresh, chain-specific challenge that is checked server-side.</p></div>`;
}

function daoDetail(dao) {
  return `<button class="back-link" id="backDaos">← Back to DAOs</button><div class="detail-heading"><div class="dao-logo large">${dao.symbol.slice(0,1)}</div><div><div class="eyebrow">${dao.chain} · PREVIEW</div><h1>${dao.name}</h1><p>${dao.description}</p></div></div><div class="detail-grid"><article class="detail-card"><span>Contract / DAO address</span><b>${dao.address}</b></article><article class="detail-card"><span>Active proposals</span><b>${dao.proposals}</b></article><article class="detail-card"><span>Your role</span><b>${dao.mine ? "Demo member" : "Not linked"}</b></article><article class="detail-card"><span>LP status</span><b>${dao.lpHolder ? "Demo LP holder" : "Not verified"}</b></article></div><div class="security-callout"><b>Permission source unavailable</b><p>These are illustrative labels. 0xDAO has not queried XDAO or the blockchain, so no membership, GP or LP rights are verified.</p></div>`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}

function render() {
  const content = state.selectedDao
    ? daoDetail(demoDaos.find(d=>d.id===state.selectedDao) ?? demoDaos[0])
    : state.tab === "daos" ? daosView()
    : state.tab === "votes" ? votesView()
    : state.tab === "wallets" ? walletsView()
    : homeView();
  root.innerHTML = shell(content);
  bind();
}

function bind() {
  root.querySelectorAll("[data-tab]").forEach(el => el.addEventListener("click", () => { state.tab = el.dataset.tab; state.selectedDao = null; render(); }));
  root.querySelectorAll("[data-filter]").forEach(el => el.addEventListener("click", () => { state.filter = el.dataset.filter; render(); }));
  root.querySelectorAll("[data-dao]").forEach(el => el.addEventListener("click", () => { state.selectedDao = el.dataset.dao; render(); }));
  root.querySelector("#daoSearch")?.addEventListener("input", (event) => {
    const start = event.target.selectionStart;
    state.query = event.target.value;
    const filtered = filterDaos(demoDaos, state.filter, state.query);
    const grid = root.querySelector(".dao-grid");
    if (grid) grid.innerHTML = filtered.length ? filtered.map(daoCard).join("") : '<div class="empty-state">No preview DAOs match that search.</div>';
    root.querySelector(".result-caption").innerHTML = `${filtered.length} preview DAOs <span>· Sample records, not live data</span>`;
    root.querySelectorAll("[data-dao]").forEach(el => el.addEventListener("click", () => { state.selectedDao=el.dataset.dao; render(); }));
  });
  root.querySelector("#backDaos")?.addEventListener("click", () => { state.selectedDao = null; state.tab = "daos"; render(); });
  root.querySelector("#connectNostr")?.addEventListener("click", connectNostr);
}

async function connectNostr() {
  const button = root.querySelector("#connectNostr");
  if (!window.nostr?.getPublicKey) {
    button.textContent = "No Nostr signer detected";
    button.disabled = true;
    return;
  }
  button.disabled = true;
  button.textContent = "Waiting for signer…";
  try {
    const pubkey = await window.nostr.getPublicKey();
    if (!/^[0-9a-f]{64}$/i.test(pubkey)) throw new Error("Signer returned an invalid public key.");
    state.nostrPubkey = pubkey;
    render();
  } catch (error) {
    button.disabled = false;
    button.textContent = error?.message || "Signer request cancelled";
  }
}

scheduleServiceWorkerRegistration({
  serviceWorker: navigator.serviceWorker,
  protocol: location.protocol,
  onLoad: (callback) => window.addEventListener("load", callback, { once: true })
});

render();
