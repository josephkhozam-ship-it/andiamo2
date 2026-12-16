{
/* ================= utilities ================= */
const $ = s => document.querySelector(s);
const app = $("#app");
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rnd = a => a[Math.floor(Math.random() * a.length)];
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const uniqBy = (a, f) => { const s = new Set(); return a.filter(x => { const k = f(x); if (s.has(k)) return false; s.add(k); return true; }); };
const norm = s => String(s).toLowerCase().replace(/[’`´]/g, "'").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9' ]+/g, " ").replace(/'/g, " ").replace(/\s+/g, " ").trim();
const plain = s => String(s).toLowerCase().replace(/[’`´]/g, "'").replace(/[^\p{L}\p{N}' ]+/gu, " ").replace(/\s+/g, " ").trim();
function lev(a, b) { const m = a.length, n = b.length; if (!m) return n; if (!n) return m; let p = Array.from({ length: n + 1 }, (_, i) => i); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; }
const rich = s => esc(s).replace(/\{\{(.+?)\}\}/g, (_, t) => `<span class="it tap" data-say="${t}">${t}</span>`).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const I = s => `<span class="it">${esc(s)}</span>`;
const SPK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9.5 9.5 0 0 1 0 14"/></svg>`;
const spk = t => "";
const fmt = n => n.toLocaleString("ar-EG");
function toast(m) { const t = document.createElement("div"); t.className = "toast"; t.textContent = m; document.body.appendChild(t); setTimeout(() => t.remove(), 2800); }
const stripHTML = h => { const d = document.createElement("div"); d.innerHTML = h; d.querySelectorAll("button.spk").forEach(b => b.remove()); return d.textContent.replace(/\s+/g, " ").trim(); };

/* ================= state: event log (every change is an immutable event) ================= */
const CFG = window.ANDIAMO_CONFIG || {};
const fresh = () => ({ v: 3, s: {}, n: {}, notes: [], streak: { d: "", n: 0 }, stats: { a: 0, c: 0 }, set: { goal: 60 }, days: {}, sk: {}, alerts: {}, placed: 0, rt: {}, last: null, err: {}, conf: {}, wd: {}, ms: {}, boss: [], gstat: {}, ses: [], errOk: {}, cu: {}, lx: {}, ls: {}, lbad: {}, pa: {} });
let P = fresh();
const rid = n => { const a = new Uint8Array(n); crypto.getRandomValues(a); return Array.from(a, b => "abcdefghijkmnpqrstuvwxyz23456789"[b % 32]).join(""); };
const LSK = { key: "andiamo2.key", dev: "andiamo2.dev", ev: "andiamo2.ev", meta: "andiamo2.meta" };
/* v2 reads the old app's progress (same site) READ-ONLY and never writes to it */
const OLDLSK = { key: "andiamo.key", ev: "andiamo.ev" };
const COLN = "u2", COLO = "u";
let OLDIDS = new Set();
const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } };
const URLK = new URLSearchParams(location.search).get("k");
let SKEY = (URLK && URLK.length >= 24 ? URLK : null) || lsGet(LSK.key) || lsGet(OLDLSK.key);
if (!SKEY) SKEY = rid(32);
lsSet(LSK.key, SKEY);
let DEV = lsGet(LSK.dev); if (!DEV) { DEV = rid(6); lsSet(LSK.dev, DEV); }
let EV = [], EVIDS = new Set(), META = { seq: 0, pull: 0, pullO: 0, up: [], seen: [], lastSync: 0, heal: 0 };
let UPQ = new Set(), SEEN = new Set();
const evCmp = (a, b) => a[1] - b[1] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0);
const evKey = e => { const [d, s] = e[0].split("."); return d + "." + String(parseInt(s, 36)).padStart(9, "0"); };
let NOWT = null;
const nowM = () => NOWT != null ? NOWT : Math.floor(Date.now() / 60000);
const curDate = () => NOWT != null ? new Date(NOWT * 60000) : new Date();
const DAY = 1440;
const INT = [0, 1, 2, 4, 7, 14, 30, 60];
const dstr = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
/* a "study day" starts at 4 AM, so studying past midnight still counts as the same day */
const DAYH = 4;
const studyDate = () => new Date(curDate().getTime() - DAYH * 3600000);
const today = () => dstr(studyDate());
const dayOff = k => { const d = studyDate(); d.setDate(d.getDate() - k); return dstr(d); };
const hash01 = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; };

/* handlers: the ONLY place progress changes */
const H = {
  g: p => grade(p.i, p.ok, p.s, p.h, p),
  a: p => { if (p.rt) pushRT(p.rt[0], p.rt[1], p.rt[2]); if (p.pr) { P.rt = P.rt || {}; const a = P.rt[p.pr[0]] || (P.rt[p.pr[0]] = []); a.push(p.pr[1]); if (a.length > 40) a.shift(); } if (p.k) tick(p.ok, p.h); if (p.m) dayCat(p.m, p.ok); if (p.ek) p.ek.forEach(k => gStat(k, p.ok)); if (p.g) grade(p.g.i, p.g.ok, p.g.s, p.g.h, p.g); if (p.tr) return track(p.tr.s, p.tr.ok, p.tr.q); },
  k: p => tick(p.ok, p.h),
  tr: p => track(p.s, p.ok, p.q),
  f: p => { const r = R(p.i); r[4] = p.v ? Math.max(1, r[4] || 0) : 0; r[9] = 0; },
  hx: p => { R(p.i)[12] = 1; },
  hd: p => { const r = R(p.i); r[4] = Math.max(0, Math.min(3, p.v | 0)); r[9] = 0; },
  wd: p => { if (p.v) { P.wd[p.w] = { c: p.c || "", t: nowM(), l: p.l || 1 }; const id = wordItem(p.w); if (id && !(P.s[id] && P.s[id][0])) { const r = R(id), t = nowM(); r[0] = 1; r[6] = .5; r[7] = t; r[1] = t + 720; } } else delete P.wd[p.w]; },
  ms: p => { P.ms[p.m] = nowM(); (p.ids || []).forEach(i => { if (C.items[i]) grade(i, true, false, false, { real: 1 }); }); },
  boss: p => { P.boss.push({ t: nowM(), sc: p.sc, n: p.n }); },
  cu: p => { P.cu[p.i] = { it: p.it, ar: p.ar || "", t: nowM() }; const id = customItem(p.i, p.it, p.ar); if (id && !(P.s[id] && P.s[id][0])) { const r = R(id), t = nowM(); r[0] = 1; r[6] = .4; r[7] = t; r[1] = t + 240; } },
  cud: p => { if (P.cu[p.i]) P.cu[p.i].del = 1; DELC.add("c:" + p.i); },
  ls: p => { P.ls[p.id] = { t: nowM(), r: p.r || "" }; const d = P.days[today()] || (P.days[today()] = { a: 0, c: 0 }); d.ls = (d.ls || 0) + 1; },
  lb: p => { P.lbad[p.id] = 1; },
  lx: p => { (P.lx[p.lv] || (P.lx[p.lv] = [])).push({ t: nowM(), sc: p.sc, p: p.p, v: p.v }); },
  ses: p => { P.ses.push(Object.assign({ t: nowM() }, p)); if (P.ses.length > 400) P.ses.shift(); },
  st: p => { NS(p.n)[p.k] = p.v; },
  skip: p => markSkip(p.n, p.how),
  seed: p => { const t = nowM(); p.ids.forEach(i => { if (C.items[i] && (!P.s[i] || !P.s[i][0])) { const r = R(i); r[0] = 1; r[1] = t + DAY; r[6] = r[6] || 0.6; r[7] = t; } }); },
  nt: p => { const i = P.notes.indexOf(p.k); if (p.v && i < 0) P.notes.push(p.k); if (!p.v && i > -1) P.notes.splice(i, 1); },
  set: p => { if (p.k === "placed") P.placed = p.v; else P.set[p.k] = p.v; },
  rt: p => pushRT(p.k, p.v, p.l),
  last: p => { P.last = { node: p.n, step: p.k }; },
  dis: p => { delete P.alerts[p.s]; P.sk[p.s] = []; P.err[p.s] = {}; },
  clr: p => clearAlert(p.n)
};
function applyEv(e) { NOWT = e[1]; let r; try { r = H[e[2]] && H[e[2]](e[3]); } catch (err) { console.warn("event", e, err); } NOWT = null; return r; }
function replay() { P = fresh(); EV.sort((a, b) => a[1] - b[1] || (evKey(a) < evKey(b) ? -1 : 1)); for (const e of EV) applyEv(e); }
function emit(type, payload) {
  const e = [DEV + "." + (++META.seq).toString(36), Math.floor(Date.now() / 60000), type, payload];
  EV.push(e); EVIDS.add(e[0]); UPQ.add(e[0]);
  const r = applyEv(e);
  persistEv([e]); schedulePush();
  return r;
}
/* ---- local persistence: IndexedDB (primary) + localStorage mirror ---- */
let IDB = null;
function idbOpen() { return new Promise(res => { try { const r = indexedDB.open("andiamo2", 1); r.onupgradeneeded = () => { r.result.createObjectStore("ev"); r.result.createObjectStore("kv"); }; r.onsuccess = () => res(r.result); r.onerror = () => res(null); r.onblocked = () => res(null); } catch (e) { res(null); } }); }
const idbAll = () => new Promise(res => { if (!IDB) return res([]); try { const q = IDB.transaction("ev").objectStore("ev").getAll(); q.onsuccess = () => res(q.result || []); q.onerror = () => res([]); } catch (e) { res([]); } });
const idbKV = k => new Promise(res => { if (!IDB) return res(null); try { const q = IDB.transaction("kv").objectStore("kv").get(k); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); } catch (e) { res(null); } });
function idbPut(evs, meta) { if (!IDB) return; try { const tx = IDB.transaction(["ev", "kv"], "readwrite"); const s = tx.objectStore("ev"); evs.forEach(e => s.put(e, e[0])); if (meta) tx.objectStore("kv").put(meta, "meta"); } catch (e) { } }
let lsTimer = 0;
function saveMeta() { META.up = [...UPQ]; META.seen = [...SEEN]; META.old = [...OLDIDS]; const m = JSON.stringify(META); lsSet(LSK.meta, m); idbPut([], JSON.parse(m)); }
function mirrorLS() { clearTimeout(lsTimer); lsTimer = setTimeout(() => { const j = JSON.stringify(EV.filter(e => !OLDIDS.has(e[0]))); if (j.length < 3500000) lsSet(LSK.ev, j); else lsSet(LSK.ev, "[]"); saveMeta(); }, 2500); }
function persistEv(evs) { idbPut(evs); META.up = null; saveMeta(); mirrorLS(); }
addEventListener("pagehide", () => { const j = JSON.stringify(EV.filter(e => !OLDIDS.has(e[0]))); if (j.length < 3500000) lsSet(LSK.ev, j); saveMeta(); });
function mergeEvents(evs) { let n = 0; for (const e of evs) { if (!Array.isArray(e) || typeof e[0] !== "string" || EVIDS.has(e[0])) continue; EV.push(e); EVIDS.add(e[0]); n++; } return n; }
function save() { }
/* read old app data without ever creating/modifying its database */
async function oldIDB() {
  try {
    if (!indexedDB.databases) return [];
    const list = await indexedDB.databases(); if (!list.some(d => d.name === "andiamo")) return [];
    const db = await new Promise(res => { const r = indexedDB.open("andiamo"); r.onupgradeneeded = () => { try { r.transaction.abort(); } catch (e) { } }; r.onsuccess = () => res(r.result); r.onerror = () => res(null); r.onblocked = () => res(null); });
    if (!db) return [];
    if (!db.objectStoreNames.contains("ev")) { db.close(); return []; }
    const all = await new Promise(res => { try { const q = db.transaction("ev").objectStore("ev").getAll(); q.onsuccess = () => res(q.result || []); q.onerror = () => res([]); } catch (e) { res([]); } });
    db.close(); return all;
  } catch (e) { return []; }
}
function mergeOld(evs) { let n = 0; for (const e of evs) { if (!Array.isArray(e) || typeof e[0] !== "string") continue; OLDIDS.add(e[0]); if (EVIDS.has(e[0])) continue; EV.push(e); EVIDS.add(e[0]); n++; } return n; }
async function loadLocal() {
  IDB = await idbOpen();
  const a = await idbAll(); let ls = []; try { ls = JSON.parse(lsGet(LSK.ev) || "[]"); } catch (e) { }
  const m1 = await idbKV("meta"); let m2 = null; try { m2 = JSON.parse(lsGet(LSK.meta) || "null"); } catch (e) { }
  const m = [m1, m2].filter(Boolean).sort((x, y) => (y.seq || 0) - (x.seq || 0))[0];
  if (m) META = Object.assign(META, m);
  let ols = []; try { ols = JSON.parse(lsGet(OLDLSK.ev) || "[]"); } catch (e) { }
  (META.old || []).forEach(id => OLDIDS.add(id));
  mergeOld(await oldIDB()); mergeOld(ols);
  mergeEvents(a); const fromLS = mergeEvents(ls);
  const mine = EV.filter(e => e[0].startsWith(DEV + ".")).map(e => parseInt(e[0].split(".")[1], 36));
  META.seq = Math.max(META.seq || 0, ...mine, 0);
  UPQ = new Set((META.up || []).filter(id => EVIDS.has(id))); SEEN = new Set(META.seen || []);
  if (fromLS && IDB) idbPut(EV);
  if (!META.up || !META.up.length) { /* events never confirmed in cloud go back to the queue */ }
  replay();
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { }
}

/* ================= silent cloud sync (Firestore REST) ================= */
const STATUS = { state: "local", msg: "", local: "", cloudN: null, at: 0 };
const syncReady = () => !!(CFG.projectId && CFG.apiKey) || !!CFG.base;
const BASE = () => (CFG.base || `https://firestore.googleapis.com/v1/projects/${CFG.projectId}/databases/(default)/documents`);
const Q = () => CFG.apiKey ? `key=${encodeURIComponent(CFG.apiKey)}` : "";
async function api(path, opt) {
  const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 15000);
  try {
    const r = await fetch(BASE() + path + (path.includes("?") ? "&" : "?") + Q(), Object.assign({ signal: ctl.signal, headers: { "Content-Type": "application/json" } }, opt));
    const j = await r.json().catch(() => ({}));
    return { ok: r.ok, status: r.status, j };
  } finally { clearTimeout(to); }
}
let pushT = 0, busy = false;
function schedulePush() { clearTimeout(pushT); pushT = setTimeout(() => sync("push"), 15000); }
function why(e, r) {
  if (!navigator.onLine) return "مفيش نت — كل حاجة بتتحفظ على الجهاز وهتتزامن لوحدها";
  if (e && e.name === "AbortError") return "السيرفر اتأخر في الرد — هحاول تاني";
  if (r && r.status === 403) return "السيرفر رفض الطلب (صلاحيات) — التقدّم محفوظ على الجهاز";
  if (r && r.status === 429) return "ضغط على السيرفر — هحاول بعد شوية";
  if (r) return `السيرفر رد بخطأ ${r.status} — التقدّم محفوظ على الجهاز`;
  return "مش قادر أوصل للسيرفر — التقدّم محفوظ على الجهاز";
}
async function pushAll() {
  let ids = EV.filter(e => UPQ.has(e[0])).sort(evCmp);
  while (ids.length) {
    const batch = ids.slice(0, 250); ids = ids.slice(250);
    const docId = `${DEV}_${batch[0][0].split(".")[1]}_${batch[batch.length - 1][0].split(".")[1]}`;
    const body = { fields: { t: { integerValue: String(Date.now()) }, n: { integerValue: String(batch.length) }, dev: { stringValue: DEV }, d: { stringValue: JSON.stringify(batch) } } };
    const r = await api(`/${COLN}/${SKEY}/ev?documentId=${docId}`, { method: "POST", body: JSON.stringify(body) });
    if (!(r.ok || r.status === 409)) throw { r };
    batch.forEach(e => UPQ.delete(e[0])); SEEN.add(docId); saveMeta();
  }
}
function takeDoc(doc, col) {
  const name = (col === COLO ? "o:" : "") + doc.name.split("/").pop(); if (SEEN.has(name) && !doc.force) return 0;
  let evs = []; try { evs = JSON.parse(doc.fields.d.stringValue); } catch (e) { }
  SEEN.add(name); return col === COLO ? mergeOld(evs) : mergeEvents(evs);
}
async function pullNew(col) {
  col = col || COLN; const pk = col === COLO ? "pullO" : "pull";
  let since = Math.max(0, (META[pk] || 0) - 3600000), added = 0, guard = 0;
  while (guard++ < 40) {
    const q = { structuredQuery: { from: [{ collectionId: "ev" }], where: { fieldFilter: { field: { fieldPath: "t" }, op: "GREATER_THAN", value: { integerValue: String(since) } } }, orderBy: [{ field: { fieldPath: "t" }, direction: "ASCENDING" }], limit: 200 } };
    const r = await api(`/${col}/${SKEY}:runQuery`, { method: "POST", body: JSON.stringify(q) });
    if (!r.ok) throw { r };
    const docs = (Array.isArray(r.j) ? r.j : []).map(x => x.document).filter(Boolean);
    for (const d of docs) { added += takeDoc(d, col); const t = +d.fields.t.integerValue; if (t > (META[pk] || 0)) META[pk] = t; since = Math.max(since, t); }
    if (docs.length < 200) break;
  }
  return added;
}
async function listAll(col) {
  let docs = [], tok = "", guard = 0;
  do {
    const r = await api(`/${col}/${SKEY}/ev?pageSize=300${tok ? "&pageToken=" + encodeURIComponent(tok) : ""}`, { method: "GET" });
    if (!r.ok) throw { r };
    docs.push(...(r.j.documents || [])); tok = r.j.nextPageToken || "";
  } while (tok && guard++ < 100);
  return docs;
}
async function heal() {
  /* old collection: read-only import of anything we have not seen */
  let addedO = 0; try { (await listAll(COLO)).forEach(d => { if (!SEEN.has("o:" + d.name.split("/").pop())) addedO += takeDoc(d, COLO); }); } catch (e) { }
  /* full reconciliation: every cloud doc must be known locally, and every local event must exist in the cloud */
  let names = [], cloudN = 0, tok = "", guard = 0;
  do {
    const r = await api(`/${COLN}/${SKEY}/ev?pageSize=300${tok ? "&pageToken=" + encodeURIComponent(tok) : ""}`, { method: "GET" });
    if (!r.ok) throw { r };
    (r.j.documents || []).forEach(d => { names.push(d); cloudN += +(d.fields && d.fields.n ? d.fields.n.integerValue : 0); });
    tok = r.j.nextPageToken || "";
  } while (tok && guard++ < 100);
  let added = addedO; names.forEach(d => { if (!SEEN.has(d.name.split("/").pop())) added += takeDoc(d, COLN); });
  STATUS.cloudN = cloudN;
  const cloudIds = new Set(); names.forEach(d => { try { JSON.parse(d.fields.d.stringValue).forEach(e => cloudIds.add(e[0])); } catch (e) { } });
  const missing = EV.filter(e => !OLDIDS.has(e[0]) && !cloudIds.has(e[0]));
  if (missing.length) { missing.forEach(e => UPQ.add(e[0])); await pushAll(); }
  META.heal = Date.now(); saveMeta();
  return added;
}
async function sync(kind) {
  if (!syncReady()) { STATUS.state = "local"; STATUS.msg = "المزامنة لسه متجهزتش — كل حاجة محفوظة على الجهاز"; paintSync(); return; }
  if (busy) return; busy = true;
  STATUS.state = "busy"; paintSync();
  try {
    let added = 0;
    if (kind !== "push") { added += await pullNew(COLN); try { added += await pullNew(COLO); } catch (e) { } }
    await pushAll();
    if (kind === "heal" || Date.now() - (META.heal || 0) > 24 * 3600000) added += await heal();
    if (added) { idbPut(EV); mirrorLS(); replay(); refresh(); }
    STATUS.state = "ok"; STATUS.msg = ""; STATUS.at = Date.now(); META.lastSync = STATUS.at; saveMeta();
  } catch (x) { STATUS.state = "err"; STATUS.msg = why(x && x.name ? x : null, x && x.r); }
  busy = false; paintSync();
}
function paintSync() {
  document.querySelectorAll("[data-sync]").forEach(e => {
    const s = STATUS.state, pend = UPQ.size;
    e.className = "chip sync " + s;
    e.title = STATUS.msg || "";
    e.innerHTML = s === "ok" ? `<i></i>متزامن${pend ? ` · ${pend} مستني` : ""}` : s === "busy" ? `<i></i>بيتزامن…` : s === "err" ? `<i></i>محفوظ على الجهاز <small>${esc(STATUS.msg)}</small>` : `<i></i>محفوظ على الجهاز${STATUS.msg ? ` <small>${esc(STATUS.msg)}</small>` : ""}`;
  });
}
addEventListener("online", () => sync());
addEventListener("offline", () => { STATUS.state = "err"; STATUS.msg = why(); paintSync(); });
document.addEventListener("visibilitychange", () => { if (!document.hidden) sync(); else if (UPQ.size) { clearTimeout(pushT); sync("push"); } });
setInterval(() => { if (!document.hidden) sync(); }, 90000);
let refresh = () => { };
const personalLink = () => location.origin + location.pathname + "?k=" + SKEY;

/* item record: [lvl, due(min), wrong, correct, hard(0-3), hesitations, stability(days), last(min), lapses, okRun, confidentErrors]
   memory model: stability S = days until recall drops to ~90%. A correct answer multiplies S (less if hesitant,
   reviewed early, hard or often-lapsed); ONE mistake halves S. Items that lapsed grow slower afterwards (stay fragile). */
const R = id => P.s[id] || (P.s[id] = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
const lvlOfS = S => S <= 0 ? 0 : S < 1 ? 1 : S < 2.5 ? 2 : S < 5 ? 3 : S < 10 ? 4 : S < 20 ? 5 : S < 45 ? 6 : 7;
const lvl = id => (P.s[id] ? P.s[id][0] : 0);
const known = id => !!P.s[id] && P.s[id][0] > 0;
const TRIV = new Set(window.ANDIAMO_TRIVIAL || []);
const DELC = new Set();
/* an item is only reviewed/quizzed if you actually studied its unit (old quick placement passes don't count).
   Words you long-pressed or typed in yourself are always in play. */
function studiedNode(n) { const st = P.n[n]; if (!C.nodes[n]) return true; if (C.nodes[n].kind === "review") return true; return !!(st && (st.learn || st.prac || st.done || st.skip || st.sheet || st.test || st.story)); }
let ITEMNODES = null;
function nodesOf(id) { if (!ITEMNODES) { ITEMNODES = {}; Object.values(C.nodes).forEach(n => (n.items || []).forEach(i => (ITEMNODES[i] || (ITEMNODES[i] = [])).push(n.id))); } return ITEMNODES[id] || [C.items[id].node]; }
const isPh = id => { const it = C.items[id]; return !!it && it.kind !== "d" && !it.custom && !it.wordItem && (!!it.ph || (!!it.sit && it.it.trim().split(/\s+/).length >= 2)); };
const inPlay = id => { const it = C.items[id]; if (!it.node || it.custom || it.wordItem || it.ph) return true; if (it.opp && /^o\d/.test(it.node) && P.s[id]) return true; return nodesOf(id).some(studiedNode); }; /* even ★ items wait until you study their unit (many stars came from the old buggy reviews) */
const live = id => C.items[id] && !TRIV.has(id) && !DELC.has(id) && inPlay(id);
/* items you type in yourself: a word, a phrase or a whole pasted sentence */
function customItem(i, text, ar) {
  const id = "c:" + i; text = String(text || "").trim(); if (!text) return null;
  const ws = text.split(/\s+/), cand = ws.map((w, k) => [w.replace(/[.,!?;:«»"()]/g, ""), k]).filter(([w]) => w.replace(/[^A-Za-zÀ-ÿ]/g, "").length >= 2);
  const it = { id, it: text, ar: ar || "", node: null, custom: 1, g: "custom", _k: 0, exAr: ar || "" };
  if (ws.length >= 2 && cand.length) {
    it.full = text;
    it.roll = () => { it._k = Math.floor(Math.random() * cand.length); };
    Object.defineProperty(it, "ans", { get: () => cand[it._k][0], enumerable: true });
    Object.defineProperty(it, "blank", { get: () => ws.map((w, k) => k === cand[it._k][1] ? w.replace(cand[it._k][0], "___") : w).join(" "), enumerable: true });
  }
  C.items[id] = it; DELC.delete(id); return id;
}
const recallP = id => { const r = P.s[id]; if (!r || !r[6]) return 0; const d = Math.max(0, (nowM() - r[7]) / DAY); return 1 / (1 + d / (9 * r[6])); };
const isGramNode = n => !!(C.nodes[n] && C.nodes[n].kind === "gram");
const isGramItem = id => !!(C.items[id] && (C.items[id].kind === "d" || isGramNode(C.items[id].node)));
const GRAMGEN = new Set(["art", "prep", "pp"]);
const isGramGen = g => !!(C.gens[g] && (GRAMGEN.has(g) || g.startsWith("conj") || isGramNode(C.gens[g].after)));
const dayStart = () => { const d = studyDate(); d.setHours(0, 0, 0, 0); return Math.floor(d.getTime() / 60000) + DAYH * 60; };
function dayCat(cat, ok) { const d = P.days[today()] || (P.days[today()] = { a: 0, c: 0 }); d[cat] = (d[cat] || 0) + 1; if (ok) d[cat + "c"] = (d[cat + "c"] || 0) + 1; }
/* grammar memory: every rule / error type has a stability that collapses on a mistake and grows slowly with right answers */
function gStat(rule, ok) { const g = P.gstat[rule] || (P.gstat[rule] = { a: 0, c: 0, last: 0, rec: [], S: 0, lap: 0 }); g.a++; if (ok) g.c++; g.rec.push(ok ? 1 : 0); if (g.rec.length > 20) g.rec.shift();
  const t = nowM(), S0 = g.S || 0;
  if (ok) { const el = g.last ? Math.max(0, (t - g.last) / DAY) : 0; g.S = Math.min(40, Math.max(.5, S0) * (1 + .3 * Math.min(1, .25 + el / Math.max(.5, S0)))); }
  else { g.S = Math.max(.15, (S0 || 1) * .4); g.lap = (g.lap || 0) + 1; g.err = t; }
  g.last = t; }
/* 0 = solid, 1 = falling apart */
function gWeak(k) { const g = P.gstat[k]; if (!g || g.a < 3) return null; const el = (nowM() - g.last) / DAY, S = g.S || .5; const mem = Math.exp(-el / (S * 4)); const rec = g.rec.slice(-10), acc = rec.reduce((a, b) => a + b, 0) / rec.length; const fresh = g.err && (nowM() - g.err) < 3 * DAY ? .15 : 0; return Math.max(0, Math.min(1, .55 * (1 - mem * Math.min(1, S / 12)) + .45 * (1 - acc) + fresh)); }
function grade(id, ok, soft, hes, p) {
  p = p || {};
  const r = R(id), t = nowM(), node = C.items[id] && C.items[id].node;
  if (!p.real && !p.p && (r[4] > 0 || (r[2] >= 3 && !r[12]) || (C.items[id] && C.items[id].custom))) dayCat("hd", ok); /* counts toward "practice the hard list" */
  const ph = isPh(id);
  if (p.p) { dayCat("ph", ok); if (!r[0]) dayCat("pn"); }
  else if (!p.real) { if (isGramItem(id)) { dayCat("gr", ok); if (isGramNode(node)) gStat(node, ok); } else if (r[7] && r[7] < dayStart() && (r[2] + r[3]) > 0) dayCat("rv", ok); else dayCat("nw", ok); }
  let S = r[6] || (r[0] ? [0, .6, 1.5, 3, 6, 12, 25, 50][r[0]] : 0);
  if (ok) {
    r[3]++;
    if (!S) S = hes ? .4 : soft ? .6 : 1;
    else {
      const el = Math.max(0, (t - (r[7] || t)) / DAY), ratio = Math.min(1, el / S);
      let g = 2.6 * (hes ? .55 : 1) * (soft ? .7 : 1) * (p.real ? 1.3 : 1) / (1 + .2 * (r[8] || 0)) * (1 - .1 * (r[4] || 0));
      g = Math.max(1.15, g); S = Math.min(365, S * (1 + (g - 1) * Math.max(.15, ratio)));
      /* hard things must keep showing up even when you get them right: cap their gap */
      const cap = r[4] >= 3 ? 5 : r[4] === 2 ? 10 : r[4] === 1 ? 21 : (r[2] >= 3 && !r[12]) ? 21 : 365; S = Math.min(S, cap);
    }
    /* a phrase must keep coming back until it is automatic (fast right answers on 4 different days), and never leaves you for more than 20 days */
    if (ph) { if (p.p && !hes) { const a = P.pa[id] || (P.pa[id] = []); if (!a.includes(today())) { a.push(today()); if (a.length > 6) a.shift(); } } S = Math.min(S, (P.pa[id] || []).length >= 4 ? 20 : 6); }
    if (hes) r[5] = (r[5] || 0) + 1; else if (r[5]) r[5]--;
    r[9] = (r[9] || 0) + (hes ? 0 : 1);
    /* hard levels never drop by themselves — only you remove them */
    if (node && P.err[node] && P.err[node][id]) { const dk = today(), eo = P.errOk[id]; if (p.ty || (eo && eo !== dk)) { delete P.err[node][id]; delete P.errOk[id]; } else P.errOk[id] = dk; }
    r[11] = 0;
    r[1] = Math.max(t + Math.round(S * DAY), dayStart() + DAY); /* answered right today → not due again before tomorrow */
  } else {
    r[2]++; S = Math.max(.15, (S || .5) * (p.x ? .7 : .5)); r[8] = (r[8] || 0) + 1; r[9] = 0; r[1] = t; if (p.x) r[11] = 1; delete P.errOk[id];
    if (p.f) r[10] = (r[10] || 0) + 1;
    if (node) (P.err[node] || (P.err[node] = {}))[id] = t;
    if (p.w && p.w !== id && C.items[p.w]) { const k = [id, p.w].sort().join("|"); const c = P.conf[k] || (P.conf[k] = { n: 0, t: 0 }); c.n++; c.t = t; }
  }
  r[6] = +S.toFixed(3); r[7] = t; r[0] = Math.max(1, lvlOfS(S));
}
const isLeech = id => P.s[id] && (P.s[id][8] || 0) >= 6 && lvl(id) < 4;
const confusedWith = id => Object.entries(P.conf).filter(([k, c]) => c.n >= 2 && k.split("|").includes(id)).map(([k]) => k.split("|").find(x => x !== id)).filter(x => C.items[x]);
/* hard button: every tap raises the level (★ → ★★ → ★★★ → off). Levels also fall by themselves after 4 fluent right answers in a row */
const STARS = n => n ? "★".repeat(n) : "";
const hardBtn = id => { const n = hardLv(id); return `<button class="flag hardb" data-hd="${id}" aria-pressed="${!!n}" title="كل دوسة بتزوّد الصعوبة، والرابعة بتشيلها. مابتتشالش لوحدها أبدًا">صعبة <span class="st3">${STARS(n) || "☆"}</span></button>`; };
document.addEventListener("click", e => {
  const b = e.target.closest("[data-hd]"); if (!b) return; e.preventDefault(); e.stopPropagation();
  const id = b.dataset.hd, v = (hardLv(id) + 1) % 4;
  if (v && !known(id)) emit("seed", { ids: [id] });
  emit("hd", { i: id, v });
  document.querySelectorAll(`[data-hd="${CSS.escape(id)}"]`).forEach(x => { x.setAttribute("aria-pressed", !!v); x.querySelector(".st3").textContent = STARS(v) || "☆"; });
  toast(v ? `اتعلّمت صعبة ${STARS(v)} — هتظهرلك أكتر` : "اتشالت من الصعب");
}, true);
/* ---- response-time model: personal baseline per question type (median of fluent correct answers), scaled by prompt length ---- */
const RTDEF = { rec: 6000, rec_ar: 7000, listen: 7000, tf: 5000, sit: 9000, cloze: 8000, art: 4000, gram: 8000, cloze_t: 13000, gram_t: 12000, prod: 13000, dict: 15000, order: 20000, match: 28000, gen: 10000, story: 12000, ai: 12000 };
const lenF = n => 1 + Math.max(0, n - 40) / 120;
const median = a => { const s = a.slice().sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
function baseRT(k, len) { P.rt = P.rt || {}; const arr = P.rt[k]; const m = arr && arr.length >= 5 ? Math.min(median(arr) * 1.15, (RTDEF[k] || 9000) * 2) : (RTDEF[k] || 9000); return m * lenF(len); }
function pushRT(k, dt, len) { P.rt = P.rt || {}; const a = P.rt[k] || (P.rt[k] = []); a.push(Math.round(dt / lenF(len))); if (a.length > 30) a.shift(); }
let QAWAY = false;
document.addEventListener("visibilitychange", () => { if (document.hidden) QAWAY = true; });
window.addEventListener("blur", () => { QAWAY = true; });
const hesIds = () => learnedIds().filter(i => (P.s[i][5] || 0) > 0);
function tick(ok, hes) {
  P.stats.a++; if (ok) P.stats.c++;
  const d = today(); const dd = P.days[d] || (P.days[d] = { a: 0, c: 0 }); dd.a++; if (ok) dd.c++; if (hes) dd.h = (dd.h || 0) + 1;
  if (P.streak.d !== d) { P.streak.n = P.streak.d === dayOff(1) ? P.streak.n + 1 : 1; P.streak.d = d; }
}
const dueAll = () => { const t = nowM(); return Object.keys(P.s).filter(id => live(id) && P.s[id][0] > 0 && P.s[id][1] <= t); };
const dueIds = () => dueAll().filter(id => !isPh(id)); /* phrases have their own daily drill */
const phDueIds = () => dueAll().filter(isPh);
const flagged = () => Object.keys(P.s).filter(id => live(id) && P.s[id][4]);
/* the program decides by itself: wrong 3+ times and not solid yet */
const autoHard = () => Object.keys(P.s).filter(id => live(id) && !P.s[id][4] && P.s[id][2] >= 3 && !P.s[id][12] && !C.items[id].custom);
const customIds = () => Object.keys(P.cu).filter(i => !P.cu[i].del).map(i => "c:" + i).filter(id => C.items[id]);
const hardAll = () => uniqBy(flagged().concat(autoHard(), customIds()), x => x);
const hardLv = id => (P.s[id] && P.s[id][4]) || 0;
const learnedIds = () => Object.keys(P.s).filter(id => live(id) && P.s[id][0] > 0);
/* priority: how overdue (relative to its own stability) + hardness + leech + confident errors */
function prio(id) { const r = P.s[id], t = nowM(); const od = r[6] ? (t - r[7]) / (r[6] * DAY) : 1; return od + .45 * (r[4] || 0) + (r[2] >= 3 && !r[4] ? .3 : 0) + (isLeech(id) ? .6 : 0) + Math.min(.6, .3 * (r[10] || 0)) + hash01(id + today()) * .15; }
/* pick n items by priority, but never let "hard" items exceed ~35% (sessions full of hard stuff burn you out) */
function pickPrio(ids, n) {
  const s = ids.slice().sort((a, b) => prio(b) - prio(a)); const capH = Math.max(1, Math.round(n * .35)); const out = []; let h = 0; const rest = [];
  for (const id of s) { if (out.length >= n) break; if (hardLv(id)) { if (h < capH) { out.push(id); h++; } else rest.push(id); } else out.push(id); }
  for (const id of rest) { if (out.length >= n) break; out.push(id); }
  return shuf(out);
}
const streakNow = () => (P.streak.d === today() || P.streak.d === dayOff(1)) ? P.streak.n : 0;

/* audio and AI removed: everything runs offline */
const SAMPLE = null;
const audioOK = () => false; const say = () => { }; const sayLines = () => { };

/* ================= nodes, unlocking, skipping ================= */
const NS = id => P.n[id] || (P.n[id] = {});
const isDone = id => !!(P.n[id] && P.n[id].done);
const isSkip = id => !!(P.n[id] && P.n[id].skip);
const passed = id => isDone(id) || isSkip(id);
const passedOrTried = id => passed(id) || !!(P.n[id] && P.n[id].ptest);
const courseSeq = () => C.roadmap.flatMap(l => l.nodes).map(n => typeof n === "string" ? n : n.id).filter(id => C.nodes[id]);
const withGram = nodes => nodes.flatMap(n => { const id = typeof n === "string" ? n : n.id; const gs = (C.grammarMap || []).map(g => typeof g === "string" ? g : g.id).filter(g => C.nodes[g] && C.nodes[g].after === id); return [n, ...gs]; });
const gramSeq = () => C.grammarMap.map(n => typeof n === "string" ? n : n.id).filter(id => C.nodes[id]);
const stepDone = (id, st) => !!(P.n[id] && P.n[id][st]);
function isOpen(id) {
  const node = C.nodes[id]; if (!node) return false;
  if (passed(id)) return true;
  if (node.kind === "gram") { const a = node.after; return !a || passed(a) || stepDone(a, "learn") || (C.nodes[a] && C.nodes[a].free) || isOpen(a); }
  if (node.kind === "set") return true;
  if (node.free) return true;
  if (node.kind === "pack") { const i = C.packs.indexOf(id); if (i === 0) return true; const prev = C.packs[i - 1]; return passed(prev) || stepDone(prev, "prac"); }
  const seq = courseSeq(); const i = seq.indexOf(id);
  return i <= 0 || passedOrTried(seq[i - 1]) || !!(P.n[id] && (P.n[id].ptest || P.n[id].learn || P.n[id].prac));
}
function nextOpen() { for (const id of courseSeq()) if (!passed(id)) return isOpen(id) ? id : null; return null; }
function unlockedGens() { return Object.keys(C.gens).filter(g => { const a = C.gens[g].after; return passed(a) || stepDone(a, "learn") || stepDone(a, "prac"); }); }
const nodeItems = id => { const n = C.nodes[id]; if (!n) return []; if (n.kind === "review") return n.covers.flatMap(u => C.nodes[u] ? C.nodes[u].items : []).filter(i => !TRIV.has(i)); return (n.items || []).filter(i => !TRIV.has(i)); };
function mastery(id) { const ids = nodeItems(id); if (!ids.length) return 0; return Math.round(ids.reduce((a, i) => a + Math.max(0, Math.min(5, lvl(i)) - (P.s[i] && P.s[i][5] ? 1 : 0)), 0) / (ids.length * 5) * 100); }
/* completion of the unit's steps (what "I finished it" means) — separate from memory strength */
const stDone = (id, x) => x.k.startsWith("g:") ? (passed(x.k.slice(2)) || gramTouched(x.k.slice(2))) : !!(P.n[id] && P.n[id][x.k]);
function progressPct(id) { const n = C.nodes[id]; if (!n) return 0; if (isDone(id) && !isSkip(id)) return 100; const steps = stepsOf(n); if (!steps.length) return 0; return Math.round(steps.filter(x => stDone(id, x)).length / steps.length * 100); }
function seedSkipped(id) {
  const t = nowM();
  nodeItems(id).forEach(i => { if (!P.s[i] || P.s[i][0] === 0) { const r = R(i); r[0] = 2; r[6] = 1.5; r[7] = t; r[1] = t + Math.floor((0.5 + hash01(i) * 6) * DAY); } });
}
function markSkip(id, how) {
  const st = NS(id);
  if (how === "test") { st.ptest = 1; return; } /* old quick placement passes: unit stays open to study for real */
  st.skip = how; if (how === "test2") st.done = 1; seedSkipped(id);
}
const nodeKindAr = n => n.kind === "gram" ? "جرامر" : n.kind === "pack" ? "دفتري" : n.kind === "review" ? "مراجعة" : n.kind === "set" ? "مجموعة" : "وحدة";
function nodeStatus(id) { if (isDone(id) && !isSkip(id)) return ["done", "خلصت"]; if (isSkip(id)) return ["skip", P.n[id].skip === "test" ? "عدّيتها باختبار" : "متخطّية"]; if (isOpen(id)) return ["open", "مفتوحة"]; return ["", "مقفولة"]; }

/* ---- warnings: mistakes on basics ---- */
const srcOf = spec => spec.id && C.items[spec.id] ? C.items[spec.id].node : spec.gen ? C.gens[spec.gen].after : spec.story || null;
const ALERT_N = 7;
function errCount(node) { const m = P.err[node]; if (!m) return 0; const lim = nowM() - 30 * DAY; return Object.values(m).filter(t => t > lim).length; }
function track(src, ok, q) {
  if (q && q.startsWith("gen:")) { const g = q.split(":")[1]; if (isGramGen(g)) { dayCat("gr", ok); const rule = isGramNode(C.gens[g].after) ? C.gens[g].after : null; if (rule) gStat(rule, ok); } }
  if (!src || !C.nodes[src]) return null;
  const h = P.sk[src] || (P.sk[src] = []); h.push(ok ? 1 : 0); if (h.length > 12) h.shift();
  if (q) { const m = P.err[src] || (P.err[src] = {}); if (ok) delete m[q]; else m[q] = nowM(); }
  if (ok) return null;
  const n = errCount(src);
  return n >= ALERT_N ? "strong" : n >= ALERT_N - 2 ? "soft" : null;
}
function alertHTML(src, level) {
  const n = C.nodes[src]; if (!n || !level) return "";
  const ne = errCount(src);
  if (level === "soft") return `<p class="note">دي من «${esc(n.title)}» اللي ${isSkip(src) ? "عدّيتها" : "خدتها قبل كده"}. لو اتكررت هنبّهك تراجعها.</p>`;
  return `<div class="alert"><b>تنبيه: دي حاجة أساسية.</b> غلطت في ${ne} أسئلة مختلفة من «${esc(n.title)}» (${nodeKindAr(n)}) آخر ٣٠ يوم ولسه ما صلّحتهمش. الأحسن تراجعها قبل ما تكمّل.<div class="row" style="margin-top:6px"><button class="btn sm" data-goal="${src}">راجعها دلوقتي</button><button class="btn sm plain" data-dismiss="${src}">مش دلوقتي</button></div></div>`;
}
document.addEventListener("click", e => {
  const g = e.target.closest("[data-goal]"); if (g) { openNode(g.dataset.goal); return; }
  const d = e.target.closest("[data-dismiss]"); if (d) { emit("dis", { s: d.dataset.dismiss }); d.closest(".alert").remove(); }
});
const activeAlerts = () => Object.keys(P.err).filter(k => C.nodes[k] && errCount(k) >= ALERT_N);
const hasAlert = id => errCount(id) >= ALERT_N;
function clearAlert(id) { delete P.alerts[id]; P.sk[id] = []; P.err[id] = {}; }

/* ================= question building ================= */
const words = s => s.split(/\s+/).filter(Boolean);
function canType(it, t, noAudio) {
  if (it.custom) { if (!it.ar) return t === "cloze_t" || t === "order"; if (t === "cloze" || t === "tf" || t === "listen" || t === "dict") return false; }
  switch (t) {
    case "rec": case "rec_ar": case "prod": case "tf": case "match": return it.kind !== "d";
    case "listen": case "dict": return it.kind !== "d" && (noAudio ? true : audioOK()) && it.it.length < 70;
    case "cloze": case "cloze_t": return !!it.ans && it.kind !== "d";
    case "order": { if (!it.full) return false; const n = words(it.full).length; return n >= 3 && n <= 12; }
    case "sit": return !!it.sit;
    case "art": return ["il", "lo", "la", "l'"].includes(it.art);
    case "gram": case "gram_t": return it.kind === "d";
    case "opp": case "opp_t": return !!it.opp;
    case "idm": return !!it.lit;
    case "phs": case "phr": case "pht": return isPh(it.id);
    case "phf": return isPh(it.id) && words(it.it).length >= 2;
  }
  return false;
}
const ALLT = ["rec", "rec_ar", "listen", "dict", "cloze", "cloze_t", "order", "prod", "sit", "tf", "art", "gram", "gram_t", "match", "opp", "opp_t", "idm"];
function bankSize() { let n = 0; for (const it of Object.values(C.items)) n += ALLT.filter(t => canType(it, t)).length; for (const nd of Object.values(C.nodes)) { if (nd.story) n += nd.story.qs.length; if (nd.culture && nd.culture.qs) n += nd.culture.qs.length; } return n; }
const LADDER = [
  ["rec", "rec_ar", "tf", "match", "rec", "idm", "opp"],
  ["rec_ar", "tf", "sit", "match", "cloze", "art", "idm", "opp"],
  ["cloze", "sit", "order", "art", "rec_ar", "idm", "opp", "opp_t"],
  ["cloze_t", "order", "prod", "cloze", "sit", "opp_t", "idm"],
  ["prod", "cloze_t", "dict", "order"],
  ["prod", "cloze_t", "dict", "order", "prod"]
];
function pickType(id, L, prefer) {
  const it = C.items[id];
  if (it.kind === "d") return L >= 2 ? (Math.random() < .6 ? "gram_t" : "gram") : "gram";
  const tier = LADDER[Math.max(0, Math.min(5, L))];
  let c = (prefer || tier).filter(t => canType(it, t));
  if (!c.length) c = tier.filter(t => canType(it, t));
  if (!c.length) c = ["rec_ar", "rec"].filter(t => canType(it, t));
  return rnd(c);
}
const TITLE = { phs: "تقول إيه؟ (بسرعة)", phr: "معناها إيه؟ (بسرعة)", pht: "تقول إيه؟ اكتبها", phf: "كمّلها", opp: "إيه عكسها؟", opp_t: "اكتب العكس", idm: "معناها الحقيقي إيه؟", rec: "إيه معناها؟", rec_ar: "إزاي تقولها بالإيطالي؟", listen: "اسمع واختار المعنى", dict: "اسمع واكتب", cloze: "كمّل الفراغ", cloze_t: "اكتب الناقص", order: "رتّب الجملة", prod: "اكتبها بالإيطالي", sit: "تقول إيه في الموقف ده؟", tf: "صح ولا غلط؟", match: "وصّل كل كلمة بمعناها", art: "اختار الأداة", gram: "اختار الصح", gram_t: "اكتب الصح", gen: "تمرين", story: "سؤال على القصة", ai: "سؤال جديد" };
function pool(it, n, key, fromIds) {
  const src = (fromIds || []).map(i => C.items[i]).filter(x => x && x.id !== it.id && x.kind !== "d" && x[key]);
  const cf = confusedWith(it.id).map(i => C.items[i]).filter(x => x[key] && x.kind !== "d");
  const same = cf.concat(shuf(Object.values(C.items).filter(x => x.g && x.g === it.g && x.id !== it.id && x[key] && x.kind !== "d" && !TRIV.has(x.id))));
  const sameNode = shuf(Object.values(C.items).filter(x => x.node === it.node && x.id !== it.id && x[key] && x.kind !== "d"));
  const all = shuf(Object.values(C.items).filter(x => x.id !== it.id && x[key] && x.kind !== "d"));
  const seen = new Set([plain(it[key])]); const out = [];
  for (const x of [...same, ...shuf(src), ...sameNode, ...all]) { const k = plain(x[key]); if (!seen.has(k)) { seen.add(k); out.push(x); } if (out.length >= n) break; }
  return out;
}

/* ================= chrome ================= */
let view = "home";
let LOC = { page: "home" }, SIDEOPEN = null, SIDETAB = null, SIDELV = {};
const PAGES = { home: "الرئيسية", prog: "تقدّمي", words: "كلماتي", flags: "المحفوظ", search: "قاموس الكورس", write: "اكتب وأنا أصحّح", ai: "أسئلة جديدة", place: "تحديد المستوى" };
const stepName = (id, k) => { const n = C.nodes[id], s = n && stepsOf(n).find(x => x.k === k); return s ? s.t : ""; };
function levelOf(id) { for (const l of C.roadmap) if (l.nodes.some(n => (typeof n === "string" ? n : n.id) === id)) return l.lvl; const n = C.nodes[id]; return n ? (n.kind === "gram" ? "الجرامر" : n.kind === "pack" ? "دفتري" : n.kind === "set" ? "تعابير وأضداد" : "") : ""; }

function bindNav() { }
function crumb() { return ""; }
function bindBack(fn) { const b = $("#bk"); if (b) b.onclick = fn || home; }
const closeMenu = () => document.body.classList.remove("mopen");
function goPage(p) { ({ phr: phrasesView, course: courseView, me: meView, home, prog: progressView, words: () => wordsView(), flags: weakView, search: () => searchView(), review, write: writeView, ai: aiQuiz, place: () => placement(), read: readingView, ms: missionsView, gram: gramView, hist: historyView, exams: examsView, listen: listenView, q3: quick3, boss: bossTest, settings: settingsView })[p](); }
function goStep(id, k) { SIDEOPEN = null; if (!isOpen(id)) return skipModal(id); runStep(id, k); }
document.addEventListener("click", e => {
  const t = e.target.closest("[data-nav],[data-node],[data-step],[data-menu],[data-sn],[data-skip],[data-stab]");
  if (!t) return;
  if (t.dataset.menu !== undefined) { document.body.classList.toggle("mopen"); return; }
  if (t.dataset.sn) { SIDEOPEN = (SIDEOPEN || LOC.node) === t.dataset.sn ? "-" : t.dataset.sn; renderSide(); return; }
  if (t.dataset.stab) { SIDETAB = t.dataset.stab; renderSide(); return; }
  closeMenu();
  if (t.dataset.nav) { CHAIN = null; return goPage(t.dataset.nav); }
  if (t.dataset.node) { SIDEOPEN = null; return openNode(t.dataset.node); }
  if (t.dataset.step) { const [id, k] = t.dataset.step.split("|"); return goStep(id, k); }
  if (t.dataset.skip) return skipModal(t.dataset.skip);
});
document.addEventListener("DOMContentLoaded", () => { const s = $("#scrim"); if (s) s.onclick = closeMenu; });
{ const s = document.getElementById("scrim"); if (s) s.onclick = closeMenu; }
function sideNode(n, num) {
  const id = typeof n === "string" ? n : n.id, node = C.nodes[id];
  if (!node) return `<div class="sn soon"><span class="dot"></span><span class="it">${num}. ${esc(n.title)}</span><span class="pc">قريبًا</span></div>`;
  const [cls] = nodeStatus(id), al = hasAlert(id), openId = SIDEOPEN === "-" ? null : (SIDEOPEN || LOC.node), open = openId === id;
  let h = `<button class="sn ${LOC.node === id ? "cur" : ""}" data-sn="${id}" aria-expanded="${open}" title="${esc(node.ar)}"><span class="dot ${al ? "warn" : cls}"></span><span class="it">${num}. ${esc(node.title)}</span><span class="pc" title="ثبات الكلمات في الذاكرة: ${mastery(id)}٪">${progressPct(id) === 100 ? "✓" : progressPct(id) + "٪"}</span></button>`;
  if (open) {
    h += `<div class="ssl">`;
    if (!isOpen(id)) h += `<span class="small" style="padding:4px 8px">${esc(node.ar)}</span><button class="ss" data-skip="${id}"><i>↷</i>مقفولة — اتخطّاها</button>`;
    else { h += `<button class="ss ${LOC.node === id && !LOC.step ? "cur" : ""}" data-node="${id}"><i>⌂</i>صفحة ال${nodeKindAr(node)}</button>`; stepsOf(node).forEach(st => h += `<button class="ss ${LOC.node === id && LOC.step === st.k ? "cur" : ""}" data-step="${id}|${st.k}"><i>${P.n[id] && P.n[id][st.k] ? "✓" : "·"}</i>${esc(st.t)}</button>`); }
    h += `</div>`;
  }
  return h;
}
function renderSide() {
  const s = $("#side"); if (!s || true) return; const sc = s.scrollTop;
  const due = dueIds().length, fl = flagged().length;
  const cur = LOC.node && C.nodes[LOC.node];
  const tab = SIDETAB || (cur ? (cur.kind === "pack" ? "note" : cur.kind === "set" ? "extra" : "course") : "course");
  const L = (k, t, b) => `<button class="sl" data-nav="${k}" aria-current="${LOC.page === k && !LOC.node}"><span>${t}</span>${b != null ? `<b class="${b ? "" : "z"}">${b}</b>` : ""}</button>`;
  let h = `<div class="sbhead"><span class="logo">Andiamo<b>!</b></span><button class="sbx" data-menu aria-label="اقفل القايمة">✕</button></div>
  <div class="sblinks">${L("home", "الرئيسية وخطة النهارده")}${L("review", "مراجعة المستحق", due)}${L("q3", "٣ دقايق (أخطر ١٠)")}${L("listen", "اسمع النهارده 🎧", (P.days[today()] || {}).ls ? null : "!")}${L("gram", "الجرامر: تقييمي", (P.days[today()] || {}).gr ? null : "!")}${L("hist", "تقييماتي")}${L("exams", "امتحانات المستوى")}${L("flags", "المحفوظ ونقاط ضعفي", hardAll().length + Object.keys(P.wd).length)}${L("read", "قراية على مقاسك")}${L("ms", "مهمات لِكّو")}${L("prog", "تقدّمي")}${L("words", "كلماتي")}</div>
  <form id="sbf"><input class="sbsearch" id="sbq" placeholder="دوّر على كلمة في الكورس كله…" autocomplete="off"></form>
  <div class="sbtabs">${[["course", "المنهج"], ["extra", "تعابير وأضداد"], ["note", "دفتري"], ["gram", "فهرس الجرامر"]].map(([k, t]) => `<button data-stab="${k}" aria-pressed="${tab === k}">${t}</button>`).join("")}</div>`;
  if (tab === "course") C.roadmap.forEach(lv => {
    const ids = lv.nodes.map(n => typeof n === "string" ? n : n.id);
    const isOpenLv = SIDELV[lv.lvl] != null ? SIDELV[lv.lvl] : (ids.includes(LOC.node) || ids.includes(nextOpen()) || lv.lvl === "A1");
    let k = 0;
    h += `<details class="lv" data-lv="${lv.lvl}"${isOpenLv ? " open" : ""}><summary><span>${lv.lvl} · ${esc(lv.ar)}</span><span>${ids.filter(passed).length}/${ids.length}</span></summary>${withGram(lv.nodes).map(n => sideNode(n, C.nodes[typeof n === "string" ? n : n.id] && C.nodes[typeof n === "string" ? n : n.id].kind === "gram" ? "G" : ++k)).join("")}</details>`;
  });
  else if (tab === "extra") h += C.sets.map((n, i) => sideNode(n, i + 1)).join("");
  else if (tab === "gram") h += C.grammarMap.map((n, i) => sideNode(n, "G" + (i + 1))).join("");
  else h += C.packs.map((n, i) => sideNode(n, i + 1)).join("");
  h += `<div class="sbset"><div class="chip sync" data-sync style="white-space:normal"></div><button class="sl" id="sbSet"><span>المزامنة والنسخ الاحتياطي</span></button></div>`;
  s.innerHTML = h; s.scrollTop = sc; paintSync();
  $("#sbSet").onclick = () => { closeMenu(); settingsView(); };
  s.querySelectorAll("details.lv").forEach(d => d.ontoggle = () => { SIDELV[d.dataset.lv] = d.open; });
  $("#sbf").onsubmit = e => { e.preventDefault(); closeMenu(); searchView($("#sbq").value); };
}
function stepMenu(id) {
  const node = C.nodes[id]; if (!node) return; if (!isOpen(id)) return skipModal(id);
  const m = modal(`<p class="small" style="margin:0">${nodeKindAr(node)} · ${esc(levelOf(id))} · خلّصت ${progressPct(id)}٪ · ثابتة ${mastery(id)}٪</p><h2 class="it">${esc(node.title)}</h2><p class="mute" style="margin:2px 0 0">${esc(node.ar)}</p><div class="menu"><button data-node="${id}"><i>⌂</i><span><b>صفحة ال${nodeKindAr(node)}</b><br><span class="small">كل الخطوات والإحصائيات</span></span></button>${stepsOf(node).map((s, i) => `<button data-step="${id}|${s.k}"><i>${P.n[id] && P.n[id][s.k] ? "✓" : i + 1}</i><span><b>${esc(s.t)}</b><br><span class="small">${esc(s.s)}</span></span></button>`).join("")}</div><div class="row" style="margin-top:10px"><button class="btn sm plain" data-x>إلغاء</button></div>`);
  m.addEventListener("click", e => { if (e.target.closest("[data-node],[data-step],[data-x]")) m.remove(); });
}
function modal(html) { const m = document.createElement("div"); m.className = "modal"; m.innerHTML = `<div class="card">${html}</div>`; m.onclick = e => { if (e.target === m) m.remove(); }; document.body.appendChild(m); return m; }

/* ================= home ================= */

function firstUndone(id) { const n = C.nodes[id]; if (!n) return null; const s = stepsOf(n).find(x => !stDone(id, x)); return s ? s.k : "test"; }


function searchView(q) {
  view = "search"; scrollTo(0, 0);
  const f = (q || "").trim().toLowerCase(), fn = norm(f);
  const res = f ? Object.values(C.items).filter(it => { const hay = (it.it + " " + (it.full || "") + " " + it.ar + " " + (it.exAr || "")).toLowerCase(); return hay.includes(f) || (fn && norm(it.it + " " + (it.full || "")).includes(fn)); }).slice(0, 150) : [];
  let h = nav("search") + `<section class="card"><h1>قاموس الكورس</h1><p class="mute">دوّر في كل كلمات وتعابير وتدريبات الكورس، حتى اللي لسه ماوصلتلهاش.</p><form id="sf" class="row"><input id="sq" class="sbsearch" style="flex:1;font-size:16px;min-height:44px" value="${esc(q || "")}" placeholder="مثلًا: ci vuole، قطر، dello…"><button class="btn">دوّر</button></form>`;
  if (f) h += `<p class="small">${res.length} نتيجة</p><div class="scroll"><table class="tbl"><thead><tr><th></th><th>بالإيطالي</th><th>المعنى</th><th>فين في الكورس</th><th>مستواك</th><th></th></tr></thead><tbody>${res.map(it => { const n = C.nodes[it.node]; return `<tr><td>${spk(it.full || it.it)}</td><td><span class="it">${esc(it.kind === "d" ? it.full : it.it)}</span>${it.full && it.kind !== "d" ? `<br><span class="small" dir="ltr">${esc(it.full)}</span>` : ""}</td><td>${esc(it.kind === "d" ? it.exAr || "" : it.ar)}</td><td>${n ? `<button class="flag" data-node="${it.node}">${esc(n.title)}</button>` : ""}</td><td>${known(it.id) ? `<div class="meter" style="width:60px"><i style="width:${Math.min(5, lvl(it.id)) / 5 * 100}%"></i></div>` : `<span class="small">لسه</span>`}</td><td>${hardBtn(it.id)}</td></tr>`; }).join("")}</tbody></table></div>`;
  h += `</section>`;
  app.innerHTML = h;
  $("#sf").onsubmit = e => { e.preventDefault(); searchView($("#sq").value); };
  app.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { const i = b.dataset.f, v = !(P.s[i] && P.s[i][4]); if (v) emit("seed", { ids: [i] }); emit("f", { i, v }); b.setAttribute("aria-pressed", v); });
  if (!f) $("#sq").focus();
}
function mapTable(rows) {
  let h = `<table class="tbl stack"><thead><tr><th>#</th><th>المرحلة</th><th>الحالة</th><th>خلّصت منها</th><th>ثابتة في الذاكرة</th></tr></thead><tbody>`;
  rows.forEach(([n, num]) => {
    const id = typeof n === "string" ? n : n.id, node = C.nodes[id];
    if (!node) { h += `<tr class="soonrow"><td class="n">${num}</td><td><span class="it">${esc(n.title)}</span> <span class="small">${esc(n.ar)}</span></td><td><span class="st">قريبًا</span></td><td class="m"></td></tr>`; return; }
    const [cls, t] = nodeStatus(id), m = mastery(id);
    h += `<tr class="click" data-id="${id}"><td class="n">${num}</td><td><span class="it">${esc(node.title)}</span><br><span class="small">${esc(node.ar)}</span>${hasAlert(id) ? ` <span class="st skip">محتاج مراجعة</span>` : ""}</td><td><span class="st ${cls}">${t}</span></td><td class="m"><div class="meter"><i style="width:${progressPct(id)}%"></i></div><span class="small">${progressPct(id)}٪</span></td><td class="m"><div class="meter mem"><i style="width:${m}%"></i></div><span class="small">${m}٪</span></td></tr>`;
  });
  return h + `</tbody></table><p class="small">«خلّصت منها» = الخطوات اللي عملتها في الوحدة. «ثابتة في الذاكرة» بتطلع ببطء مع المراجعات على أسابيع — ١٠٠٪ معناها إن كل كلمة صمدت أكتر من ١٠ أيام من غير ما تتنسي.</p>`;
}

/* ================= node page ================= */
function stepsOf(node) {
  const n = nodeItems(node.id).length;
  if (node.kind === "unit") return [
    { k: "learn", t: "صفحة المذاكرة", s: `${n} كلمة وتعبير في جدول واحد بالأمثلة` },
    ...gramNeeds(node.id).map(g => ({ k: "g:" + g, t: "جرامر الوحدة: " + C.nodes[g].title, s: C.nodes[g].ar + " — شرح وتمرين" })),
    { k: "prac", t: "تمرين تفاعلي", s: "كل كلمة لازم تجاوبها صح مرتين، والتانية أصعب" },
    { k: "sheet", t: "ورقة تمرين", s: "٣٠ سؤال في صفحة واحدة، تقدر تنسخها وتحلها على ورق" },
    ...(node.story ? [{ k: "story", t: "القصة: " + node.story.title, s: "اقرا، ودوس على أي جملة للترجمة، ودوسة طويلة على أي كلمة" }] : []),
    ...(node.culture ? [{ k: "cult", t: "إيطاليا: " + node.culture.title, s: "معلومة حقيقية + سؤالين" }] : []),
    { k: "test", t: "اختبار الوحدة", s: "٨٠٪ بتقفل الوحدة وتفتح اللي بعدها" }];
  if (node.kind === "review") return [
    { k: "prac", t: "مراجعة كل اللي فات", s: `${n} كلمة، كل واحدة مرة، والغلط بيرجع` },
    { k: "sheet", t: "ورقة مراجعة", s: "٤٠ سؤال في صفحة واحدة" },
    { k: "test", t: "الاختبار الكبير", s: "٣٠ سؤال، لازم ٨٠٪" }];
  if (node.kind === "gram") return [
    { k: "learn", t: "الشرح", s: "علّم على أي جزء مش واضح" },
    { k: "prac", t: "تمرين تفاعلي", s: "تدريبات + تمارين متولّدة" },
    { k: "sheet", t: "ورقة تمرين", s: "كل التدريبات في صفحة واحدة" },
    { k: "test", t: "اختبار القاعدة", s: "لازم ٨٠٪" }];
  return [
    { k: "learn", t: "صفحة المذاكرة", s: `${n} تعبير من كراستك` },
    { k: "prac", t: "تمرين تفاعلي", s: "كل تعبير صح مرتين" },
    { k: "sheet", t: "ورقة تمرين", s: "صفحة واحدة" },
    { k: "test", t: "اختبار", s: "لازم ٨٠٪" }];
}
function openNode(id) {
  const node = C.nodes[id]; if (!node) return;
  if (!isOpen(id)) return skipModal(id);
  if (CHAIN && CHAIN.armed && CHAIN.node === id) { CHAIN.armed = 0; return chainNext(); }
  if (node.kind === "unit" || node.kind === "review") GPARENT = id; else if (node.kind === "gram" && GPARENT && !gramNeeds(GPARENT).includes(id)) GPARENT = null;
  view = "node"; scrollTo(0, 0); LOC = { node: id };
  const st = P.n[id] || {}, steps = stepsOf(node), m = mastery(id), [cls, stt] = nodeStatus(id), gneeds = node.kind === "unit" ? gramNeeds(id) : [];
  const last = (P.sk[id] || []).slice(-8), acc = last.length ? Math.round(last.reduce((a, b) => a + b, 0) / last.length * 100) : null;
  let h = nav("") + crumb("الرئيسية");
  h += `<div class="grid2"><div><section class="card"><p class="small" style="margin:0">${nodeKindAr(node)} · ${esc(node.lvl || "A1")} · <span class="st ${cls}">${stt}</span></p><h1 class="it" style="font-size:clamp(28px,4.5vw,40px)">${esc(node.title)}</h1><p style="margin:2px 0 6px">${esc(node.ar)}</p>${node.intro ? `<p class="mute" style="margin:0">${rich(node.intro)}</p>` : ""}${hasAlert(id) ? alertHTML(id, "strong") : ""}</section>`;
  h += `<section class="card" style="padding:6px 14px"><table class="tbl"><tbody>`;
  steps.forEach((s, i) => { h += `<tr class="click" data-k="${s.k}"><td class="n">${stDone(id, s) ? `<span class="y">✓</span>` : i + 1}</td><td><b>${esc(s.t)}</b><br><span class="small">${esc(s.s)}${s.k === "test" && st.test ? ` · أحسن نتيجة ${st.test}٪` : ""}${s.k === "sheet" && st.sheet ? ` · آخر نتيجة ${st.sheetSc || 0}٪` : ""}</span></td><td style="text-align:end"><span class="btn sm ${stDone(id, s) ? "plain" : ""}">${stDone(id, s) ? "تاني" : "ابدأ"}</span></td></tr>`; });
  h += `</tbody></table><p class="small">الترتيب مقترح بس. تقدر تبدأ بأي خطوة، والاختبار هو اللي بيقفل المرحلة.</p></section></div>`;
  h += `<div><section class="card"><div class="grid3"><div class="stat acc"><b>${progressPct(id)}٪</b><span>خلّصت من الوحدة</span></div><div class="stat"><b>${m}٪</b><span>ثابتة في الذاكرة</span></div><div class="stat"><b>${st.test ? st.test + "٪" : "—"}</b><span>أحسن اختبار</span></div><div class="stat ${acc != null && acc < 60 ? "red" : ""}"><b>${acc != null ? acc + "٪" : "—"}</b><span>دقتك آخر ٨ أسئلة</span></div></div></section>`;
  if (node.kind === "gram" && GPARENT && C.nodes[GPARENT]) h += `<section class="card"><p class="small">الدرس ده جزء من «${esc(C.nodes[GPARENT].title)}».</p><button class="btn sm ghost" data-node="${GPARENT}">‹ ارجع للوحدة</button></section>`;
  if (node.gram && C.nodes[node.gram] && !gneeds.includes(node.gram)) h += `<section class="card"><h3>الجرامر المرتبط</h3><p class="mute" style="margin:4px 0 8px">${esc(C.nodes[node.gram].title)} — ${esc(C.nodes[node.gram].ar)}</p><button class="btn sm ghost" data-goal="${node.gram}">افتح الدرس</button></section>`;
  if (!passed(id)) h += `<section class="card"><h3>عارفها قبل كده؟</h3><p class="small">اختبار تخطّي قصير. لو عدّيته المرحلة بتتقفل وكلماتها بتدخل المراجعة.</p><button class="btn sm plain" id="skipT">اختبار تخطّي</button></section>`;
  h += `</div></div>`;
  app.innerHTML = h; bindBack();
  app.querySelectorAll("tr[data-k]").forEach(r => r.onclick = () => runStep(id, r.dataset.k));
  const sk = $("#skipT"); if (sk) sk.onclick = () => placement([id]);
}
function markStep(id, k, val) { emit("st", { n: id, k, v: val === undefined ? 1 : val }); }
function runStep(id, k) {
  const node = C.nodes[id], back = () => openNode(id), ids = nodeItems(id);
  LOC = { node: id, step: k }; if (!P.last || P.last.node !== id || P.last.step !== k) emit("last", { n: id, k });
  if (k.startsWith("g:")) { GPARENT = id; return openNode(k.slice(2)); }
  if (k === "learn" && node.kind === "gram") return grammarLesson(id);
  if (k === "learn") return studySheet(id);
  if (k === "prac") {
    if (node.kind === "review") return session({ title: node.title, mode: "review", ids: shuf(ids), back, onDone: () => { markStep(id, "prac"); back(); } });
    if (node.kind === "gram") return session({ title: node.title, mode: "gram", ids, gens: node.gens || [], back, onDone: () => { markStep(id, "prac"); back(); } });
    return session({ title: node.title, mode: "practice", ids, back, onDone: () => { markStep(id, "prac"); back(); } });
  }
  if (k === "sheet") return worksheet({ title: "ورقة تمرين: " + node.title, ids, gens: node.gens || [], story: node.story ? id : null, n: node.kind === "review" ? 40 : 30, back, onDone: sc => { markStep(id, "sheet"); markStep(id, "sheetSc", sc); if (sc >= 80) emit("clr", { n: id }); } });
  if (k === "story") return storyView(id);
  if (k === "cult") return cultureView(id);
  if (k === "test") { const miss = gramNeeds(id).filter(g => !gramTouched(g)); if (miss.length && !P.n[id]?.gok) return gramGate(id, miss); return testFor(id); }
}
function skipModal(id) {
  const node = C.nodes[id];
  let between = [];
  if (node.kind === "gram" || node.kind === "pack") between = [id];
  else { const seq = courseSeq(); const i = seq.indexOf(id); for (let j = 0; j <= i; j++) if (!passed(seq[j])) between.push(seq[j]); }
  between = between.filter(x => C.nodes[x].kind !== "review" || x === id);
  const m = modal(`<h2>«${esc(node.title)}» لسه مقفولة</h2><p class="mute">عشان توصلها هتتخطّى: ${between.map(x => "«" + esc(C.nodes[x].title) + "»").join("، ")}.</p>
  <p class="small">اختبار التخطّي: ٥ أسئلة على كل مرحلة، منهم اتنين كتابة. لازم ٤ من ٥ على الأقل، والاتنين الكتابة صح. اللي تعدّيه بيتقفل، واللي تقع فيه بيفضل مفتوح ليك تذاكره. ولو اتخطّيت من غير اختبار، كلمات المراحل دي هتدخل مراجعتك، ولو غلطت في حاجة أساسية منها البرنامج هينبّهك ترجع لها.</p>
  <div class="row"><button class="btn" id="mT">اختبار تخطّي (${between.length * 5} سؤال)</button><button class="btn plain" id="mF">اتخطّى من غير اختبار</button><button class="btn plain" id="mC">إلغاء</button></div>`);
  m.querySelector("#mT").onclick = () => { m.remove(); placement(between, id); };
  m.querySelector("#mF").onclick = () => { between.forEach(x => emit("skip", { n: x, how: "free" })); m.remove(); openNode(id); };
  m.querySelector("#mC").onclick = () => m.remove();
}

/* ================= study sheet (dense learning page) ================= */
function studySheet(id) {
  const node = C.nodes[id], ids = nodeItems(id); view = "study"; scrollTo(0, 0);
  let cover = "";
  const draw = () => {
    let h = nav("") + crumb(node.title) + `<section class="card"><div class="row" style="justify-content:space-between"><div><h1 class="it">${esc(node.title)}</h1><p class="mute" style="margin:2px 0 0">صفحة المذاكرة: ${ids.length} كلمة وتعبير. اقرا، اسمع، وبعدين غطّي عمود واختبر نفسك.</p></div>
    <div class="row"><button class="btn sm ${cover === "" ? "" : "plain"}" data-c="">كله ظاهر</button><button class="btn sm ${cover === "ar" ? "" : "plain"}" data-c="ar">غطّي العربي</button><button class="btn sm ${cover === "it" ? "" : "plain"}" data-c="it">غطّي الإيطالي</button></div></div>`;
    if (node.pills && node.pills.length) h += `<div class="grid2" style="margin-top:10px">${node.pills.map(p => `<div class="pillbox"><b>حبّة جرامر: ${esc(p.t)}</b>${rich(p.b)}</div>`).join("")}</div>`;
    h += `</section><section class="card ${cover ? "cov" : ""}" style="padding:6px 10px"><div class="scroll"><table class="tbl sheet"><thead><tr><th>#</th><th>بالإيطالي</th><th></th><th>المعنى</th><th>مثال</th><th></th></tr></thead><tbody>`;
    ids.forEach((i, k) => {
      const it = C.items[i]; const f = P.s[i] && P.s[i][4];
      const itCell = `<span class="it">${esc(it.it)}</span>${it.art ? `<span class="tag" dir="ltr">${esc(it.art)}</span>` : ""}${it.pl ? `<span class="tag" dir="ltr">pl. ${esc(it.pl)}</span>` : ""}`;
      h += `<tr><td class="n">${k + 1}</td><td class="w ${cover === "it" ? "cv" : ""}">${itCell}</td><td>${spk(it.it)}</td><td class="${cover === "ar" ? "cv" : ""}"><b>${esc(it.ar)}</b>${it.opp ? `<br>↔ ${I(it.opp)} <span class="small">${esc(it.oppAr || "")}</span>` : ""}${it.lit ? `<br><span class="small">حرفيًا: ${esc(it.lit)}</span>` : ""}</td><td class="exc">${it.full ? `${I(it.full)} ${spk(it.full)}<br><span class="small">${esc(it.exAr || "")}</span>` : ""}${it.note ? `<div class="note">${rich(it.note)}</div>` : ""}${it.br ? `<div class="note">🏛 ${rich(it.br)}</div>` : ""}</td><td>${hardBtn(i)}</td></tr>`;
    });
    h += `</tbody></table></div></section><div class="row"><button class="btn" id="done">خلصت المذاكرة ← تمرين</button><button class="btn ghost" id="sheet">ورقة تمرين</button><button class="btn plain" id="all">اسمع كل الكلمات</button></div>`;
    app.innerHTML = h; bindBack(() => openNode(id));
    app.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { cover = b.dataset.c; draw(); });
    app.querySelectorAll(".cv").forEach(c => c.onclick = () => c.classList.toggle("show"));
    app.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { const i = b.dataset.f, v = !(P.s[i] && P.s[i][4]); emit("f", { i, v }); b.setAttribute("aria-pressed", v); });
    $("#all").onclick = () => sayLines(ids.map(i => C.items[i].it));
    const fin = () => { markStep(id, "learn"); };
    $("#done").onclick = () => { fin(); runStep(id, "prac"); };
    $("#sheet").onclick = () => { fin(); runStep(id, "sheet"); };
  };
  draw();
}

/* ================= interactive session ================= */
function session(cfg) {
  const S = { q: [], need: {}, sc: {}, n: 0, ok: 0, wrong: [], recent: [], log: [], hes1: {}, nh: 0, leech: {}, cat: {}, nf: 0, t0s: performance.now(), dt: 0 };
  const mode = cfg.mode;
  if (mode === "practice") { cfg.ids.forEach(id => S.need[id] = 2); S.q = shuf(cfg.ids).map(id => ({ id })); }
  if (mode === "mixed") { S.q = cfg.specs.slice(); S.q.forEach(x => { if (x.id) S.need[x.id] = 1; }); }
  if (mode === "review" || mode === "flags" || mode === "phr") { cfg.ids.forEach(id => S.need[id] = 1); S.q = cfg.ids.map(id => ({ id })); }
  if (mode === "gram") { cfg.ids.forEach(id => S.need[id] = 1); const q = shuf(cfg.ids).map(id => ({ id })); q.forEach((x, i) => { S.q.push(x); if (cfg.gens.length && i % 2 === 1) S.q.push({ gen: rnd(cfg.gens) }); }); }
  if (mode === "test" || mode === "ai" || mode === "placement") S.q = cfg.specs.slice();
  const totalNeed = Object.values(S.need).reduce((a, b) => a + b, 0) || S.q.length;
  const remaining = () => mode === "test" || mode === "ai" || mode === "placement" || mode === "mixed" ? S.q.length : Object.values(S.need).reduce((a, b) => a + Math.max(0, b), 0);
  function interleave() {
    const old = learnedIds().filter(id => !cfg.ids.includes(id)); if (!old.length) return null;
    const t = nowM(), due = old.filter(id => P.s[id][1] <= t);
    return { id: rnd(due.length ? due : old.sort((a, b) => P.s[a][0] - P.s[b][0]).slice(0, 12)) };
  }
  function nextSpec() {
    if (mode === "endless") return endlessPick(S.recent);
    if (mode === "practice" && S.n % 4 === 3) { const x = interleave(); if (x) return x; }
    if (mode === "review" && cfg.gens && cfg.gens.length && S.n % 5 === 4 && !S.lastGen) { S.lastGen = 1; return { gen: rnd(cfg.gens) }; } S.lastGen = 0;
    while (S.q.length) { const s = S.q.shift(); if (s.gen || s.story || s.ai || mode === "test" || mode === "ai" || mode === "placement") return s; if (S.need[s.id] > 0) return s; }
    return null;
  }
  let guard = 0;
  function step() {
    const spec = nextSpec(); if (!spec) return finish(); S.cur = spec; QAWAY = false; S.t0 = performance.now();
    try { render(spec); guard = 0; if (cfg.exam) { const hb = $("#hint"); if (hb) hb.remove(); const k = $("#qc .qk"); if (k) k.insertAdjacentHTML("beforeend", `<span class="small">امتحان مستوى · سؤال ${S.n + 1} من ${S.n + S.q.length + 1} · مفيش تصحيح لحد الآخر</span>`); } } catch (e) { logErr("render", e, spec); if (++guard < 5) return step(); return finish(); }
    setTimeout(() => { const box = $("#qc"); if (box && S.cur === spec && !box.querySelector(".opt:not(:disabled),#ti,.tile,#lgo,#nx,#ml .opt")) { logErr("stuck", "no controls", spec); box.insertAdjacentHTML("beforeend", `<div class="note">السؤال ده فيه مشكلة عندي — اتسجلت وهصلّحها. <button class="btn sm" id="skipBad">تخطّاه ←</button></div>`); $("#skipBad").onclick = step; } }, 400);
  }
  function catOf(spec) { if (spec.ph || (cfg.ph && spec.id && isPh(spec.id))) return "ph"; if (spec.gen) return isGramGen(spec.gen) ? "gr" : "rv"; if (spec.story) return "st"; if (spec.id && isGramItem(spec.id)) return "gr"; const r = spec.id && P.s[spec.id]; return r && r[7] && r[7] < dayStart() && (r[2] + r[3]) > 0 ? "rv" : "nw"; }
  function render(spec) {
    view = "q"; scrollTo(0, 0);
    const prog = mode === "endless" ? 0 : Math.round((1 - remaining() / Math.max(1, totalNeed)) * 100);
    let h = nav("", LOC.step ? null : cfg.title) + `<div class="row" style="justify-content:space-between;margin-bottom:8px"><span class="small">${mode === "endless" ? `سؤال ${S.n + 1} · ${S.ok} صح` : `${S.n} اتحلّوا · ${S.ok} صح`}</span><button class="flag" id="stop">أنهي الجلسة وقيّمني</button></div>${mode === "endless" ? "" : `<div class="meter" style="margin-bottom:12px"><i style="width:${prog}%"></i></div>`}`;
    h += `<section class="card" id="qc" style="max-width:760px;margin-inline:auto"></section>`;
    app.innerHTML = h; bindBack(cfg.back || home);
    $("#stop").onclick = () => endSession(false);
    const box = $("#qc");
    if (spec.gen) { let g = C.gens[spec.gen].make(); if (spec.per != null) for (let k = 0; k < 40 && g.per !== spec.per; k++) g = C.gens[spec.gen].make(); return renderGen(box, g, answered); }
    if (spec.story) return renderStoryQ(box, spec, answered);
    if (spec.ai) return renderAI(box, spec.ai, answered);
    const id = spec.id, it = C.items[id];
    let lv = lvl(id);
    if (mode === "practice") lv = Math.max(lv, (S.sc[id] || 0) * 2 + 1);
    if (mode === "test") lv = Math.max(2, lv);
    if (mode === "review" || mode === "endless" || mode === "flags") lv = Math.max(1, lv + (hardLv(id) ? 0 : 1));
    if (P.s[id] && P.s[id][11]) lv = Math.max(0, lv - 1); /* failed a harder format last time: step down once */
    if (isLeech(id) && !S.leech[id] && mode !== "test" && mode !== "placement") { S.leech[id] = 1; spec.afterCard = 1; return leechCard(box, it, () => render(spec)); }
    if (cfg.ph && isPh(id) && mode !== "test") {
      S.card = S.card || {};
      if (cfg.newIds && cfg.newIds.includes(id) && !S.card[id]) { S.card[id] = 1; spec.afterCard = 1; return newPhCard(box, it, () => render(spec)); }
      spec.ph = 1; spec.t = spec.t && !spec.afterCard ? spec.t : phType(id, cfg.mcOnly);
    }
    const t = spec.t || pickType(id, lv); spec.t = t;
    renderItemQ(box, it, t, mode === "practice" ? cfg.ids : null, answered);
    if (spec.ph) phTimer(box, spec, it);
  }
  function answered(ok, info) {
    try { answered0(ok, info); } catch (e) { logErr("answer", e, S.cur); const box = $("#qc"); if (box && !$("#nx")) { box.insertAdjacentHTML("beforeend", `<div class="row" style="margin-top:10px"><button class="btn" id="nx">التالي ←</button></div>`); $("#nx").onclick = step; } }
  }
  function answered0(ok, info) {
    info = info || {};
    const spec = S.cur; const ct = catOf(spec); const c = S.cat[ct] || (S.cat[ct] = [0, 0]); c[0]++; if (ok) c[1]++;
    S.n++; if (ok) S.ok++;
    const dt = performance.now() - (S.t0 || performance.now());
    const tk = spec.gen ? "gen" : spec.story ? "story" : spec.ai ? "ai" : spec.t;
    const qel = document.querySelector("#qc .q"), ql = qel ? qel.textContent.length : 40, base = baseRT(tk, ql);
    let hes = ok && (QAWAY || dt > Math.max(base * 2, base + 5000)) ? (QAWAY ? "away" : "slow") : null;
    if (spec.ph) { clearTimeout(PHT); const dtp = performance.now() - (spec.t0 || S.t0); hes = ok && (QAWAY || dtp > spec.lim) ? (QAWAY ? "away" : "slow") : null; }
    const fastWrong = !ok && !QAWAY && !info.idk && dt < base * .6 && dt > 900;
    if (fastWrong) { info.conf = 1; S.nf++; } S.dt += Math.min(dt, 120000);
    const A = { ok, h: !!hes }; /* ONE event per answer (was 4): keeps storage and sync small for months */
    if (ok && !hes && !spec.ph) A.rt = [tk, Math.round(dt), ql];
    if (spec.ph && ok && !QAWAY && !info.soft) { const dtp = performance.now() - (spec.t0 || S.t0); if (dtp < spec.lim * 3) A.pr = [phKey(spec.typed), Math.round(dtp / spec.units)]; }
    if (hes) { info.hes = hes; S.nh++; }
    if (mode !== "placement") A.k = 1; S.log.push({ spec, ok, hes });
    if (cfg.m) A.m = cfg.m;
    const ek = [];
    if (spec.gen && isGramGen(spec.gen)) { ek.push("gen:" + spec.gen); if (info.per != null && spec.gen.startsWith("conj")) ek.push("per:" + info.per); }
    if (spec.ph && (spec.t === "pht" || spec.t === "phf") && !info.idk && spec.id) { const it0 = C.items[spec.id]; const full = spec.t === "phf" ? words(it0.it)[0] + " " + (info.typed || "") : (info.typed || ""); if (ok) ek.push("form"); else if (formSlip(full, it0.it)) { ek.push("form"); info.formSlip = 1; } }
    if (ek.length && mode !== "placement") A.ek = ek;
    let hdChk = null;
    if (spec.id && C.items[spec.id] && mode !== "ai" && mode !== "placement") {
      if (info.ids) info.ids.forEach(i => emit("g", { i, ok: true, s: true }));
      const gp = { i: spec.id, ok, s: !!info.soft, h: !!hes }; if (info.w) gp.w = info.w; if (spec.ph) gp.p = 1; if (fastWrong) gp.f = 1; if (info.ty) gp.ty = 1;
      const r0 = P.s[spec.id], over = info.ty && (!r0 || r0[0] < 3); if (over) gp.x = 1;
      const h0 = hardLv(spec.id);
      if (spec.afterCard && ok) { /* just saw it on the card: not real recall. no credit, ask again in a few questions */
        spec.afterCard = 0; info.cardEcho = 1; const back = { id: spec.id }; if (S.need[spec.id] !== undefined) S.need[spec.id] = Math.max(S.need[spec.id], 1); S.q.splice(Math.min(S.q.length, 4 + Math.floor(Math.random() * 2)), 0, back);
      } else if (!(cfg.exam && !known(spec.id))) A.g = gp; /* exam: never-studied items don't enter your memory/review queue */
      hdChk = () => { if (hardLv(spec.id) < h0) setTimeout(() => toast(`نزّلت «${C.items[spec.id].it}» لـ ${STARS(hardLv(spec.id)) || "مش صعبة"} لإنك بقيت ثابت فيها — لو لسه شايفها صعبة دوس «صعبة» تاني`), 300); };
      if (info.cardEcho) { }
      else if (ok && hes && S.need[spec.id] !== undefined && !S.hes1[spec.id]) { S.hes1[spec.id] = 1; S.q.splice(Math.min(S.q.length, 3 + Math.floor(Math.random() * 3)), 0, { id: spec.id }); }
      else if (ok) { S.sc[spec.id] = (S.sc[spec.id] || 0) + 1; if (S.need[spec.id] !== undefined) S.need[spec.id]--; }
      else if (S.need[spec.id] !== undefined) { S.need[spec.id] = Math.max(S.need[spec.id], 1); S.q.splice(Math.min(S.q.length, (fastWrong ? 4 : 2) + Math.floor(Math.random() * 3)), 0, { id: spec.id }); }
    }
    const qk = spec.gen ? "gen:" + spec.gen + ":" + Math.floor(hash01(stripHTML(($("#qc .q") || {}).innerHTML || "")) * 1e6) : spec.story ? "st:" + spec.story + (spec.cult ? "c" : "") + spec.qi : null;
    const trp = { s: srcOf(spec), ok }; if (qk) trp.q = qk;
    if (mode !== "placement" && srcOf(spec)) A.tr = trp;
    const al0 = emit("a", A); if (hdChk) hdChk();
    const al = mode === "placement" || !srcOf(spec) ? null : (al0 || (spec.id && C.items[spec.id] ? (ok ? null : (errCount(srcOf(spec)) >= ALERT_N ? "strong" : errCount(srcOf(spec)) >= ALERT_N - 2 ? "soft" : null)) : null));
    if (!ok) S.wrong.push(spec);
    if (!ok && mode === "test" && cfg.requeue) { const k = spec.id || spec.gen; S.rq = S.rq || {}; if ((S.rq[k] || 0) < 2) { S.rq[k] = (S.rq[k] || 0) + 1; S.q.splice(Math.min(S.q.length, 3), 0, spec.gen ? { gen: spec.gen } : { id: spec.id, t: spec.t }); } }
    S.recent.push(spec.id || spec.gen); if (S.recent.length > 6) S.recent.shift();
    save();
    showFB(ok, spec, info, al);
  }
  function showFB(ok, spec, info, al) {
    if (cfg.exam) { S.exlog = S.exlog || []; S.exlog.push({ spec, ok, typed: info.typed, w: info.w }); return step(); }
    const box = $("#qc");
    box.querySelectorAll("button.opt,button.tile,input,textarea,#chk,#hint,#idk").forEach(x => x.disabled = true);
    const it = spec.id ? C.items[spec.id] : null;
    let h = `<div class="fb"><h3 class="${ok ? "y" : "x"}">${ok && info.hes ? "صح — بس مش بثقة" : ok ? (info.near ? "صح، بس خلي بالك من الإملاء" : rnd(["صح", "Esatto!", "Perfetto!", "تمام", "Bravo!"])) : rnd(["لأ — شوف الصح", "مش هي، وهترجعلك تاني", "غلط، ركّز في دي"])}</h3>`;
    if (info.typed !== undefined && (!ok || info.near)) h += `<p class="small">انت كتبت: ${I(info.typed || "—")}</p>`;
    if (info.hes) h += `<p class="note">${info.hes === "away" ? "خرجت من الصفحة قبل ما تجاوب، فمش هقدر أعتبرها من دماغك." : "خدت وقت أطول من العادي بتاعك في النوع ده من الأسئلة."} هعتبرها لسه مش ثابتة، وهترجعلك تاني قريب.</p>`;
    if (info.extra) h += `<p>${info.extra}</p>`;
    if (it && it.kind === "d") { h += `<div class="ex"><div>${I(it.full)}<br><span class="small">${esc(it.exAr || "")}</span></div>${spk(it.full)}</div>`; if (it.why) h += `<p class="note">${rich(it.why)}</p>`; }
    else if (it) { h += `<p style="margin:4px 0">${I(it.it)} ${spk(it.it)} = <b>${esc(it.ar)}</b>${it.reg ? ` <span class="regt">${esc(it.reg)}</span>` : ""}${it.opp ? ` ↔ ${I(it.opp)} = <b>${esc(it.oppAr || "")}</b>` : ""}</p>`; if (it.lit) h += `<p class="small">حرفيًا: «${esc(it.lit)}»</p>`; if (it.br) h += `<p class="note">🏛 ${rich(it.br)}</p>`; if (it.full) h += `<div class="ex"><div>${I(it.full)}<br><span class="small">${esc(it.exAr || "")}</span></div>${spk(it.full)}</div>`; if (it.note) h += `<p class="note">${rich(it.note)}</p>`; }
    if (!ok && info.conf) h += `<div class="confbox"><b>غلطة واثقة ⚡</b> جاوبت بسرعة وكنت متأكد — وده بالظبط النوع اللي لو ركّزت فيه دلوقتي مش هيتكرر. بص على الصح كويس، وهترجعلك بعد شوية.</div>`;
    if (it && !ok) { const cw = confusedWith(it.id).concat(info.w && C.items[info.w] ? [info.w] : []).filter((x, i, a) => a.indexOf(x) === i).slice(0, 2); if (cw.length) h += `<div class="cmp"><b>${confusedWith(it.id).length ? "بتخلط بين دول — بص على الفرق:" : "الفرق:"}</b>${[it.id, ...cw].map(x => `<div>${I(C.items[x].it)} = ${esc(C.items[x].ar)}${C.items[x].full ? `<br><span class="small">${I(C.items[x].full)}</span>` : ""}</div>`).join("")}</div>`; }
    if (!ok && al) h += alertHTML(srcOf(spec), al);
    if (!ok) { const rule = spec.gen && isGramGen(spec.gen) ? C.gens[spec.gen].after : it && it.kind === "d" ? it.node : null; if (rule && isGramNode(rule)) h += `<div class="rulebox"><b>افتكر القاعدة: <span class="it">${esc(C.nodes[rule].title)}</span></b> — ${esc(C.nodes[rule].ar)}${C.nodes[rule].tip ? `<br>${rich(C.nodes[rule].tip)}` : ""}<br><span class="small">اتسجلت في خريطة غلطاتك، وهترجعلك أكتر لحد ما تثبت.</span></div>`; }
    if (!ok && info.formSlip) h += `<div class="rulebox"><b>دي غلطة جرامر، مش حفظ:</b> الكلمة صح بس نهايتها غلط (تصريف أو مذكر/مؤنث). اتسجلت في خريطة غلطاتك.</div>`;
    h += `<div class="row" style="margin-top:10px"><button class="btn" id="nx">التالي ←</button>${it ? hardBtn(it.id) : ""}<span class="small">أو Enter</span></div></div>`;
    box.insertAdjacentHTML("beforeend", h);
    $("#nx").onclick = step; $("#nx").focus();
    if (it && audioOK() && !ok) say(it.full || it.it);
  }
  function record() { if (S.rec || !S.n || mode === "placement") return; S.rec = 1; const pk = k => S.cat[k] ? S.cat[k] : undefined; emit("ses", { m: mode, ti: String(cfg.title || "").slice(0, 60), n: S.n, ok: S.ok, gr: pk("gr"), rv: pk("rv"), nw: pk("nw"), st: pk("st"), h: S.nh, f: S.nf, d: Math.round((performance.now() - S.t0s) / 1000) }); }
  function endSession(natural) {
    clearTimeout(PHT);
    if (natural && cfg.chainNext) { record(); return cfg.chainNext(S); }
    if (!natural) CHAIN = null;
    if (!S.n) return (cfg.back || home)();
    record();
    const after = natural ? (mode === "endless" || mode === "flags" ? () => resultView(S, cfg) : () => cfg.onDone(S)) : (cfg.back || home);
    evalView(S, cfg, after, natural);
  }
  function finish() {
    if (mode === "test" || mode === "ai" || mode === "placement") { record(); return cfg.onDone(S); }
    endSession(true);
  }
  step();
}
document.addEventListener("keydown", e => {
  if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
  if (e.key === "Enter") { const n = $("#nx"); if (n) { e.preventDefault(); n.click(); } return; }
  const k = parseInt(e.key, 10);
  if (k >= 1 && k <= 6) { const bs = [...document.querySelectorAll("#qc .opts .opt:not(:disabled)")]; if (bs[k - 1]) bs[k - 1].click(); }
});

/* ---------- item question renderers ---------- */
function mcHTML(opts, cls) { return `<div class="opts ${cls || ""}">${opts.map((o, i) => `<button class="opt" data-i="${i}"><span class="n">${i + 1}</span><span>${o.h}</span></button>`).join("")}</div>`; }
function bindMC(box, opts, cb) {
  box.querySelectorAll(".opts .opt").forEach(b => b.onclick = () => {
    const o = opts[+b.dataset.i]; b.classList.add(o.ok ? "ok" : "bad");
    if (!o.ok) { const j = opts.findIndex(x => x.ok); box.querySelectorAll(".opts .opt")[j].classList.add("ok"); }
    cb(o.ok, o);
  });
}
function typedHTML(ph) { return `<form class="typ" id="tf"><input id="ti" autocomplete="off" autocapitalize="off" spellcheck="false" dir="ltr" placeholder="${ph || "اكتب هنا…"}"><button class="btn" id="chk">تأكيد</button><button type="button" class="btn plain" id="hint">تلميح</button><button type="button" class="btn plain" id="idk">مش عارف</button></form><p class="small" id="hintTxt"></p>`; }
let LEX = null;
function lexicon() {
  if (LEX) return LEX; LEX = new Set(Object.keys(DICT).concat(Object.keys(DFORMS)));
  const add = t => String(t || "").toLowerCase().split(/[^a-zàèéìòùó']+/).forEach(w => { if (w.length > 1) LEX.add(norm(w)); });
  Object.values(C.items).forEach(it => { add(it.it); add(it.full); add(it.opp); add(it.ex); });
  Object.keys(C.verbs || {}).forEach(v => { const f = C.verbs[v]; add(v); if (f && typeof f === "object") Object.values(f).forEach(add); });
  return LEX;
}
/* is the typed text a *different real form* (parla for parlo, cara for caro, sai for sei) rather than a spelling slip? */
function realDifferentForm(v, a) {
  const tv = norm(v).split(" "), ta = norm(a).split(" "); if (tv.length !== ta.length) return false;
  const L = lexicon();
  for (let i = 0; i < tv.length; i++) { const x = tv[i], y = ta[i]; if (x === y) continue; if (x.length > 1 && x.slice(0, -1) === y.slice(0, -1)) return true; if (L.has(x)) return true; }
  return false;
}
function checkTyped(v, answers, strict) {
  const n = norm(v); if (!n) return { ok: false };
  for (const a of answers) { const m = norm(a); if (n === m) { const exact = plain(v) === plain(a); return { ok: true, near: !exact && /[àèéìòù]/i.test(a) && !/[àèéìòù]/i.test(v) ? "accent" : false }; } }
  if (strict === "loose") { for (const a of answers) { const m = norm(a); if (lev(n, m) <= Math.max(2, Math.floor(m.length / 6)) && !realDifferentForm(v, a) && n.split(" ").length === m.split(" ").length) return { ok: true, near: "spell" }; } return { ok: false }; }
  if (strict) return { ok: false };
  for (const a of answers) { const m = norm(a); if (m.length > 3 && lev(n, m) <= Math.max(1, Math.floor(m.length / 9)) && !realDifferentForm(v, a)) return { ok: true, near: "spell" }; }
  return { ok: false };
}
function bindTyped(box, answers, cb, strict) {
  let hints = 0; const main = answers[0];
  $("#ti").focus();
  $("#tf").onsubmit = e => { e.preventDefault(); const v = $("#ti").value; if (!v.trim()) return; const r = checkTyped(v, answers, strict); cb(r.ok, { typed: v, near: r.near, soft: hints > 0 || !!r.near, extra: r.ok && r.near ? `الصح بالظبط: ${I(main)}` : "" }); };
  $("#hint").onclick = () => { hints++; const w = words(main).map(x => x.slice(0, Math.min(x.length, hints)) + (x.length > hints ? "…" : "")).join(" "); $("#hintTxt").innerHTML = "أول الحروف: " + I(w); $("#ti").focus(); };
  $("#idk").onclick = () => cb(false, { typed: "", idk: 1 });
}
const blankH = s => esc(s).replace("___", '<span class="blank"></span>');
/* builds prompt + options for one item & type; used by session and worksheet */
function buildQ(it, t, scope) {
  const q = { t };
  if (t === "rec") { q.p = `${I(it.it)}`; q.say = it.it; q.mc = shuf([it, ...pool(it, 3, "ar", scope)]).map(x => ({ h: esc(x.ar), ok: x.id === it.id, id: x.id })); }
  if (t === "rec_ar") { q.p = `«${esc(it.ar)}»`; q.mc = shuf([it, ...pool(it, 3, "it", scope)]).map(x => ({ h: I(x.it), ok: x.id === it.id, id: x.id })); }
  if (t === "listen") { q.p = `${spk(it.it)} <span class="small">دوس واسمع تاني لو محتاج</span>`; q.autoSay = it.it; q.mc = shuf([it, ...pool(it, 3, "ar", scope)]).map(x => ({ h: esc(x.ar), ok: x.id === it.id, id: x.id })); }
  if (t === "sit") { q.p = esc(it.sit); q.mc = shuf([it, ...pool(it, 3, "it", scope)]).map(x => ({ h: I(x.it), ok: x.id === it.id, id: x.id })); }
  if (t === "cloze") { q.p = `<span class="it">${blankH(it.blank)}</span><br><span class="small">${esc(it.exAr || it.ar)}</span>`; q.mc = shuf([it, ...pool(it, 3, "ans", scope)]).map(x => ({ h: I(x.ans), ok: x.id === it.id, id: x.id })); }
  if (t === "art") { q.p = `<span class="blank"></span> ${I(it.it)} <span class="small">(${esc(it.ar)})</span>`; q.mc = ["il", "lo", "la", "l'"].map(a => ({ h: I(a), ok: a === it.art })); }
  if (t === "gram") { q.p = `<span class="it">${blankH(it.blank)}</span>${it.exAr ? `<br><span class="small">${esc(it.exAr)}</span>` : ""}`; q.mc = shuf(uniqBy([it.ans, ...(it.d || [])], plain).slice(0, 4)).map(a => ({ h: I(a), ok: a === it.ans })); }
  if (t === "cloze_t" || t === "gram_t") { q.p = `<span class="it">${blankH(it.blank)}</span><br><span class="small">${esc(it.exAr || it.ar)}</span>`; q.typed = [it.ans]; }
  if (t === "opp" || t === "opp_t") {
    const rev = Math.random() < .5, a = rev ? it.opp : it.it, aAr = rev ? it.oppAr : it.ar, b = rev ? it.it : it.opp;
    q.p = `عكس ${I(a)} <span class="small">(${esc(aAr || "")})</span>؟`;
    if (t === "opp_t") q.typed = [b];
    else { const others = shuf(Object.values(C.items).filter(x => x.opp && x.id !== it.id)).flatMap(x => [x.it, x.opp]); const near = shuf(Object.values(C.items).filter(x => x.g && x.g === it.g && x.id !== it.id && !x.opp)).map(x => x.it); q.mc = shuf([{ h: I(b), ok: true }, ...uniqBy(near.concat(others), plain).filter(x => plain(x) !== plain(b) && plain(x) !== plain(a)).slice(0, 3).map(x => ({ h: I(x), ok: false }))]); }
  }
  if (t === "idm") { const d = pool(it, 3, "ar", scope).map(x => x.ar); q.p = `${I(it.it)}<br><span class="small">حرفيًا: «${esc(it.lit)}» — بس الإيطاليين يقصدوا بيها إيه؟</span>`; q.mc = shuf([{ h: esc(it.ar), ok: true }, ...d.slice(0, 3).map(x => ({ h: esc(x), ok: false }))]); }
  if (t === "prod") { q.p = `«${esc(it.ar)}»`; q.typed = [it.it, ...(it.alt || [])]; }
  const phAns = () => phAlts(it);
  if (t === "phs" || t === "pht") { q.p = phPrompt(it) + (t === "pht" && it.sit ? `<br><span class="small">(${esc(it.ar)})</span>` : ""); if (t === "pht") q.typed = phAns(); else q.mc = shuf([it, ...phPool(it, 3, "it")]).map(x => ({ h: I(x.it), ok: x.id === it.id, id: x.id })); }
  if (t === "phr") { q.p = I(it.it); q.mc = shuf([it, ...phPool(it, 3, "ar")]).map(x => ({ h: esc(x.ar), ok: x.id === it.id, id: x.id })); }
  if (t === "phf") { const w = words(it.it); q.p = `${phPrompt(it)}${it.sit ? ` <span class="small">(${esc(it.ar)})</span>` : ""}<br><span class="it" dir="ltr">${esc(w[0])} …</span>`; q.typed = uniqBy(phAns().filter(a => norm(words(a)[0]) === norm(w[0])).map(a => words(a).slice(1).join(" ")), norm); }
  if (t === "dict") { q.p = `${spk(it.it)} <span class="small">اسمع واكتب بالإيطالي</span>`; q.autoSay = it.it; q.typed = [it.it, ...(it.alt || [])]; }
  return q;
}
function renderItemQ(box, it, t, scope, cb) {
  if (it.roll) it.roll();
  let h = `<div class="qk"><span>${TITLE[t]}</span><span>${esc(C.nodes[it.node] ? C.nodes[it.node].title : "")} · مستوى ${lvl(it.id)}</span></div>`;
  if (t === "tf") {
    const real = Math.random() < .5; const o = real ? it : pool(it, 1, "ar", scope)[0] || it; const truth = o.id === it.id;
    h += `<p class="q">${I(it.it)} ${audioOK() ? spk(it.it) : ""}<br>معناها: «${esc(o.ar)}»</p><div class="opts two"><button class="opt" data-i="0"><b>صح</b></button><button class="opt" data-i="1"><b>غلط</b></button></div>`;
    box.innerHTML = h; const opts = [{ ok: truth }, { ok: !truth }]; bindMC(box, opts, ok => cb(ok, { extra: !truth ? `«${esc(o.ar)}» ده معنى ${I(o.it)}` : "" })); return;
  }
  if (t === "order") {
    const ws = words(it.full); let tiles = shuf(ws.map((w, i) => ({ w, i }))); if (tiles.map(x => x.w).join(" ") === it.full && ws.length > 2) tiles = tiles.reverse();
    const picked = [];
    h += `<p class="q" style="font-size:18px">«${esc(it.exAr || it.ar)}»</p><div class="tiles" id="dst"></div><div class="tiles" id="src" style="border-style:solid"></div><div class="row"><button class="btn" id="chk">تأكيد</button><button class="btn plain" id="idk">مش عارف</button></div>`;
    box.innerHTML = h;
    const paint = () => {
      $("#dst").innerHTML = picked.map((t, k) => `<button class="tile" data-k="${k}">${esc(t.w)}</button>`).join("");
      $("#src").innerHTML = tiles.map((t, k) => `<button class="tile" data-s="${k}"${picked.includes(t) ? " disabled" : ""}>${esc(t.w)}</button>`).join("");
      box.querySelectorAll("#dst .tile").forEach(b => b.onclick = () => { picked.splice(+b.dataset.k, 1); paint(); });
      box.querySelectorAll("#src .tile").forEach(b => b.onclick = () => { picked.push(tiles[+b.dataset.s]); paint(); });
    };
    paint();
    $("#chk").onclick = () => { const v = picked.map(t => t.w).join(" "); cb(norm(v) === norm(it.full), { typed: v }); };
    $("#idk").onclick = () => cb(false, { typed: picked.map(t => t.w).join(" ") });
    return;
  }
  if (t === "match") {
    const set = shuf([it, ...pool(it, 4, "ar", scope)]).slice(0, 5);
    const L = shuf(set), Rr = shuf(set); let sel = null, miss = 0, left = set.length;
    h += `<p class="small">دوس على كلمة إيطالي وبعدين على معناها</p><div class="match"><div class="opts" id="ml">${L.map(x => `<button class="opt" data-id="${x.id}">${I(x.it)}</button>`).join("")}</div><div class="opts" id="mr">${Rr.map(x => `<button class="opt" data-id="${x.id}">${esc(x.ar)}</button>`).join("")}</div></div>`;
    box.innerHTML = h;
    box.querySelectorAll("#ml .opt").forEach(b => b.onclick = () => { box.querySelectorAll("#ml .opt").forEach(x => x.classList.remove("sel")); b.classList.add("sel"); sel = b.dataset.id; if (audioOK()) say(C.items[sel].it); });
    box.querySelectorAll("#mr .opt").forEach(b => b.onclick = () => {
      if (!sel) return;
      if (b.dataset.id === sel) { box.querySelectorAll(`[data-id="${CSS.escape(sel)}"]`).forEach(x => x.classList.add("gone")); sel = null; left--; if (!left) cb(miss <= 1, { ids: set.filter(x => x.id !== it.id).map(x => x.id), extra: miss ? `غلطت ${miss} مرة في التوصيل` : "" }); }
      else { miss++; b.classList.add("bad"); setTimeout(() => b.classList.remove("bad"), 500); }
    });
    return;
  }
  const q = buildQ(it, t, scope);
  h += `<p class="q">${q.p} ${q.say && audioOK() ? spk(q.say) : ""}</p>`;
  if (q.autoSay) setTimeout(() => say(q.autoSay), 150);
  if (q.mc) { box.innerHTML = h + mcHTML(q.mc, q.mc.length === 4 && t !== "cloze" ? "two-col" : ""); bindMC(box, q.mc, (ok, o) => cb(ok, { w: o && !o.ok ? o.id : null })); }
  else { box.innerHTML = h + typedHTML(); bindTyped(box, q.typed, (ok, inf) => cb(ok, Object.assign(inf || {}, { ty: 1 })), t === "pht" || t === "phf" ? "loose" : t === "gram_t" || t === "opp_t" || it.kind === "d"); }
}
/* "leech": something you keep failing. Before asking again, show it differently instead of hammering the same question */
function leechCard(box, it, go) {
  const r = P.s[it.id], cw = confusedWith(it.id);
  const parts = words(it.it).length > 2 ? `<p class="small">قسّمها: ${words(it.it).map(w => I(w)).join(" · ")}</p>` : "";
  box.innerHTML = `<div class="qk"><span>دي بتقف معاك (${r[8]} مرات غلط) — خلينا نبصلها من زاوية تانية</span></div>
  <div class="leech"><p class="q" style="margin:0">${I(it.it)} = <b>${esc(it.ar)}</b></p>${parts}${it.full ? `<div class="ex"><div>${I(it.full)}<br><span class="small">${esc(it.exAr || "")}</span></div></div>` : ""}${it.note ? `<p class="note">${rich(it.note)}</p>` : ""}${it.br ? `<p class="note">🏛 ${rich(it.br)}</p>` : ""}${cw.length ? `<p class="small">وخلي بالك متلخبطهاش مع: ${cw.map(x => I(C.items[x].it) + " = " + esc(C.items[x].ar)).join("، ")}</p>` : ""}
  <p class="small">بص عليها ١٠ ثواني، قولها في سرّك مرتين، وبعدين هسألك.</p></div><div class="row"><button class="btn" id="lgo">جاهز، اسألني</button></div>`;
  $("#lgo").onclick = go; $("#lgo").focus();
}
function renderGen(box, g, cb) {
  let h = `<div class="qk"><span>${esc(g.kind || "تمرين")}</span><span>تمرين متولّد</span></div><p class="q">${g.q}</p>`;
  if (g.speak) setTimeout(() => say(g.speak), 150);
  const fbx = { extra: g.fb || "", per: g.per };
  if (g.mc) { const opts = shuf(g.mc); box.innerHTML = h + mcHTML(opts, "two-col"); bindMC(box, opts, ok => cb(ok, fbx)); }
  else { box.innerHTML = h + typedHTML(g.ph); bindTyped(box, g.typed, (ok, info) => cb(ok, Object.assign(info, fbx, { ty: 1 })), true); }
}
const storyQ = spec => { const node = C.nodes[spec.story]; return spec.cult ? node.culture.qs[spec.qi] : node.story.qs[spec.qi]; };
const optH = o => /[؀-ۿ]/.test(o) ? esc(o) : I(o);
function renderStoryQ(box, spec, cb) {
  const node = C.nodes[spec.story], q = storyQ(spec);
  const opts = shuf(q.o.map((o, i) => ({ h: optH(o), ok: i === q.a })));
  box.innerHTML = `<div class="qk"><span>${spec.cult ? "سؤال على المعلومة" : "سؤال على القصة: " + esc(node.story.title)}</span></div><p class="q">${optH(q.q)}</p>` + mcHTML(opts);
  bindMC(box, opts, ok => cb(ok, { extra: q.why ? esc(q.why) : "" }));
}
function renderAI(box, q, cb) {
  const opts = shuf(q.options.map((o, i) => ({ h: I(o), ok: i === q.answer })));
  box.innerHTML = `<div class="qk"><span>سؤال جديد</span></div><p class="q">${q.it ? `<span class="it">${blankH(q.it)}</span><br>` : ""}<span style="font-size:17px">${esc(q.ar || "")}</span></p>` + mcHTML(opts);
  bindMC(box, opts, ok => cb(ok, { extra: esc(q.explain || "") }));
}

/* ================= worksheet: all questions on one page ================= */
function sheetType(id) {
  const it = C.items[id]; if (it.kind === "d") return rnd(["gram", "gram_t", "gram_t"]);
  const L = lvl(id);
  const c = (L <= 1 ? ["rec_ar", "rec", "cloze", "sit", "art"] : ["cloze", "cloze_t", "prod", "rec_ar", "sit", "cloze_t"]).filter(t => canType(it, t, true));
  return rnd(c.length ? c : ["rec_ar"]);
}
function worksheet(cfg) {
  view = "sheet"; scrollTo(0, 0);
  const ids = cfg.ids.filter(i => C.items[i]);
  if (!ids.length && !(cfg.gens || []).length) { toast("مفيش أسئلة هنا لسه"); return (cfg.back || home)(); }
  let specs = [];
  const n = cfg.n || 30, gcount = (cfg.gens || []).length ? Math.round(n * .25) : 0, scount = cfg.story ? 3 : 0;
  let pick = shuf(ids); while (pick.length && pick.length < n - gcount - scount) pick = pick.concat(shuf(ids));
  pick.slice(0, n - gcount - scount).forEach(id => { const t = sheetType(id); specs.push({ id, t, q: buildQ(C.items[id], t, ids) }); });
  for (let i = 0; i < gcount; i++) { const g = rnd(cfg.gens), made = C.gens[g].make(); specs.push({ gen: g, q: { p: made.q, mc: made.mc ? shuf(made.mc) : null, typed: made.typed, fb: made.fb } }); }
  if (scount) shuf(C.nodes[cfg.story].story.qs.map((_, i) => i)).slice(0, scount).forEach(qi => { const s = { story: cfg.story, qi }, q = storyQ(s); specs.push(Object.assign(s, { q: { p: optH(q.q), mc: shuf(q.o.map((o, i) => ({ h: optH(o), ok: i === q.a }))) } })); });
  specs = shuf(specs);
  const ans = specs.map(() => null); let graded = false; QAWAY = false; const sheetT0 = performance.now();
  let h = nav("", LOC.step ? null : cfg.title) + `<section class="card"><h1>${esc(cfg.title)}</h1><p class="mute" style="margin:4px 0 0">${specs.length} سؤال في صفحة واحدة. حلّ بالترتيب اللي يريحك، علّم على الصعب، وبعدين «صحّح الكل». تقدر تنسخ الأسئلة وتحلها على ورقة.</p></section>
  <div class="sticky"><div class="row"><button class="btn" id="gradeAll">صحّح الكل</button><button class="btn plain" id="copy">انسخ الأسئلة كنص</button><button class="btn plain" id="again">ورقة جديدة</button><span class="small" id="cnt">0/${specs.length} متجاوب</span></div></div>
  <section class="card ws" style="padding:4px 16px">`;
  specs.forEach((s, i) => {
    const it = s.id ? C.items[s.id] : null;
    h += `<div class="sq" data-i="${i}"><span class="nn">${i + 1}</span><div class="qq"><span class="small">${s.gen ? esc(C.gens[s.gen].label || "تمرين متولّد") : s.story ? "سؤال على القصة" : TITLE[s.t]}</span><br>${s.q.p}${s.q.mc ? `<div class="opts">${s.q.mc.map((o, k) => `<button class="opt" data-k="${k}"><span>${o.h}</span></button>`).join("")}</div>` : `<input dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" data-in="${i}" placeholder="اكتب هنا…">`}</div><div>${it ? `${hardBtn(it.id)}` : ""}</div><div class="ans"></div></div>`;
  });
  h += `</section><div class="row"><button class="btn" id="gradeAll2">صحّح الكل</button></div><div id="sum"></div>`;
  app.innerHTML = h; bindBack(cfg.back || home);
  const cnt = () => { $("#cnt").textContent = `${ans.filter(a => a !== null && a !== "").length}/${specs.length} متجاوب`; };
  app.querySelectorAll(".sq .opt").forEach(b => b.onclick = () => { if (graded) return; const sq = b.closest(".sq"), i = +sq.dataset.i; sq.querySelectorAll(".opt").forEach(x => x.classList.remove("sel")); b.classList.add("sel"); ans[i] = +b.dataset.k; cnt(); });
  app.querySelectorAll("[data-in]").forEach(inp => inp.oninput = () => { ans[+inp.dataset.in] = inp.value; cnt(); });
  app.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { const i = b.dataset.f, v = !(P.s[i] && P.s[i][4]); emit("f", { i, v }); b.setAttribute("aria-pressed", v); });
  $("#again").onclick = () => worksheet(cfg);
  $("#copy").onclick = () => {
    const txt = specs.map((s, i) => `${i + 1}) ${stripHTML(s.q.p)}${s.q.mc ? "\n   " + s.q.mc.map((o, k) => "abcd"[k] + ") " + stripHTML(o.h)).join("   ") : "\n   ________________"}`).join("\n\n");
    navigator.clipboard.writeText(cfg.title + "\n\n" + txt).then(() => toast("اتنسخت. الصقها في أي مكان أو اطبعها."), () => toast("النسخ مش متاح هنا"));
  };
  const gradeAll = () => {
    if (graded) return; graded = true; let ok = 0; const alerts = {}; const away = QAWAY;
    const perQ = (performance.now() - sheetT0) / specs.length, slow = perQ > 45000;
    specs.forEach((s, i) => {
      const sq = app.querySelector(`.sq[data-i="${i}"]`); let good, right;
      if (s.q.mc) { good = ans[i] !== null && s.q.mc[ans[i]] && s.q.mc[ans[i]].ok; right = s.q.mc.find(o => o.ok).h; sq.querySelectorAll(".opt").forEach((b, k) => { if (s.q.mc[k].ok) b.classList.add("ok"); else if (k === ans[i]) b.classList.add("bad"); b.disabled = true; }); }
      else { const r = checkTyped(ans[i] || "", s.q.typed); good = r.ok; right = I(s.q.typed[0]); sq.querySelector("input").disabled = true; }
      if (good) ok++;
      sq.classList.add(good ? "ok" : "bad");
      const it = s.id ? C.items[s.id] : null;
      let a = good ? `<span class="y">✓ صح</span>` : `<span class="x">✗</span> الصح: ${right}`;
      if (it && !good) a += ` · ${it.kind === "d" ? I(it.full) : `${I(it.it)} = ${esc(it.ar)}`}${it.why ? ` · <span class="small">${rich(it.why)}</span>` : ""}`;
      if (s.gen && s.q.fb && !good) a += ` · ${s.q.fb}`;
      sq.querySelector(".ans").innerHTML = a;
      emit("k", { ok: good, h: good && (away || slow) }); if (it) emit("g", { i: it.id, ok: good, s: false, h: good && (away || slow) });
      const al = srcOf(s) ? emit("tr", { s: srcOf(s), ok: good }) : null; if (al === "strong") alerts[srcOf(s)] = 1;
    });
    const sc = Math.round(ok / specs.length * 100); save();
    $("#sum").innerHTML = `<section class="card" style="margin-top:12px"><h2>${sc}٪ — ${ok} صح من ${specs.length}</h2>${away || slow ? `<p class="alert">${away ? "خرجت من الصفحة وانت بتحل" : "خدت وقت طويل جدًا في الورقة"}، فالإجابات الصح هتتحسب صح بس مش «ثابتة»: هترجعلك قريب عشان نتأكد.</p>` : ""}<p class="mute">${sc >= 80 ? "ممتاز. الورقة دي عدّت." : "الغلط اتعلّم عليه وهيرجعلك في المراجعة. اعمل ورقة جديدة بعد شوية."}</p>${Object.keys(alerts).map(a => alertHTML(a, "strong")).join("")}<div class="row"><button class="btn" id="again2">ورقة جديدة</button><button class="btn plain" id="bk2">رجوع</button></div></section>`;
    $("#again2").onclick = () => worksheet(cfg); $("#bk2").onclick = cfg.back || home;
    $("#gradeAll").disabled = $("#gradeAll2").disabled = true;
    $("#sum").scrollIntoView({ behavior: "smooth" });
    if (cfg.onDone) cfg.onDone(sc);
  };
  $("#gradeAll").onclick = gradeAll; $("#gradeAll2").onclick = gradeAll;
}

/* ================= story, culture, grammar lesson ================= */
function storyView(id) {
  const node = C.nodes[id], s = node.story; view = "story"; scrollTo(0, 0);
  let h = nav("") + crumb(node.title) + `<div class="grid2"><section class="card story"><h1 class="it">${esc(s.title)}</h1><p class="small">دوس على أي جملة تشوف ترجمتها وتسمعها.</p><div class="row" style="margin-bottom:6px">${audioOK() ? `<button class="btn sm ghost" id="all">اسمع القصة كلها</button>` : ""}<button class="btn sm plain" id="showAll">اظهر كل الترجمة</button></div>`;
  s.lines.forEach((l, i) => h += `<p data-i="${i}">${I(l[0])}<span class="ar">${esc(l[1])}</span></p>`);
  h += `</section><section class="card"><h3>بعد ما تقرا</h3><p class="mute">${s.qs.length} أسئلة فهم. ولو عايز تحدي: اقفل الترجمة واحكي القصة بصوتك بالإيطالي.</p><button class="btn" id="go">أسئلة الفهم ←</button></section></div>`;
  app.innerHTML = h; bindBack(() => openNode(id));
  app.querySelectorAll(".story p[data-i]").forEach(p => p.onclick = () => { p.classList.toggle("show"); if (p.classList.contains("show") && audioOK()) say(s.lines[+p.dataset.i][0]); });
  const al = $("#all"); if (al) al.onclick = () => sayLines(s.lines.map(l => l[0]));
  $("#showAll").onclick = () => app.querySelectorAll(".story p[data-i]").forEach(p => p.classList.add("show"));
  $("#go").onclick = () => session({ title: "أسئلة على القصة", mode: "test", specs: shuf(s.qs.map((_, i) => ({ story: id, qi: i }))), back: () => storyView(id), onDone: S => { markStep(id, "story"); resultView(S, { title: "القصة", back: () => openNode(id) }); } });
}
function cultureView(id) {
  const node = C.nodes[id], c = node.culture; view = "cult"; scrollTo(0, 0);
  let h = nav("") + crumb(node.title) + `<section class="card gl" style="max-width:820px"><p class="small">إيطاليا</p><h1>${esc(c.title)}</h1>`;
  c.body.forEach(p => h += `<p>${rich(p)}</p>`);
  if (c.lines) { h += `<h3>بالإيطالي</h3><div class="story">`; c.lines.forEach((l, i) => h += `<p data-i="${i}">${I(l[0])}<span class="ar">${esc(l[1])}</span></p>`); h += `</div>`; }
  h += `<div class="row" style="margin-top:12px"><button class="btn" id="go">${c.qs && c.qs.length ? "سؤالين سريعين ←" : "خلصت"}</button></div></section>`;
  app.innerHTML = h; bindBack(() => openNode(id));
  app.querySelectorAll(".story p[data-i]").forEach(p => p.onclick = () => { p.classList.toggle("show"); if (p.classList.contains("show") && audioOK()) say(c.lines[+p.dataset.i][0]); });
  $("#go").onclick = () => {
    if (!c.qs || !c.qs.length) { markStep(id, "cult"); return openNode(id); }
    session({ title: c.title, mode: "test", specs: c.qs.map((_, i) => ({ story: id, qi: i, cult: 1 })), back: () => cultureView(id), onDone: S => { markStep(id, "cult"); resultView(S, { title: c.title, back: () => openNode(id) }); } });
  };
}
function grammarLesson(id) {
  const g = C.nodes[id]; view = "gram"; scrollTo(0, 0); LOC = { node: id, step: "learn" };
  let h = nav("") + crumb(g.title) + `<section class="card gl" style="max-width:900px"><p class="small">جرامر · ${esc(g.lvl || "A1")}</p><h1 class="it">${esc(g.title)}</h1><p>${esc(g.ar)}</p>`;
  g.sections.forEach((s, i) => {
    const key = id + "#" + i, on = P.notes.includes(key);
    h += `<h3>${esc(s.h)}</h3>`;
    (s.p || []).forEach(p => h += `<p>${rich(p)}</p>`);
    if (s.table) h += `<div class="scroll"><table>${s.table.map((r, ri) => `<tr>${r.map(c => ri === 0 ? `<th>${rich(c)}</th>` : `<td>${rich(c)}</td>`).join("")}</tr>`).join("")}</table></div>`;
    if (s.ex) h += s.ex.map(e => `<div class="ex"><div>${I(e[0])}<br><span class="small">${esc(e[1])}</span></div>${spk(e[0])}</div>`).join("");
    h += `<button class="flag" data-key="${key}" aria-pressed="${on}">مش واضحة / احفظها</button>`;
  });
  h += `<div class="row" style="margin-top:16px"><button class="btn" id="go">يلا تمرين تفاعلي</button><button class="btn ghost" id="sheet">ورقة تمرين</button></div></section>`;
  app.innerHTML = h; bindBack(() => openNode(id));
  app.querySelectorAll("[data-key]").forEach(b => b.onclick = () => { const k = b.dataset.key, v = !P.notes.includes(k); emit("nt", { k, v }); b.setAttribute("aria-pressed", v); });
  $("#go").onclick = () => { markStep(id, "learn"); runStep(id, "prac"); };
  $("#sheet").onclick = () => { markStep(id, "learn"); runStep(id, "sheet"); };
}

/* ================= tests & placement ================= */
function testFor(id) {
  const node = C.nodes[id];
  let specs = [];
  const prevItems = learnedIds().filter(i => C.items[i].node !== id && !(node.covers || []).includes(C.items[i].node));
  if (node.kind === "unit") {
    specs = shuf(nodeItems(id)).slice(0, 18).map(i => ({ id: i }));
    if (node.story) specs.push(...shuf(node.story.qs.map((_, i) => ({ story: id, qi: i }))).slice(0, 3));
    if (node.culture && node.culture.qs) specs.push(...shuf(node.culture.qs.map((_, i) => ({ story: id, qi: i, cult: 1 }))).slice(0, 1));
    specs.push(...shuf(prevItems).slice(0, 4).map(i => ({ id: i })));
    if (node.gens) specs.push(...node.gens.map(g => ({ gen: g })));
  } else if (node.kind === "review") {
    specs = shuf(nodeItems(id)).slice(0, 24).map(i => ({ id: i }));
    node.covers.forEach(u => { const n = C.nodes[u]; if (n && n.story) specs.push({ story: u, qi: Math.floor(Math.random() * n.story.qs.length) }); });
    specs.push(...shuf(unlockedGens()).slice(0, 4).map(g => ({ gen: g })));
  } else if (node.kind === "gram") {
    specs = shuf(nodeItems(id)).slice(0, 14).map(i => ({ id: i, t: Math.random() < .6 ? "gram_t" : "gram" }));
    (node.gens || []).forEach(g => { for (let k = 0; k < 3; k++) specs.push({ gen: g }); });
  } else {
    specs = shuf(nodeItems(id)).slice(0, 24).map(i => ({ id: i }));
    specs.push(...shuf(prevItems).slice(0, 3).map(i => ({ id: i })));
  }
  session({ title: "اختبار: " + node.title, mode: "test", specs: shuf(specs), back: () => openNode(id), onDone: S => {
    const sc = Math.round(S.ok / Math.max(1, S.n) * 100);
    if (sc > ((P.n[id] || {}).test || 0)) markStep(id, "test", sc);
    if (sc >= 80) { markStep(id, "done", 1); emit("clr", { n: id }); }
    resultView(S, { title: node.title, back: () => openNode(id), pass: 80, score: sc, retry: () => testFor(id) });
  } });
}
function placementSpecs(nodes) {
  const specs = [];
  nodes.forEach(id => {
    const n = C.nodes[id]; if (!n || n.kind === "review") return;
    const its = shuf(nodeItems(id)).slice(0, 5);
    its.forEach((i, k) => { const it = C.items[i]; const hardT = k < 2; specs.push({ id: i, pn: id, t: it.kind === "d" ? (hardT ? "gram_t" : "gram") : rnd((hardT ? ["prod", "cloze_t"] : ["rec_ar", "cloze", "sit"]).filter(t => canType(it, t))) || "rec_ar" }); });
  });
  return shuf(specs);
}
function placement(nodes, target) {
  if (!nodes) nodes = [...courseSeq(), ...gramSeq()].filter(id => !passed(id) && C.nodes[id].kind !== "review");
  const specs = placementSpecs(nodes);
  if (!specs.length) { toast("مفيش مراحل تتخطّاها"); return home(); }
  LOC = { page: "place" };
  session({ title: target ? "اختبار تخطّي" : "تحديد المستوى", mode: "placement", specs, back: home, onDone: S => {
    const per = {};
    S.log.forEach(({ spec, ok }) => { if (!spec.pn) return; const p = per[spec.pn] || (per[spec.pn] = [0, 0]); p[1]++; if (ok) p[0]++; });
    const passedN = [], failed = [];
    Object.keys(per).forEach(id => { const [c, t] = per[id]; const ty = S.log.filter(x => x.spec.pn === id && ["prod", "cloze_t", "gram_t"].includes(x.spec.t)), tyOk = ty.every(x => x.ok); if (t >= 3 && c >= t - 1 && tyOk) { emit("skip", { n: id, how: "test2" }); passedN.push(id); } else failed.push(id); });
    // course order: a review is passed if all its units passed
    courseSeq().forEach(id => { const n = C.nodes[id]; if (n.kind === "review" && n.covers.every(passed) && !passed(id)) { emit("skip", { n: id, how: "test2" }); passedN.push(id); } });
    emit("set", { k: "placed", v: 1 });
    view = "res"; scrollTo(0, 0);
    let h = nav("place") + `<section class="card"><h1>${target ? "نتيجة اختبار التخطّي" : "نتيجة تحديد المستوى"}</h1><p class="mute">${S.ok} صح من ${S.n}. المرحلة بتتعدّى لما تجاوب أسئلتها كلها صح.</p><table class="tbl"><thead><tr><th>المرحلة</th><th>النتيجة</th><th></th></tr></thead><tbody>`;
    Object.keys(per).forEach(id => { const [c, t] = per[id]; h += `<tr><td><span class="it">${esc(C.nodes[id].title)}</span> <span class="small">${nodeKindAr(C.nodes[id])}</span></td><td>${c}/${t}</td><td>${passedN.includes(id) ? `<span class="st skip">عدّيتها</span>` : `<span class="st open">ذاكرها</span>`}</td></tr>`; });
    h += `</tbody></table><p class="small">كلمات المراحل اللي عدّيتها دخلت مراجعتك على مدار الأسبوع الجاي. لو غلطت فيها، هتلاقي تنبيه يرجّعك للمرحلة.</p><div class="row"><button class="btn" id="ok">${target && passed(target) ? "افتح «" + esc(C.nodes[target].title) + "»" : "للرئيسية"}</button></div></section>`;
    app.innerHTML = h; bindBack();
    $("#ok").onclick = () => target && passed(target) ? openNode(target) : home();
  } });
}
function resultView(S, cfg) {
  view = "res"; scrollTo(0, 0);
  const sc = cfg.score != null ? cfg.score : Math.round(S.ok / Math.max(1, S.n) * 100);
  const fail = cfg.pass && sc < cfg.pass;
  let h = nav("", LOC.step ? "النتيجة" : cfg.title) + `<section class="card"><div class="row" style="justify-content:space-between"><div><h1 class="${fail ? "x" : "y"}" style="font-size:44px">${sc}٪</h1><p class="mute">${S.ok} صح من ${S.n}</p></div><h2>${cfg.pass ? (fail ? "لسه — لازم ٨٠٪. راجع الغلط وجرّب تاني" : "عدّيت! المرحلة اتقفلت") : "خلصت"}</h2></div>`;
  if (cfg.note) h += `<p class="note">${esc(cfg.note)}</p>`;
  const wr = uniqBy(S.wrong.filter(w => w.id && C.items[w.id]), w => w.id);
  if (wr.length) { h += `<h3 style="margin-top:10px">غلطاتك (هترجعلك في المراجعة)</h3><table class="tbl"><tbody>`; wr.forEach(w => { const it = C.items[w.id]; h += `<tr><td>${spk(it.full || it.it)}</td><td><span class="it">${esc(it.kind === "d" ? it.full : it.it)}</span></td><td>${esc(it.kind === "d" ? it.exAr || "" : it.ar)}</td><td>${hardBtn(it.id)}</td></tr>`; }); h += `</tbody></table>`; }
  h += `<div class="row" style="margin-top:14px">${cfg.retry && fail ? `<button class="btn" id="re">جرّب تاني</button>` : ""}<button class="btn ${fail ? "plain" : ""}" id="ok">رجوع</button></div></section>`;
  app.innerHTML = h; bindBack(cfg.back || home);
  app.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { const i = b.dataset.f, v = !(P.s[i] && P.s[i][4]); emit("f", { i, v }); b.setAttribute("aria-pressed", v); });
  $("#ok").onclick = cfg.back || home; const re = $("#re"); if (re) re.onclick = cfg.retry;
}

/* ================= review, endless, progress, lists ================= */
function review() {
  LOC = { page: "home" };
  const ids = pickPrio(dueIds(), 40);
  if (!ids.length) { toast("مفيش حاجة مستحقة دلوقتي"); return home(); }
  session({ title: "مراجعة النهارده", mode: "review", ids: shuf(ids), gens: unlockedGens().filter(isGramGen), back: home, onDone: S => resultView(S, { title: "المراجعة", back: home }) });
}
function endlessPick(recent) {
  const gens = unlockedGens();
  if (gens.length && Math.random() < .22) return { gen: rnd(gens) };
  const ids = learnedIds().filter(i => !recent.includes(i)); if (!ids.length) return null;
  const t = nowM();
  const w = ids.map(i => { const r = P.s[i]; return (8 - r[0]) ** 2 * (1 + (r[4] || 0) * .8) * (r[1] <= t ? 2 : 1) + Math.min(r[8] || 0, 6) * 3 + (r[5] || 0) * 6 + (r[10] || 0) * 4; });
  let x = Math.random() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < ids.length; i++) { x -= w[i]; if (x <= 0) return { id: ids[i] }; }
  return { id: ids[0] };
}
function endless() { session({ title: "تدريب مالوش آخر", mode: "endless", back: home }); }
function progressView() {
  view = "prog"; scrollTo(0, 0);
  const L = learnedIds(), by = k => L.filter(i => lvl(i) >= k).length;
  const days = Array.from({ length: 21 }, (_, k) => [dayOff(20 - k), P.days[dayOff(20 - k)] || { a: 0, c: 0 }]);
  const maxA = Math.max(10, ...days.map(d => d[1].a));
  const tot = P.stats.a ? Math.round(P.stats.c / P.stats.a * 100) : 0;
  let h = nav("prog") + `<section class="card"><h1>تقدّمي</h1><div class="grid3" style="margin-top:12px"><div class="stat acc"><b>${fmt(L.length)}</b><span>اتعلّمت</span></div><div class="stat"><b>${fmt(by(4))}</b><span>متقن (مستوى ٤+)</span></div><div class="stat"><b>${fmt(by(6))}</b><span>في الذاكرة الطويلة (٦+)</span></div><div class="stat"><b>${fmt(P.stats.a)}</b><span>سؤال حليته</span></div><div class="stat"><b>${tot}٪</b><span>دقتك الكلية</span></div><div class="stat"><b>${streakNow()}</b><span>أيام ورا بعض</span></div></div></section>`;
  const d7 = [0, 1, 2, 3, 4, 5, 6].map(k => P.days[dayOff(k)] || { a: 0, c: 0 }), A7 = d7.reduce((s, d) => s + d.a, 0), C7 = d7.reduce((s, d) => s + d.c, 0), H7 = d7.reduce((s, d) => s + (d.h || 0), 0);
  const hz = hesIds();
  h += `<section class="card"><div class="grid2"><div><h3>الثقة الحقيقية (آخر ٧ أيام)</h3><p class="small">البرنامج بيقيس وقت كل إجابة من غير ما يوريك، ويقارنه بسرعتك العادية في نفس نوع السؤال. الإجابة الصح اللي خدت ضعف وقتك العادي، أو اللي خرجت فيها من الصفحة، بتتحسب «صح بتردد» ومابترفعش مستوى الكلمة.</p></div><div class="grid3"><div class="stat acc"><b>${A7 ? Math.round((C7 - H7) / A7 * 100) : 0}٪</b><span>صح بثقة</span></div><div class="stat" style="--x:0"><b style="color:var(--gold)">${A7 ? Math.round(H7 / A7 * 100) : 0}٪</b><span>صح بتردد</span></div><div class="stat red"><b>${A7 ? Math.round((A7 - C7) / A7 * 100) : 0}٪</b><span>غلط</span></div></div></div>${hz.length ? `<div class="row" style="margin-top:8px"><span class="small">${hz.length} حاجة بتتردد فيها دلوقتي</span><button class="btn sm" id="hzGo">اتمرّن عليهم</button><button class="btn sm ghost" id="hzSheet">ورقة عليهم</button></div>` : ""}</section>`;
  h += `<div class="grid2"><section class="card"><h3>آخر ٣ أسابيع</h3><p class="small">العمود = عدد الأسئلة، والأخضر الغامق = اللي جاوبته صح.</p><div class="bars">${days.map(([d, v]) => `<div title="${d}: ${v.c}/${v.a}" style="height:${v.a / maxA * 100}%"><i style="height:${v.a ? v.c / v.a * 100 : 0}%"></i></div>`).join("")}</div><div class="row small" style="justify-content:space-between"><span>من ٣ أسابيع</span><span>النهارده</span></div></section>`;
  const lvC = [0, 1, 2, 3, 4, 5, 6, 7].map(k => L.filter(i => lvl(i) === k).length);
  h += `<section class="card"><h3>مستويات الكلمات</h3><p class="small">كل ما الكلمة تعلى، بتظهر أقل (بعد يوم، ٢، ٤، أسبوع، أسبوعين، شهر، شهرين).</p>${[1, 2, 3, 4, 5, 6, 7].map(k => `<div class="row" style="flex-wrap:nowrap"><span class="small" style="width:70px">مستوى ${k}</span><div class="meter" style="flex:1"><i style="width:${L.length ? lvC[k] / L.length * 100 : 0}%"></i></div><span class="small" style="width:40px">${lvC[k]}</span></div>`).join("")}</section></div>`;
  h += `<section class="card"><h3>كل مرحلة</h3><div class="scroll"><table class="tbl"><thead><tr><th>المرحلة</th><th>الحالة</th><th>إتقان الكلمات</th><th>دقة آخر ٨</th><th>أحسن اختبار</th></tr></thead><tbody>`;
  [...courseSeq(), ...gramSeq(), ...C.packs].forEach(id => {
    const n = C.nodes[id], [cls, t] = nodeStatus(id), m = mastery(id), last = (P.sk[id] || []).slice(-8), acc = last.length ? Math.round(last.reduce((a, b) => a + b, 0) / last.length * 100) : null;
    h += `<tr class="click" data-id="${id}"><td><span class="it">${esc(n.title)}</span> <span class="small">${nodeKindAr(n)}</span>${hasAlert(id) ? ` <span class="st skip">محتاج مراجعة</span>` : ""}</td><td><span class="st ${cls}">${t}</span></td><td style="min-width:120px"><div class="meter"><i style="width:${m}%"></i></div><span class="small">${m}٪</span></td><td class="${acc != null && acc < 60 ? "x" : ""}">${acc != null ? acc + "٪" : "—"}</td><td>${P.n[id] && P.n[id].test ? P.n[id].test + "٪" : "—"}</td></tr>`;
  });
  h += `</tbody></table></div></section>`;
  const weak = L.filter(i => P.s[i][2] > 0).sort((a, b) => (P.s[b][2] - P.s[b][3] * .3) - (P.s[a][2] - P.s[a][3] * .3)).slice(0, 15);
  if (weak.length) { h += `<section class="card"><h3>أكتر ١٥ حاجة بتغلط فيها</h3><table class="tbl"><tbody>${weak.map(i => { const it = C.items[i]; return `<tr><td>${spk(it.full || it.it)}</td><td><span class="it">${esc(it.kind === "d" ? it.full : it.it)}</span></td><td>${esc(it.kind === "d" ? it.exAr || "" : it.ar)}</td><td class="x">${P.s[i][2]} غلط</td></tr>`; }).join("")}</tbody></table><button class="btn sm" id="weakSheet">ورقة تمرين على دول</button></section>`; }
  app.innerHTML = h; bindNav();
  app.querySelectorAll("tr[data-id]").forEach(r => r.onclick = () => stepMenu(r.dataset.id));
  const ws = $("#weakSheet"); if (ws) ws.onclick = () => worksheet({ title: "ورقة نقط الضعف", ids: weak, n: 30, back: progressView });
  const hg = $("#hzGo"); if (hg) hg.onclick = () => session({ title: "اللي بتتردد فيها", mode: "review", ids: shuf(hz).slice(0, 30), back: progressView, onDone: S => resultView(S, { title: "اللي بتتردد فيها", back: progressView }) });
  const hs = $("#hzSheet"); if (hs) hs.onclick = () => worksheet({ title: "ورقة اللي بتتردد فيها", ids: hz, n: 30, back: progressView });
}
function flagsView() {
  const ids = flagged(); view = "flags"; scrollTo(0, 0);
  let h = nav("flags") + `<section class="card"><h1>المحفوظ</h1><p class="mute">اللي علّمت عليهم «صعبة». بيظهرولك أكتر في التدريب.</p>${ids.length ? `<div class="row"><button class="btn" id="go">تمرين عليهم</button><button class="btn ghost" id="sh">ورقة تمرين عليهم</button></div>` : ""}<table class="tbl" style="margin-top:10px"><tbody>`;
  ids.forEach(id => { const it = C.items[id]; h += `<tr><td>${spk(it.full || it.it)}</td><td><span class="it">${esc(it.kind === "d" ? it.full : it.it)}</span></td><td>${esc(it.kind === "d" ? it.exAr || "" : it.ar)}</td><td><button class="flag" data-id="${id}" aria-pressed="true">شيل</button></td></tr>`; });
  h += `</tbody></table>`;
  if (P.notes.length) { h += `<h3 style="margin-top:18px">شروحات جرامر علّمت عليها</h3><table class="tbl"><tbody>`; P.notes.forEach(k => { const [gid, i] = k.split("#"); const g = C.nodes[gid]; if (g && g.sections[+i]) h += `<tr class="click" data-g="${gid}"><td><span class="it">${esc(g.title)}</span></td><td>${esc(g.sections[+i].h)}</td></tr>`; }); h += `</tbody></table>`; }
  h += `</section>`;
  app.innerHTML = h; bindNav();
  const go = $("#go"); if (go) go.onclick = () => session({ title: "المحفوظ", mode: "flags", ids: shuf(ids), back: flagsView });
  const sh = $("#sh"); if (sh) sh.onclick = () => worksheet({ title: "ورقة المحفوظ", ids, n: Math.max(15, Math.min(40, ids.length * 2)), back: flagsView });
  app.querySelectorAll("[data-id]").forEach(b => b.onclick = () => { emit("f", { i: b.dataset.id, v: false }); flagsView(); });
  app.querySelectorAll("[data-g]").forEach(b => b.onclick = () => grammarLesson(b.dataset.g));
}
function wordsView(q) {
  view = "words";
  const ids = learnedIds(), f = (q || "").trim().toLowerCase();
  const list = ids.filter(id => { const it = C.items[id]; return !f || (it.it + " " + it.ar + " " + (it.full || "")).toLowerCase().includes(f); }).sort((a, b) => lvl(a) - lvl(b));
  let h = nav("words") + `<section class="card"><h1>كلماتي (${fmt(ids.length)})</h1><p class="mute">من الأضعف للأقوى.</p><input class="search" id="s" style="width:100%;font:16px 'IBM Plex Sans Arabic';padding:8px 12px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink);min-height:44px;margin-bottom:8px" placeholder="دوّر بالعربي أو بالإيطالي" value="${esc(q || "")}"><div class="scroll"><table class="tbl"><thead><tr><th></th><th>الكلمة</th><th>المعنى</th><th>المستوى</th><th>غلط/صح</th></tr></thead><tbody>`;
  list.slice(0, 400).forEach(id => { const it = C.items[id], r = P.s[id]; h += `<tr><td>${spk(it.full || it.it)}</td><td><span class="it">${esc(it.kind === "d" ? it.full : it.it)}</span></td><td>${esc(it.kind === "d" ? it.exAr || "" : it.ar)}</td><td><div class="meter" style="width:70px"><i style="width:${Math.min(5, r[0]) / 5 * 100}%"></i></div></td><td class="small">${r[2]}/${r[3]}</td></tr>`; });
  h += `</tbody></table></div>${ids.length ? "" : `<p class="mute">لسه مفيش.</p>`}</section>`;
  app.innerHTML = h; bindNav();
  const s = $("#s"); s.oninput = () => { const v = s.value, p = s.selectionStart; wordsView(v); const n = $("#s"); n.focus(); n.setSelectionRange(p, p); };
}

/* ================= AI ================= */
function writeView() {
  view = "write"; scrollTo(0, 0);
  const cand = learnedIds().filter(i => C.items[i].exAr && C.items[i].kind !== "d");
  const it = cand.length ? C.items[rnd(cand)] : null;
  let h = nav("write") + `<section class="card" style="max-width:800px"><h1>اكتب وأنا أصحّح</h1><p class="mute">ترجم الجملة دي بالإيطالي على قد ما تقدر.</p>`;
  h += it ? `<p class="q">«${esc(it.exAr)}»</p>` : `<p class="q">اكتب أي جملة بالإيطالي عن يومك.</p>`;
  h += `<textarea id="ta" dir="ltr" placeholder="Scrivi qui…"></textarea><div class="row" style="margin-top:10px"><button class="btn" id="go">صحّحلي</button><button class="btn plain" id="other">جملة تانية</button><button class="btn plain" id="free">هكتب اللي أنا عايزه</button></div><div id="out"></div></section>`;
  app.innerHTML = h; bindBack();
  let freeMode = !it;
  $("#other").onclick = writeView;
  $("#free").onclick = () => { freeMode = true; app.querySelector(".q").textContent = "اكتب أي جملة أو كذا جملة بالإيطالي عن أي حاجة."; $("#ta").focus(); };
  $("#go").onclick = async () => {
    const v = $("#ta").value.trim(); if (!v) return;
    const out = $("#out"); out.innerHTML = `<p class="mute">بيصحّح…</p>`; $("#go").disabled = true;
    const prompt = `You are a warm, precise Italian teacher for an Egyptian adult learner at level A1–A2 who forgets easily.
${freeMode ? "The learner wrote freely in Italian." : `Target meaning (Egyptian Arabic): "${it.exAr}". A model answer: "${it.full}".`}
Learner's Italian: """${v}"""
Return JSON only: {"correct": boolean (true if meaning is right and grammar acceptable), "corrected": "the most natural correct Italian version", "explain_ar": "2-4 short sentences in Egyptian Arabic explaining each mistake simply (or praising if perfect); put Italian words inside {{ }}", "tip_ar": "one memorable tip in Egyptian Arabic"}`;
    try {
      const r = await SAMPLE.json(prompt, { modelTier: "default" });
      emit("k", { ok: !!r.correct }); if (it) emit("g", { i: it.id, ok: !!r.correct, s: true });
      out.innerHTML = `<div class="fb"><h3 class="${r.correct ? "y" : "x"}">${r.correct ? "تمام!" : "فيه تصحيح"}</h3><div class="ex"><div>${I(r.corrected || "")}</div>${spk(r.corrected || "")}</div><p>${rich(r.explain_ar || "")}</p>${r.tip_ar ? `<p class="note">${rich(r.tip_ar)}</p>` : ""}</div>`;
    } catch (e) { out.innerHTML = `<p class="x">${e && e.code === "rate_limited" ? "استنى دقيقة وجرّب تاني." : "معرفتش أصحّح دلوقتي. جرّب تاني."}</p>`; }
    $("#go").disabled = false;
  };
}
async function aiQuiz() {
  view = "aiload"; app.innerHTML = nav("ai") + `<section class="card"><h2>بيألّف أسئلة جديدة من كلماتك…</h2></section>`; bindNav();
  const ids = shuf(learnedIds().filter(i => C.items[i].kind !== "d")).slice(0, 30);
  const list = ids.map(i => `${C.items[i].it} = ${C.items[i].ar}`).join("\n");
  const prompt = `Create 12 NEW Italian practice questions for an Egyptian adult learner (level A1–A2, weak memory). Use ONLY these learned words/expressions, recombined in fresh, natural, everyday or funny situations (street, train, university in Lecco/Milan, architecture studio, bar, social media). Never childish sentences.
Learned:
${list}
Mix: 7 fill-the-gap (Italian sentence with ___ and 4 Italian options), 5 "what would you say" (situation in Egyptian Arabic, 4 Italian options). Distractors must be plausible items from the list.
Return JSON only: {"questions":[{"it":"Italian sentence with ___ or empty string","ar":"Egyptian Arabic prompt/translation","options":["","","",""],"answer":0,"explain":"one short Egyptian Arabic explanation"}]}`;
  try {
    const r = await SAMPLE.json(prompt, { modelTier: "default" });
    const qs = (r && r.questions || []).filter(q => q && Array.isArray(q.options) && q.options.length >= 2 && Number.isInteger(q.answer) && q.answer < q.options.length);
    if (!qs.length) throw 0;
    session({ title: "أسئلة جديدة", mode: "ai", specs: qs.map(q => ({ ai: q })), back: home, onDone: S => resultView(S, { title: "أسئلة جديدة", back: home }) });
  } catch (e) { app.innerHTML = nav("ai") + `<section class="card"><h2>معرفتش أألّف أسئلة دلوقتي</h2><p class="mute">${e && e.code === "rate_limited" ? "استنى دقيقة." : "جرّب تاني بعد شوية."}</p><button class="btn" id="re">جرّب تاني</button></section>`; bindNav(); $("#re").onclick = aiQuiz; }
}

/* ================= generators ================= */
const U = ["zero", "uno", "due", "tre", "quattro", "cinque", "sei", "sette", "otto", "nove", "dieci", "undici", "dodici", "tredici", "quattordici", "quindici", "sedici", "diciassette", "diciotto", "diciannove"];
const T = ["", "", "venti", "trenta", "quaranta", "cinquanta", "sessanta", "settanta", "ottanta", "novanta"];
function num(n) { const s = num0(n); return n > 20 && /tre$/.test(s) ? s.slice(0, -3) + "tré" : s; }
function num0(n) {
  if (n < 20) return U[n];
  if (n < 100) { let t = T[Math.floor(n / 10)]; const u = n % 10; if (!u) return t; if (u === 1 || u === 8) t = t.slice(0, -1); return t + (u === 3 ? "tré" : U[u]); }
  if (n < 1000) { const h = Math.floor(n / 100), r = n % 100; let p = h === 1 ? "cento" : U[h] + "cento"; if (!r) return p; const rs = num0(r); if (Math.floor(r / 10) === 8 || r === 8) p = p.slice(0, -1); return p + rs; }
  if (n < 10000) { const k = Math.floor(n / 1000), r = n % 1000; const p = k === 1 ? "mille" : U[k] + "mila"; return r ? p + num0(r) : p; }
  return String(n);
}
C.num = num;
function randN() { const L = P.stats.a; const max = L < 150 ? 100 : L < 400 ? 1000 : 3000; return Math.random() < .5 ? Math.floor(Math.random() * Math.min(max, 100)) : Math.floor(Math.random() * max); }
function nearNums(n) { const s = new Set([n]); const c = [n + 1, n - 1, n + 10, n - 10, (n % 10) * 10 + Math.floor(n / 10) % 10, n + 100, n + 2, n + 20].filter(x => x >= 0 && x !== n); for (const x of shuf(c)) { s.add(x); if (s.size === 4) break; } while (s.size < 4) s.add(Math.floor(Math.random() * 100)); return [...s]; }
C.gens.num_w = { after: "u2", label: "الأرقام", make() { const n = randN(); return { kind: "الأرقام", q: `اكتب الرقم ده بالحروف؟ <b style="font-size:1.4em">${n}</b>`, mc: nearNums(n).map(x => ({ h: I(num(x)), ok: x === n })), fb: `${n} = ${I(num(n))} ${spk(num(n))}` }; } };
C.gens.num_r = { after: "u2", label: "الأرقام", make() { const n = randN(); return { kind: "الأرقام", q: `الرقم ده كام؟ ${I(num(n))}`, typed: [String(n)], ph: "اكتب الرقم بالأرقام", fb: `${I(num(n))} = ${n}` }; } };
C.gens.num_l = { after: "u2", label: "الأرقام بالسمع", make() { const n = randN(); if (!audioOK()) return C.gens.num_r.make(); return { kind: "الأرقام بالسمع", q: `اسمع واكتب الرقم ${spk(num(n))}`, speak: num(n), typed: [String(n)], ph: "اكتب الرقم بالأرقام", fb: `${I(num(n))} = ${n}` }; } };
function timeIt(h, m) {
  let hh = h, meno = false;
  if (m === 45) { hh = (h + 1) % 24; meno = true; }
  const base = hh === 0 ? "È mezzanotte" : hh === 12 ? "È mezzogiorno" : (hh % 12 === 1 ? "È l'una" : "Sono le " + num(hh % 12 || 12));
  if (meno) return base + " meno un quarto";
  if (m === 0) return base; if (m === 15) return base + " e un quarto"; if (m === 30) return base + " e mezza";
  return base + " e " + num(m);
}
C.timeIt = timeIt;
C.gens.time = { after: "u2", label: "الساعة", make() {
  const hs = Math.floor(Math.random() * 24), ms = rnd([0, 5, 10, 15, 20, 30, 45]), pad = x => String(x).padStart(2, "0");
  const right = timeIt(hs, ms); const set = new Map([[right, true]]);
  while (set.size < 4) { const s = timeIt(Math.floor(Math.random() * 24), rnd([0, 5, 10, 15, 20, 30, 45])); if (!set.has(s)) set.set(s, false); }
  return { kind: "الساعة", q: `الساعة <b style="font-size:1.4em;direction:ltr;unicode-bidi:isolate">${pad(hs)}:${pad(ms)}</b> — تقولها إزاي؟`, mc: [...set].map(([s, ok]) => ({ h: I(s), ok })), fb: `${I(right)} ${spk(right)}` };
} };
const DAYS = ["lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato", "domenica"], DAR = ["الاتنين", "التلات", "الأربع", "الخميس", "الجمعة", "السبت", "الحد"];
const MON = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
C.gens.days = { after: "u2", label: "الأيام والشهور", make() {
  const r = Math.random();
  if (r < .35) { const i = Math.floor(Math.random() * 7); return { kind: "أيام الأسبوع", q: `إيه اليوم اللي بعد ${I(DAYS[i])}؟`, typed: [DAYS[(i + 1) % 7]], fb: `${I(DAYS[i])} ← ${I(DAYS[(i + 1) % 7])} (${DAR[(i + 1) % 7]})` }; }
  if (r < .65) { const i = Math.floor(Math.random() * 7); return { kind: "أيام الأسبوع", q: `يوم «${DAR[i]}» بالإيطالي؟`, mc: shuf(DAYS.filter(d => d !== DAYS[i])).slice(0, 3).map(d => ({ h: I(d), ok: false })).concat([{ h: I(DAYS[i]), ok: true }]), fb: I(DAYS[i]) }; }
  const m = Math.floor(Math.random() * 12); return { kind: "الشهور", q: `شهر رقم <b>${m + 1}</b> اسمه إيه؟`, typed: [MON[m]], fb: `${m + 1} = ${I(MON[m])} ${spk(MON[m])}` };
} };
function conjGen(verbs, label) {
  return function () {
    const v = rnd(verbs.map(k => C.verbs[k]).filter(Boolean)); const p = Math.floor(Math.random() * 6);
    const PR = ["io", "tu", "lui / lei", "noi", "voi", "loro"], PA = ["أنا", "انت", "هو / هي", "احنا", "انتو", "هم"];
    const form = v.f[p];
    if (Math.random() < .5) { const others = uniqBy(shuf(v.f.filter(x => x !== form)), x => x).slice(0, 3); return { per: p, kind: label, q: `${I(PR[p])} ___ <span class="small">(${I(v.inf)} = ${esc(v.ar)}${v.tn ? ` · ${esc(v.tn)}` : ""})</span>`, mc: [{ h: I(form), ok: true }, ...others.map(x => ({ h: I(x), ok: false }))], fb: `${I(PR[p] + " " + form)} — ${PA[p]}` }; }
    return { per: p, kind: label, q: `صرّف ${I(v.inf)} (${esc(v.ar)})${v.tn ? ` في ${esc(v.tn)}` : ""} مع ${I(PR[p])} <span class="small">(${PA[p]})</span>`, typed: [form], fb: `${I(PR[p].split(" ")[0] + " " + form)} · ${v.f.map(I).join(" · ")}` };
  };
}
C.conjGen = conjGen;
C.gens.art = { after: "g2", label: "الأداة", make() {
  const ok4 = x => ["il", "lo", "la", "l'"].includes(x.art);
  const nouns = Object.values(C.items).filter(x => ok4(x) && (known(x.id) || x.node === "g2"));
  const it = rnd(nouns.length ? nouns : Object.values(C.items).filter(ok4));
  return { kind: "الأداة", q: `<span class="blank"></span> ${I(it.it)} <span class="small">(${esc(it.ar)})</span>`, mc: ["il", "lo", "la", "l'"].map(a => ({ h: I(a), ok: a === it.art })), fb: `${I(it.art + (it.art.endsWith("'") ? "" : " ") + it.it)}` + (it.artWhy ? ` — ${esc(it.artWhy)}` : "") };
} };

/* ================= start ================= */
refresh = () => { if (["phr", "course", "me"].includes(view)) { const y = scrollY; ({ phr: phrasesView, course: courseView, me: meView })[view](); scrollTo(0, y); return; } if (["home", "prog", "words", "flags", "node", "search", "settings"].includes(view)) { const y = scrollY; ({ home, prog: progressView, words: () => wordsView(), flags: weakView, node: () => openNode(LOC.node), search: () => searchView(), settings: settingsView })[view === "prog" ? "prog" : view](); scrollTo(0, y); } else { paintSync(); renderSide(); } };
function settingsView() {
  view = "settings"; scrollTo(0, 0);
  const mine = EV.filter(e => e[0].startsWith(DEV + ".")).length;
  let h = nav("settings") + `<section class="card" style="max-width:820px"><h1>المزامنة والنسخ الاحتياطي</h1>
  <p class="mute">تقدّمك محفوظ كسجل إجابات: على الجهاز ده (مكانين جوه المتصفح)، وعلى السحابة لما يكون فيه نت. الأجهزة بتتزامن لوحدها.</p>
  <div class="grid3" style="margin:12px 0"><div class="stat acc"><b>${fmt(EV.length)}</b><span>حدث محفوظ على الجهاز ده</span></div><div class="stat"><b>${fmt(mine)}</b><span>منهم اتعملوا هنا</span></div><div class="stat"><b>${fmt(UPQ.size)}</b><span>مستنيين يطلعوا للسحابة</span></div><div class="stat"><b>${STATUS.cloudN == null ? "—" : fmt(STATUS.cloudN)}</b><span>على السحابة (آخر فحص)</span></div></div>
  <p><span class="chip sync" data-sync style="white-space:normal"></span></p>
  <p class="small">آخر مزامنة: ${META.lastSync ? new Date(META.lastSync).toLocaleString("ar-EG") : "لسه"} · الجهاز: ${esc(DEV)}</p>
  <div class="row"><button class="btn" id="syncNow">زامن وافحص دلوقتي</button><button class="btn plain" id="exp">نزّل نسخة احتياطية</button><label class="btn plain" style="display:inline-flex;align-items:center">استرجع من نسخة<input type="file" id="imp" accept=".json,application/json" hidden></label></div>
  <h3 style="margin-top:18px">لينكك الشخصي</h3><p class="small">ده اللي بيربط أجهزتك ببعض. افتحه على أي جهاز جديد وتقدّمك هيظهر. ماتبعتهوش لحد.</p><div class="ex"><div dir="ltr" style="word-break:break-all;font-size:13px" id="plink">${esc(personalLink())}</div></div><button class="btn sm plain" id="copyL">انسخ اللينك</button></section>`;
  app.innerHTML = h; paintSync();
  $("#syncNow").onclick = async () => { await sync("heal"); settingsView(); };
  $("#copyL").onclick = () => { try { navigator.clipboard.writeText(personalLink()).then(() => toast("اتنسخ"), () => toast("انسخه يدوي")); } catch (e) { toast("انسخه يدوي"); } };
  $("#exp").onclick = () => { const blob = new Blob([JSON.stringify({ app: "andiamo", v: 2, at: Date.now(), ev: EV })], { type: "application/json" }); const u = URL.createObjectURL(blob); const l = document.createElement("a"); l.href = u; l.download = "andiamo-backup-" + today() + ".json"; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 3000); };
  $("#imp").onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const j = JSON.parse(await f.text()); const n = mergeEvents(j.ev || []); if (n) { EV.filter(x => !UPQ.has(x[0])); j.ev.forEach(x => UPQ.add(x[0])); idbPut(EV); mirrorLS(); replay(); sync(); } toast(n ? `اتضاف ${n} حدث` : "مفيش حاجة جديدة في الملف"); settingsView(); } catch (err) { toast("الملف ده مش نسخة صالحة"); } };
}
/* ================= v2: dictionary + long-press any word ================= */
const DICT = window.ANDIAMO_DICT || {}, DFORMS = window.ANDIAMO_FORMS || {};
const STOPW = new Set("il lo la i gli le l un uno una un' di a da in con su per tra fra e ed o ma che non è sono ho hai ha mi ti si ci vi ne del della dello dei degli delle al alla allo ai agli alle dal dalla nel nella nei nelle sul sulla io tu lui lei noi voi loro come cosa chi dove quando anche più molto se no sì c' è ecco questo questa quello quella".split(" "));
function lemmaOf(w) {
  w = String(w).toLowerCase().replace(/[’`´]/g, "'").replace(/^(l|dell|dall|nell|sull|all|un|quest|quell|c|d|s|m|t|v|n)'/, "").replace(/^'+|'+$/g, "");
  if (!w) return null; if (DICT[w]) return w; if (DFORMS[w] && DICT[DFORMS[w]]) return DFORMS[w];
  const c = [], st = (suf, rep) => { if (w.endsWith(suf) && w.length > suf.length + 1) c.push(w.slice(0, -suf.length) + rep); };
  [["issimo", "o"], ["issima", "o"], ["issimi", "o"], ["issime", "o"], ["issima", "a"], ["che", "ca"], ["che", "co"], ["ghe", "go"], ["ghi", "go"], ["chi", "co"], ["ghe", "ga"], ["gli", "glio"], ["zi", "zio"], ["ri", "rio"], ["ie", "ia"], ["i", "o"], ["i", "e"], ["e", "a"], ["a", "o"], ["e", "o"], ["i", "a"], ["ute", "ere"], ["ute", "ire"]].forEach(([s, r]) => st(s, r));
  /* verbs with clitics: aiutami, sfogarmi, prenderti, vediamoci, sviluppala, goditela */
  const cl = w.match(/^(.{3,}?)(mi|ti|ci|vi|si|lo|la|li|le|gli|ne|tela|mela|cela|sene)$/);
  if (cl) { const b = cl[1]; c.push(b, b + "e", b.replace(/r$/, "re"), b + "re"); if (/iamo$/.test(b)) { const r = b.slice(0, -4); c.push(r + "are", r + "ere", r + "ire"); } if (/a$/.test(b)) c.push(b.slice(0, -1) + "are"); if (/i$/.test(b)) c.push(b.slice(0, -1) + "ere", b.slice(0, -1) + "ire", b.slice(0, -1) + "are"); }
  /* -care/-gare verbs: cerchi, paghi */
  [["hiamo", "are"], ["hi", "are"], ["hino", "are"]].forEach(([s, r]) => st(s, r));
  const vend = ["iamo", "iate", "ate", "ete", "ite", "ano", "ono", "ato", "ata", "ati", "ate", "uto", "uta", "uti", "ito", "ita", "iti", "avo", "avi", "ava", "avamo", "avano", "evo", "eva", "evano", "ivo", "iva", "ivano", "erò", "erai", "erà", "eremo", "eranno", "irò", "irà", "erei", "ando", "endo", "o", "i", "a", "e", "isco", "isci", "isce", "iscono"];
  vend.forEach(s => { if (w.endsWith(s) && w.length > s.length + 1) { const b = w.slice(0, -s.length); c.push(b + "are", b + "ere", b + "ire", b + "arsi", b + "ersi", b + "irsi"); } });
  if (w.endsWith("rsi")) c.push(w);
  for (const x of c) if (DICT[x]) return x;
  return null;
}
const meaningOf = l => l && DICT[l] ? DICT[l] : null;
/* a word you marked becomes a real reviewable item */
function wordItem(l) {
  const id = "w:" + l; if (C.items[id]) return id; const ar = meaningOf(l); if (!ar) return null;
  C.items[id] = { id, it: l, ar, node: null, wordItem: 1 }; return id;
}
let LPT = 0, LPX = 0, LPY = 0, LPFIRED = 0;
function closeWpop() { document.querySelectorAll(".wpop").forEach(x => x.remove()); }
/* find the word under a point. Works inside buttons/answer options too (where the browser's caret API gives no text node) */
function wordsIn(el) {
  const out = [], tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest(".ar,.small,script,style,.wpop") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  let n; const re = /[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'’]*/g;
  while ((n = tw.nextNode())) { let m; re.lastIndex = 0; while ((m = re.exec(n.textContent))) out.push({ node: n, a: m.index, b: m.index + m[0].length, w: m[0].replace(/['’]+$/, "") }); }
  return out;
}
function wordAt(x, y) {
  const el0 = document.elementFromPoint(x, y); if (!el0 || el0.closest(".wpop,input,textarea")) return null;
  const blk = el0.closest(".opt,.tile,.it,p,td,li,.q,.ex,h1,h2,h3,label") || el0;
  const ws = wordsIn(blk); if (!ws.length) return null;
  let hit = -1, best = 1e9;
  ws.forEach((o, i) => { const r = document.createRange(); r.setStart(o.node, o.a); r.setEnd(o.node, o.b); for (const q of r.getClientRects()) { if (x >= q.left - 2 && x <= q.right + 2 && y >= q.top - 3 && y <= q.bottom + 3) { hit = i; best = 0; } else if (best) { const d = Math.hypot(Math.max(q.left - x, 0, x - q.right), Math.max(q.top - y, 0, y - q.bottom)); if (d < best && d < 14) { best = d; hit = i; } } } });
  if (hit < 0) return null;
  const words = ws.map(o => o.w).filter(w => w.length);
  return { words, i: hit, ctx: words.join(" ").slice(0, 160), el: ws[hit].node.parentElement };
}
function wordPop(x, y) {
  const hit = wordAt(x, y); if (!hit) return false;
  closeWpop();
  let a = hit.i, b = hit.i;
  const qc = hit.el.closest("#qc"), hidden = qc && !qc.querySelector(".fb") || (hit.el.closest(".ws") && !document.querySelector(".ws .ans b"));
  const d = document.createElement("div"); d.className = "wpop"; document.body.appendChild(d);
  const place = () => { const W = d.offsetWidth, H = d.offsetHeight; d.style.left = Math.max(6, Math.min(innerWidth - W - 6, x - W / 2)) + "px"; d.style.top = (y - H - 14 < 6 ? y + 18 : y - H - 14) + scrollY + "px"; };
  const draw = () => {
    const phrase = hit.words.slice(a, b + 1).join(" "), single = a === b;
    const l = single ? (lemmaOf(phrase) || phrase.toLowerCase()) : phrase.toLowerCase();
    const ar = single ? meaningOf(l) : (Object.values(C.items).find(it => plain(it.it) === plain(phrase)) || {}).ar || hit.words.slice(a, b + 1).map(w => meaningOf(lemmaOf(w))).filter(Boolean).join(" + ");
    const marked = single && !!P.wd[l];
    d.innerHTML = `<div class="row" style="gap:6px;align-items:center;flex-wrap:nowrap"><button class="btn sm plain" data-wl ${a > 0 ? "" : "disabled"} title="ضم الكلمة اللي قبلها">＋→</button><b class="it" dir="ltr" style="flex:1;text-align:center">${esc(phrase)}</b><button class="btn sm plain" data-wr ${b < hit.words.length - 1 ? "" : "disabled"} title="ضم الكلمة اللي بعدها">←＋</button></div>
    ${single && l !== phrase.toLowerCase() ? `<div class="small" style="text-align:center">← ${I(l)}</div>` : ""}
    <div class="wm">${ar ? (hidden ? "المعنى هيظهر بعد ما تجاوب" : esc(ar)) : `<span class="small">${single ? "مش في القاموس — هتتحفظ بجملتها" : "عبارة — اكتب معناها لو عارفه"}</span>`}</div>
    ${single ? "" : `<input id="wpAr" placeholder="المعنى (اختياري)" value="${hidden ? "" : esc(ar || "")}" style="width:100%;margin-bottom:8px">`}
    <div class="row"><button class="btn sm" data-wadd>${marked ? "شيلها من الصعب" : single ? "صعبة ★" : "احفظ العبارة صعبة ★"}</button><button class="btn sm plain" data-wx>✕</button></div>
    <p class="small" style="margin:4px 0 0">＋ عشان تعلّم كلمتين أو تلاتة مع بعض</p>`;
    place();
    d.querySelector("[data-wx]").onclick = closeWpop;
    d.querySelector("[data-wl]").onclick = () => { if (a > 0) { a--; draw(); } };
    d.querySelector("[data-wr]").onclick = () => { if (b < hit.words.length - 1) { b++; draw(); } };
    d.querySelector("[data-wadd]").onclick = () => {
      if (single) {
        const itemMatch = Object.values(C.items).find(it => !it.wordItem && it.kind !== "d" && plain(it.it) === plain(phrase));
        if (marked) { emit("wd", { w: l, v: 0 }); toast("اتشالت"); }
        else { emit("wd", { w: l, v: 1, c: hit.ctx }); if (itemMatch) { emit("hd", { i: itemMatch.id, v: Math.min(3, hardLv(itemMatch.id) + 1) }); if (!known(itemMatch.id)) emit("seed", { ids: [itemMatch.id] }); } toast(meaningOf(l) ? "اتضافت للصعب — هتجيلك في المراجعة" : "اتحفظت مع جملتها في الصعب"); }
      } else {
        const itemMatch = Object.values(C.items).find(it => !it.wordItem && plain(it.it) === plain(phrase));
        if (itemMatch) { emit("hd", { i: itemMatch.id, v: Math.min(3, hardLv(itemMatch.id) + 1) }); if (!known(itemMatch.id)) emit("seed", { ids: [itemMatch.id] }); }
        else emit("cu", { i: rid(8), it: phrase, ar: (d.querySelector("#wpAr").value || "").trim().slice(0, 300) });
        toast("العبارة اتحفظت في الصعب — هتجيلك في المراجعة");
      }
      closeWpop();
    };
  };
  draw();
  return true;
}
document.addEventListener("pointerdown", e => {
  if (e.target.closest(".wpop")) return;
  if (e.button > 0 || e.target.closest("input,textarea,select")) return;
  if (!e.target.closest(".wpop")) closeWpop();
  clearTimeout(LPT); LPX = e.clientX; LPY = e.clientY; LPFIRED = 0;
  LPT = setTimeout(() => { if (wordPop(LPX, LPY)) { LPFIRED = Date.now(); if (navigator.vibrate) try { navigator.vibrate(15); } catch (x) { } } }, 480);
}, true);
document.addEventListener("pointermove", e => { if (Math.abs(e.clientX - LPX) + Math.abs(e.clientY - LPY) > 10) clearTimeout(LPT); }, true);
["pointerup", "pointercancel", "scroll"].forEach(t => document.addEventListener(t, () => clearTimeout(LPT), true));
document.addEventListener("click", e => { if (LPFIRED && Date.now() - LPFIRED < 900 && !e.target.closest(".wpop")) { e.preventDefault(); e.stopPropagation(); LPFIRED = 0; } }, true);
document.addEventListener("contextmenu", e => { if (e.target.closest("input,textarea")) return; if (e.target.closest("#app,.modal")) { e.preventDefault(); if (e.pointerType !== "touch" && !LPFIRED) wordPop(e.clientX, e.clientY); } });

/* ================= v2: weak points page ================= */
function weakView() {
  view = "flags"; scrollTo(0, 0); LOC = { page: "flags" };
  const mine = flagged().sort((a, b) => hardLv(b) - hardLv(a) || prio(b) - prio(a)), auto = autoHard().sort((a, b) => P.s[b][2] - P.s[a][2]), cus = customIds().reverse();
  const wds = Object.entries(P.wd).sort((a, b) => b[1].t - a[1].t);
  const conf = Object.entries(P.conf).filter(([k, c]) => c.n >= 2).sort((a, b) => b[1].n - a[1].n).map(([k, c]) => [k.split("|"), c.n]).filter(([p]) => p.every(x => C.items[x]));
  const tough = new Set(mine.concat(auto));
  const grs = gramRows().map(r => ({ r, ex: r.its.filter(i => tough.has(i)) })).filter(x => x.r.st === "weak" || x.ex.length);
  const all = hardAll();
  const row = id => { const it = C.items[id], r = P.s[id]; return `<tr><td><span class="it">${esc(it.kind === "d" ? it.full : it.it)}</span></td><td>${esc(it.kind === "d" ? it.exAr || "" : it.ar || "—")}</td><td class="small">${r ? `غلط ${r[2]} · صح ${r[3]}` : ""}</td><td>${it.custom ? `<button class="flag" data-cud="${id.slice(2)}">شيل</button>` : hardBtn(id)}${!it.custom && !hardLv(id) && P.s[id] && P.s[id][2] >= 3 ? ` <button class="flag" data-hx="${id}">شيل</button>` : ""}</td></tr>`; };
  const sec = (t, sub, ids, empty) => `<section class="card"><h3>${t} <span class="small">(${ids.length})</span></h3><p class="small">${sub}</p>${ids.length ? `<div class="scroll"><table class="tbl"><tbody>${ids.map(row).join("")}</tbody></table></div>` : `<p class="mute">${empty}</p>`}</section>`;
  let h = nav("flags") + `<section class="card"><h1>المحفوظ ونقاط ضعفي</h1><p class="mute">قايمة واحدة ليها ٤ مصادر: ① اللي انت علّمته صعب، ② اللي البرنامج لقاك غلطت فيه ٣ مرات أو أكتر فحطّه لوحده، ③ اللي انت كتبته بإيدك، ④ قواعد الجرامر اللي بتقف معاك. كله بيدخل في نفس التمرين وفي المراجعة.</p>
  <div class="row"><button class="btn" id="wHard"${all.length ? "" : " disabled"}>تمرين على كل الصعب (${all.length})</button><button class="btn ghost" id="wWords"${wds.some(([l]) => meaningOf(l)) ? "" : " disabled"}>كلمات دوسة طويلة (${wds.length})</button><button class="btn ghost" id="wConf"${conf.length ? "" : " disabled"}>اللي بخلط بينه</button><button class="btn plain" id="wSheet"${all.length ? "" : " disabled"}>ورقة</button></div></section>`;
  h += `<section class="card"><h3>③ ضيف بإيدك</h3><p class="small">كلمة، تعبير، أو جملة كاملة نسختها من أي حتة. لو جملة، البرنامج هيختبرك فيها بإنه يشيل كل مرة كلمة مختلفة (حرفين أو أكتر) وانت تكتبها. المعنى اختياري، بس من غيره مش هيقدر يسألك «إيه معناها».</p>
  <div class="grid2"><div><label class="small">بالإيطالي</label><textarea id="cuIt" rows="2" dir="ltr" placeholder="Non vedo l'ora di finire la tesi"></textarea></div><div><label class="small">المعنى (اختياري)</label><textarea id="cuAr" rows="2" placeholder="مستني أخلّص الرسالة على نار"></textarea></div></div>
  <div class="row"><button class="btn" id="cuAdd">ضيف</button><button class="btn plain" id="cuBulkT">لصق كذا سطر مرة واحدة</button></div>
  <div id="cuBulk" hidden><p class="small">كل سطر حاجة. افصل الإيطالي عن المعنى بـ <b>=</b> (مثال: <span dir="ltr">Che figata! = جامد!</span>). السطر اللي من غير = هيتضاف من غير معنى.</p><textarea id="cuLines" rows="6" dir="ltr"></textarea><div class="row"><button class="btn" id="cuBulkAdd">ضيف الكل</button></div></div></section>`;
  h += `<div class="grid2"><div>`;
  h += sec("① علّمته انت", "كل دوسة على «صعبة» بتزوّد درجة (★ ★★ ★★★) والرابعة بتشيلها. مفيش حاجة بتتشال من هنا لوحدها أبدًا — وحتى لو جاوبتها صح كتير، بترجعلك كل ٣ أسابيع (★) أو ١٠ أيام (★★) أو ٥ أيام (★★★) على الأكتر.", mine, "مفيش.");
  h += sec("② البرنامج لقاه لوحده", "غلطت فيها ٣ مرات أو أكتر. بتفضل هنا وبترجعلك كل ٣ أسابيع على الأكتر لحد ما انت تشيلها بإيدك (أو دوس صعبة عشان تنقلها لقايمتك بنجوم).", auto, "مفيش — لسه ما فيش حاجة غلطت فيها ٣ مرات.");
  h += sec("③ اللي كتبته بإيدك", "بتتراجع زي أي حاجة في الكورس.", cus, "لسه ما ضفتش حاجة.");
  h += `</div><div>`;
  h += `<section class="card"><h3>④ قواعد جرامر بتقف معاك <span class="small">(${grs.length})</span></h3>${grs.length ? grs.map(({ r, ex }) => `<div class="gbox"><div class="row" style="justify-content:space-between"><b class="it">${esc(r.n.title)}</b><span class="small">${r.racc != null ? `دقة ${r.racc}٪` : ""}</span></div><p class="small" style="margin:2px 0 6px">${esc(r.n.ar)}</p>${ex.slice(0, 4).map(i => `<div class="small">✗ ${I(C.items[i].full || C.items[i].it)}</div>`).join("")}<div class="row" style="margin-top:6px"><button class="btn sm ghost" data-node="${r.id}">افتح الدرس وذاكره</button><button class="btn sm plain" data-rule="${r.id}">تمرين على القاعدة دي</button></div></div>`).join("") : `<p class="mute">مفيش قاعدة ضعيفة دلوقتي.</p>`}</section>`;
  h += `<section class="card"><h3>كلمات علّمت عليها (دوسة طويلة)</h3>${wds.length ? `<table class="tbl"><tbody>${wds.map(([l, o]) => `<tr><td><span class="it">${esc(l)}</span></td><td>${esc(meaningOf(l) || "—")}</td><td class="small" dir="ltr" style="max-width:240px">${esc(o.c || "")}</td><td><button class="flag" data-wrm="${esc(l)}">شيل</button></td></tr>`).join("")}</tbody></table>` : `<p class="mute">دوس دوسة طويلة على أي كلمة في أي مكان.</p>`}</section>`;
  h += `<section class="card"><h3>بتخلط بين دول</h3>${conf.length ? `<table class="tbl"><tbody>${conf.map(([p, n]) => `<tr><td>${p.map(x => `${I(C.items[x].it)} <span class="small">${esc(C.items[x].ar)}</span>`).join("<br>")}</td><td class="small">${n} مرات</td></tr>`).join("")}</tbody></table>` : `<p class="mute">لسه مفيش.</p>`}</section></div></div>`;
  app.innerHTML = h; paintSync();
  const on = (q, f) => { const e = $(q); if (e) e.onclick = f; };
  on("#wHard", () => session({ title: "كل الصعب", mode: "flags", ids: pickPrio(all, Math.min(30, all.length)), back: weakView }));
  on("#wSheet", () => worksheet({ title: "ورقة الصعب", ids: all.filter(i => !C.items[i].custom), n: Math.max(15, Math.min(40, all.length * 2)), back: weakView }));
  on("#wWords", () => { const ids = wds.map(([l]) => wordItem(l)).filter(Boolean); session({ title: "كلماتي الصعبة", mode: "flags", ids: shuf(ids), back: weakView }); });
  on("#wConf", () => session({ title: "اللي بتخلط بينه", mode: "flags", ids: shuf(uniqBy(conf.flatMap(([p]) => p), x => x)), back: weakView }));
  on("#cuBulkT", () => { $("#cuBulk").hidden = !$("#cuBulk").hidden; });
  const addOne = (itx, ar) => { itx = itx.trim(); if (!itx) return 0; const i = rid(8);
    if (!(ar || "").trim() && !/\s/.test(itx)) { const l = lemmaOf(itx); ar = meaningOf(l) || ""; if (!ar) toast("كلمة لوحدها من غير معنى — اكتبلها معنى عشان أقدر أسألك فيها"); } emit("cu", { i, it: itx.slice(0, 400), ar: (ar || "").trim().slice(0, 300) }); return 1; };
  on("#cuAdd", () => { if (addOne($("#cuIt").value, $("#cuAr").value)) { toast("اتضافت — هتجيلك في المراجعة"); weakView(); } });
  on("#cuBulkAdd", () => { let n = 0; $("#cuLines").value.split(/\n+/).forEach(l => { const k = l.indexOf("="); n += k > 0 ? addOne(l.slice(0, k), l.slice(k + 1)) : addOne(l, ""); }); toast(`اتضاف ${n}`); weakView(); });
  app.querySelectorAll("[data-wrm]").forEach(b => b.onclick = () => { emit("wd", { w: b.dataset.wrm, v: 0 }); weakView(); });
  app.querySelectorAll("[data-cud]").forEach(b => b.onclick = () => { emit("cud", { i: b.dataset.cud }); weakView(); });
  app.querySelectorAll("[data-hx]").forEach(b => b.onclick = () => { emit("hx", { i: b.dataset.hx }); weakView(); });
  app.querySelectorAll("[data-rule]").forEach(b => b.onclick = () => ruleDose(b.dataset.rule));
}
function ruleDose(g) {
  const its = nodeItems(g), gens = Object.keys(C.gens).filter(k => C.gens[k].after === g), specs = [];
  for (let k = 0; k < 12; k++) specs.push(gens.length && k % 3 === 2 ? { gen: rnd(gens) } : { id: rnd(its), t: rnd(["gram", "gram_t", "gram_t"]) });
  session({ title: "تمرين: " + C.nodes[g].title, mode: "test", requeue: 1, specs, back: weakView, onDone: S => evalView(S, { title: C.nodes[g].title }, weakView, true) });
}
/* ================= v2: 3 minutes, boss test, reading, missions ================= */
function quick3() {
  const ids = learnedIds(); if (!ids.length) return toast("لسه مفيش حاجات اتعلمتها");
  session({ title: "٣ دقايق", mode: "review", ids: pickPrio(ids, 10), back: home, onDone: S => resultView(S, { title: "٣ دقايق", back: home }) });
}
const lastBoss = () => P.boss.length ? P.boss[P.boss.length - 1] : null;
const bossDue = () => learnedIds().length >= 40 && (!lastBoss() || nowM() - lastBoss().t > 7 * DAY);
function bossTest() {
  const ids = learnedIds(); if (ids.length < 20) return toast("محتاج تتعلم حاجات أكتر الأول");
  const specs = pickPrio(ids, 32).map(i => ({ id: i }));
  shuf(unlockedGens()).slice(0, 4).forEach(g => specs.push({ gen: g }));
  shuf(courseSeq().filter(u => C.nodes[u].story && (passed(u) || (P.n[u] && P.n[u].story)))).slice(0, 4).forEach(u => specs.push({ story: u, qi: Math.floor(Math.random() * C.nodes[u].story.qs.length) }));
  session({ title: "اختبار الزعيم 👑", mode: "test", specs: shuf(specs), back: home, onDone: S => {
    const sc = Math.round(S.ok / Math.max(1, S.n) * 100), prev = lastBoss(); emit("boss", { sc, n: S.n });
    const byNode = {}; S.log.forEach(({ spec, ok }) => { const s = srcOf(spec); if (!s) return; const b = byNode[s] || (byNode[s] = [0, 0]); b[1]++; if (ok) b[0]++; });
    const weak = Object.entries(byNode).filter(([, b]) => b[1] >= 2 && b[0] / b[1] < .7).map(([k]) => k);
    resultView(S, { title: "اختبار الزعيم", back: home, score: sc, note: `${prev ? `المرة اللي فاتت: ${prev.sc}٪ ← النهارده: ${sc}٪ (${sc >= prev.sc ? "اتحسنت" : "نزلت شوية"}). ` : ""}${weak.length ? "أضعف حاجات: " + weak.map(k => "«" + C.nodes[k].title + "»").join("، ") : "مفيش وحدة وقعت تحت ٧٠٪."}` });
  } });
}
function knownLemmas() {
  const s = new Set(STOPW);
  learnedIds().concat([...TRIV]).forEach(i => { const it = C.items[i]; if (!it) return; (it.it + " " + (it.full || "") + " " + (it.opp || "")).split(/[^A-Za-zÀ-ÿ']+/).forEach(w => { if (w.length > 1) { const l = lemmaOf(w); s.add(l || w.toLowerCase()); } }); });
  return s;
}
function textKnown(lines, K) {
  let n = 0, k = 0; lines.forEach(t => t.split(/[^A-Za-zÀ-ÿ']+/).forEach(w => { w = w.replace(/^'+|'+$/g, ""); if (w.length < 2) return; n++; const l = lemmaOf(w) || w.toLowerCase(); if (K.has(l) || K.has(w.toLowerCase())) k++; })); return n ? Math.round(k / n * 100) : 0;
}
function readingView() {
  view = "read"; scrollTo(0, 0); LOC = { page: "read" };
  const K = knownLemmas();
  const list = Object.values(C.nodes).filter(n => n.story).map(n => ({ id: n.id, n, pc: textKnown(n.story.lines.map(l => l[0]), K) }));
  list.sort((a, b) => Math.abs(a.pc - 93) - Math.abs(b.pc - 93));
  let h = nav("read") + `<section class="card"><h1>قراية على مقاسك</h1><p class="mute">أحسن قراية للتعلّم هي اللي انت عارف فيها حوالي ٩٠–٩٥٪ من الكلمات: تفهمها، وفي نفس الوقت تتعلّم منها. القطع مترتبة من الأنسب ليك دلوقتي. دوس دوسة طويلة على أي كلمة مش عارفها.</p><table class="tbl"><tbody>`;
  list.forEach(x => { const fit = x.pc >= 88 && x.pc <= 97; h += `<tr class="click" data-rd="${x.id}"><td><span class="it">${esc(x.n.story.title)}</span><br><span class="small">${esc(x.n.title)}</span></td><td style="min-width:130px"><div class="meter"><i style="width:${x.pc}%"></i></div><span class="small">عارف ${x.pc}٪ ${fit ? "· مناسبة جدًا" : x.pc > 97 ? "· سهلة" : "· لسه صعبة"}</span></td></tr>`; });
  h += `</tbody></table></section>`;
  app.innerHTML = h; paintSync();
  app.querySelectorAll("[data-rd]").forEach(r => r.onclick = () => storyView(r.dataset.rd));
}
const MISSIONS = window.ANDIAMO_MISSIONS || [];
function weekNo() { return Math.floor((nowM() / DAY + 3) / 7); }
function missionsView() {
  view = "ms"; scrollTo(0, 0); LOC = { page: "ms" };
  const wk = weekNo(), done = m => P.ms[m.id];
  const avail = MISSIONS.filter(m => !m.after || passedOrTried(m.after) || (P.n[m.after] && P.n[m.after].learn));
  const pick = avail.filter(m => !done(m)).sort((a, b) => hash01(a.id + wk) - hash01(b.id + wk)).slice(0, 3);
  const card = m => `<div class="mcard ${done(m) ? "done" : ""}"><b>${esc(m.t)}</b>${m.say ? `<div class="ex"><div>${m.say.map(x => I(x)).join("<br>")}</div></div>` : ""}${m.tip ? `<p class="small">${rich(m.tip)}</p>` : ""}${done(m) ? `<span class="st done">عملتها ✓</span>` : `<button class="btn sm" data-ms="${m.id}">عملتها ✓</button>`}</div>`;
  let h = nav("ms") + `<section class="card"><h1>مهمات حقيقية في لِكّو</h1><p class="mute">الكلام اللي بتقوله فعلًا لإنسان حقيقي بيتحفر في دماغك أكتر من أي تمرين. كل أسبوع ٣ مهمات. لما تعملها علّم عليها، والكلمات اللي استخدمتها بتقوى في البرنامج.</p></section>`;
  h += `<h3>مهمات الأسبوع ده</h3><div class="mgrid">${pick.map(card).join("") || `<p class="mute">خلّصت كل المهمات المتاحة! هيظهر غيرها مع الوحدات الجاية.</p>`}</div>`;
  const rest = avail.filter(m => !pick.includes(m));
  if (rest.length) h += `<details style="margin-top:14px"><summary class="small">كل المهمات (${avail.length}) · عملت ${avail.filter(done).length}</summary><div class="mgrid">${rest.map(card).join("")}</div></details>`;
  app.innerHTML = h; paintSync();
  app.querySelectorAll("[data-ms]").forEach(b => b.onclick = () => { const m = MISSIONS.find(x => x.id === b.dataset.ms); emit("ms", { m: m.id, ids: (m.ids || []).filter(i => C.items[i]) }); toast("برافو! 👏 الكلمات دي اتسجلت إنك استخدمتها في الحقيقة"); missionsView(); });
}
Object.assign(PAGES, { flags: "نقاط ضعفي", read: "قراية", ms: "مهمات لِكّو" });


/* ================= v2: errors log ================= */
function logErr(where, e, spec) { try { const a = JSON.parse(lsGet("andiamo2.errlog") || "[]"); a.push([new Date().toISOString(), where, String(e && e.message || e).slice(0, 200), spec ? JSON.stringify(spec).slice(0, 120) : ""]); lsSet("andiamo2.errlog", JSON.stringify(a.slice(-30))); } catch (x) { } console.warn("andiamo", where, e); }
window.addEventListener("error", e => logErr("global", e.message || e.error));



/* ================= v2: level exam (A1, A2…) — measures your real level, no feedback until the end ================= */
const EXSEC = { voc: "فهم الكلمات", prod: "إنتاج (كتابة)", gram: "الجرامر", read: "قراية وفهم", sit: "المواقف" };
function levelNodeIds(lv) {
  const L = C.roadmap.find(x => x.lvl === lv); if (!L) return [];
  const ids = withGram(L.nodes).map(n => typeof n === "string" ? n : n.id).filter(id => C.nodes[id]);
  return ids.concat((C.sets || []).filter(id => C.nodes[id].lvl === lv));
}
function examSpecs(lv) {
  const nodes = levelNodeIds(lv), items = uniqBy(nodes.flatMap(nodeItems), x => x).filter(i => C.items[i] && !TRIV.has(i));
  const words = shuf(items.filter(i => C.items[i].kind !== "d")), gram = shuf(items.filter(i => C.items[i].kind === "d"));
  const specs = [], take = (arr, n, f) => { let k = 0; while (k < n && arr.length) { const s = f(arr.shift()); if (s) { specs.push(s); k++; } } };
  take(words, 12, i => ({ id: i, t: rnd(["rec_ar", "rec"]), sec: "voc" }));
  take(words, 10, i => { const t = ["cloze_t", "prod"].find(x => canType(C.items[i], x)); return t ? { id: i, t, sec: "prod" } : null; });
  take(words, 6, i => canType(C.items[i], "sit") ? { id: i, t: "sit", sec: "sit" } : null);
  take(gram, 9, i => ({ id: i, t: rnd(["gram_t", "gram_t", "gram"]), sec: "gram" }));
  const gens = Object.keys(C.gens).filter(g => isGramGen(g) && nodes.includes(C.gens[g].after)); for (let k = 0; k < 5 && gens.length; k++) specs.push({ gen: rnd(gens), sec: "gram" });
  const stories = nodes.filter(id => C.nodes[id].story); shuf(stories).slice(0, 6).forEach(id => specs.push({ story: id, qi: Math.floor(Math.random() * C.nodes[id].story.qs.length), sec: "read" }));
  return shuf(specs);
}
function levelExam(lv) {
  const specs = examSpecs(lv); if (specs.length < 15) return toast("المستوى ده لسه مفيهوش محتوى كفاية لامتحان");
  const m = modal(`<h2>امتحان مستوى ${lv}</h2><p class="mute">${specs.length} سؤال من كل المستوى: كلمات (فهم وكتابة)، جرامر، مواقف، وقراية. <b>مفيش تصحيح ولا تلميحات أثناء الامتحان</b> — النتيجة والتصحيح في الآخر. خد وقتك، حوالي ٢٥–٣٥ دقيقة.</p><p class="small">الامتحان بيقيس القراية والكتابة والفهم بس (مفيش سمع ولا كلام)، وبيسحب أسئلة من المستوى كله — حتى الوحدات اللي لسه ما ذاكرتهاش. ده مقصود: عشان يقيس مستواك الحقيقي.</p><div class="row"><button class="btn" id="exGo">ابدأ الامتحان</button><button class="btn plain" data-x>مش دلوقتي</button></div>`);
  m.querySelector("#exGo").onclick = () => { m.remove(); session({ title: `امتحان مستوى ${lv}`, mode: "test", exam: 1, specs, back: examsView, onDone: S => examResult(lv, S) }); };
}
function examResult(lv, S) {
  const log = S.exlog || [], by = {}; Object.keys(EXSEC).forEach(k => by[k] = [0, 0]);
  log.forEach(x => { const k = x.spec.sec || "voc"; by[k][1]++; if (x.ok) by[k][0]++; });
  const secs = Object.entries(by).filter(([, v]) => v[1]); const p = {}; secs.forEach(([k, v]) => p[k] = pct(v[0], v[1]));
  const sc = pct(log.filter(x => x.ok).length, log.length), minSec = Math.min(...Object.values(p));
  const v = sc >= 80 && minSec >= 60 ? "pass" : sc >= 60 ? "part" : "below";
  const prev = (P.lx[lv] || []).slice(-1)[0];
  emit("lx", { lv, sc, p, v });
  const V = { pass: [`مستوى ${lv} متحقق ✓`, "y", `انت فعلًا في مستوى ${lv} في القراية والكتابة والفهم. تقدر تركز على اللي بعده، والمراجعة هتحافظ على ده.`], part: [`${lv} جزئي`, "", `عندك أساس ${lv} بس فيه أجزاء لسه مش ثابتة. شوف الأقسام الحمرا تحت — دي اللي تقفلها قبل ما تعتبر نفسك عدّيت ${lv}.`], below: [`لسه تحت ${lv}`, "x", `ده مش فشل — ده قياس. معناه إن المستوى لسه بيتبني. كمّل الوحدات بالترتيب وارجع امتحن بعد أسبوعين.`] }[v];
  const weakNodes = {}; log.filter(x => !x.ok).forEach(x => { const s = srcOf(x.spec); if (s) weakNodes[s] = (weakNodes[s] || 0) + 1; });
  view = "exam"; scrollTo(0, 0);
  let h = nav("", "نتيجة الامتحان") + `<section class="card"><p class="small" style="margin:0">امتحان مستوى ${lv} · ${log.length} سؤال</p><div class="row" style="justify-content:space-between;align-items:flex-end"><h1 class="${V[1]}" style="margin:0">${V[0]}</h1><b style="font-size:42px" class="${V[1]}">${sc}٪</b></div><p>${esc(V[2])}</p>${prev ? `<p class="small">المرة اللي فاتت: ${prev.sc}٪ ← النهارده ${sc}٪</p>` : ""}
  <div class="grid3" style="margin-top:10px">${secs.map(([k, x]) => `<div class="stat ${p[k] < 60 ? "red" : p[k] >= 80 ? "acc" : ""}"><b>${p[k]}٪</b><span>${EXSEC[k]} (${x[0]}/${x[1]})</span></div>`).join("")}</div>
  <p class="small">«متحقق» = ٨٠٪ أو أكتر إجمالي، ومفيش قسم تحت ٦٠٪. ده تقدير لمستواك في القراية والكتابة بس، مش شهادة رسمية.</p></section>`;
  const wn = Object.entries(weakNodes).sort((a, b) => b[1] - a[1]).slice(0, 6);
  if (wn.length) h += `<section class="card"><h3>الأماكن اللي وقعت فيها</h3><div class="row">${wn.map(([id, n]) => `<button class="btn sm ghost" data-node="${id}">${C.nodes[id].kind === "gram" ? "G · " : ""}${esc(C.nodes[id].title)} (${n})</button>`).join("")}</div></section>`;
  const wr = log.filter(x => !x.ok);
  if (wr.length) h += `<section class="card"><h3>التصحيح (${wr.length})</h3><table class="tbl"><tbody>${wr.map(x => { const it = x.spec.id && C.items[x.spec.id]; if (it) return `<tr><td><span class="it">${esc(it.kind === "d" ? it.full : it.it)}</span></td><td>${esc(it.kind === "d" ? it.exAr || "" : it.ar)}</td><td class="small">${x.typed !== undefined ? `كتبت: ${esc(x.typed || "—")}` : ""}</td><td>${hardBtn(it.id)}</td></tr>`; return `<tr><td colspan="4" class="small">${x.spec.story ? `سؤال قراية من «${esc(C.nodes[x.spec.story].story.title)}»` : "تمرين جرامر متولّد"}</td></tr>`; }).join("")}</tbody></table></section>`;
  h += `<div class="row"><button class="btn" id="exBack">كل امتحانات المستوى</button><button class="btn plain" id="exHome">الرئيسية</button></div>`;
  app.innerHTML = h; paintSync(); $("#exBack").onclick = examsView; $("#exHome").onclick = home;
}
function examsView() {
  view = "exams"; scrollTo(0, 0); LOC = { page: "exams" };
  let h = nav("exams") + `<section class="card"><h1>امتحانات المستوى</h1><p class="mute">في آخر كل مستوى امتحان شامل يحدد مستواك الحقيقي فيه. تقدر تدخله في أي وقت، بس الأنسب لما تخلّص وحدات المستوى. كرّره كل أسبوعين وشوف الخط بيطلع ولا لأ.</p></section>`;
  C.roadmap.forEach(L => {
    const ids = levelNodeIds(L.lvl), real = ids.filter(id => C.nodes[id]), done = real.filter(id => passed(id) && !isGramNode(id)).length, tot = real.filter(id => !isGramNode(id)).length, hist = P.lx[L.lvl] || [], last = hist[hist.length - 1];
    const can = examSpecs(L.lvl).length >= 15;
    h += `<section class="card"><div class="row" style="justify-content:space-between"><div><h2 style="margin:0">${L.lvl} <span class="small">${esc(L.ar)}</span></h2><p class="small" style="margin:4px 0">خلّصت ${done}/${tot} من المستوى</p></div>${can ? `<button class="btn" data-ex="${L.lvl}">امتحن ${L.lvl}</button>` : `<span class="st">قريبًا</span>`}</div>
    ${last ? `<p>آخر نتيجة: <b class="${last.v === "pass" ? "y" : last.v === "below" ? "x" : ""}">${last.sc}٪ — ${last.v === "pass" ? "متحقق ✓" : last.v === "part" ? "جزئي" : "لسه تحت المستوى"}</b></p><div class="row small">${hist.slice(-8).map(x => `<span class="chip">${new Date(x.t * 60000).toLocaleDateString("ar-EG", { day: "numeric", month: "short" })}: ${x.sc}٪</span>`).join("")}</div>` : can ? `<p class="small">لسه ما امتحنتش.</p>` : ""}</section>`;
  });
  app.innerHTML = h; paintSync();
  app.querySelectorAll("[data-ex]").forEach(b => b.onclick = () => levelExam(b.dataset.ex));
}
Object.assign(PAGES, { exams: "امتحانات المستوى" });

/* ================= v2: listen today (real episodes, 5–10 min, matched to what you study) ================= */
const LISTEN = window.ANDIAMO_LISTEN || [], LTOPIC = window.ANDIAMO_LISTEN_TOPIC || {};
function listenLevel() { /* adapt to your own ratings: hard → stay A1, easy → move to A2 */
  const rs = Object.values(P.ls).sort((a, b) => b.t - a.t).slice(0, 5).map(x => x.r);
  const base = passed("u10") || learnedIds().length > 450 ? "A2" : "A1";
  const easy = rs.filter(r => r === "e").length, hard = rs.filter(r => r === "h").length;
  return hard >= 2 ? "A1" : easy >= 3 ? "A2" : base;
}
function listenPicks() {
  const lv = listenLevel(), seen = id => P.ls[id] || P.lbad[id];
  const cur = [nextOpen(), ...courseSeq().filter(id => P.n[id] && (P.n[id].learn || P.n[id].prac)).slice(-3), ...gramSeq().filter(g => gramTouched(g)).slice(-2)].filter(Boolean);
  const want = new Set(cur.map(id => LTOPIC[id]).filter(Boolean));
  const score = x => (x.lvl === lv ? 3 : 0) + (x.tags.some(t => want.has(t)) ? 2 : 0) + (x.min <= 10 ? 1.5 : 0) + (x.tags.includes("arch") || x.tags.includes("culture") ? .4 : 0) + hash01(x.id + today()) * 1.2;
  const pool = LISTEN.filter(x => !seen(x.id)).sort((a, b) => score(b) - score(a));
  const todayDone = LISTEN.filter(x => P.ls[x.id] && P.ls[x.id].t >= dayStart());
  return { lv, main: pool.find(x => x.min <= 10) || pool[0], extra: pool.filter(x => x !== (pool.find(y => y.min <= 10) || pool[0])).slice(0, 3), todayDone, left: pool.length };
}
function listenView() {
  view = "listen"; scrollTo(0, 0); LOC = { page: "listen" };
  const p = listenPicks(), n = (P.days[today()] || {}).ls || 0;
  const card = (x, main) => `<div class="lcard ${main ? "main" : ""}"><div class="row" style="justify-content:space-between"><span class="small">${esc(x.src)} · ${x.lvl} · ~${x.min} دقيقة</span>${main ? `<b class="small" style="color:var(--acc)">حلقة النهارده</b>` : ""}</div>
    <b dir="ltr" class="it" style="display:block;margin:6px 0">${esc(x.title)}</b><p class="small" style="margin:0 0 8px">${esc(x.ar)}</p>
    <div class="row"><a class="btn sm" href="${x.url}" target="_blank" rel="noopener" data-lo="${x.id}">▶ افتح في يوتيوب</a><span class="lrate" data-lr="${x.id}" hidden><span class="small">سمعتها؟ كانت:</span> <button class="btn sm plain" data-r="e">سهلة</button><button class="btn sm plain" data-r="m">مناسبة</button><button class="btn sm plain" data-r="h">صعبة</button></span><button class="btn sm plain" data-lok="${x.id}">سمعتها ✓</button><button class="lnk small" data-lbad="${x.id}">اللينك بايظ؟</button></div></div>`;
  let h = nav("listen") + `<section class="card"><h1>اسمع النهارده 🎧</h1><p class="mute">أقل حاجة حلقة واحدة (٥–١٠ دقايق). الحلقة بتتختار على مستواك (${p.lv}) وعلى الوحدة اللي انت فيها. شغّل الترجمة الإيطالي على الشاشة لو موجودة. وأي كلمة تلقطها، ضيفها في «المحفوظ» بإيدك.</p>
  <div class="grid3"><div class="stat ${n ? "acc" : "red"}"><b>${n}</b><span>سمعت النهارده</span></div><div class="stat"><b>${Object.keys(P.ls).length}</b><span>حلقة سمعتها لحد دلوقتي</span></div><div class="stat"><b>${p.left}</b><span>حلقة لسه مستنياك</span></div></div></section>`;
  if (p.main) h += card(p.main, true) + (p.extra.length ? `<h3 style="margin:16px 0 6px">لو خلّصت أو كانت سهلة: كمان</h3>` + p.extra.map(x => card(x)).join("") : "");
  else h += `<section class="card"><p>خلّصت كل الحلقات المتاحة! قولّي أضيف غيرها.</p></section>`;
  if (p.todayDone.length) h += `<section class="card"><h3>سمعتها النهارده</h3>${p.todayDone.map(x => `<div class="small">✓ ${esc(x.title)}</div>`).join("")}</section>`;
  app.innerHTML = h; paintSync();
  app.querySelectorAll("[data-lo]").forEach(a => a.addEventListener("click", () => { const r = app.querySelector(`[data-lr="${a.dataset.lo}"]`); if (r) r.hidden = false; }));
  app.querySelectorAll("[data-lok]").forEach(b => b.onclick = () => { const r = app.querySelector(`[data-lr="${b.dataset.lok}"]`); r.hidden = false; b.hidden = true; });
  app.querySelectorAll("[data-lr]").forEach(w => w.querySelectorAll("[data-r]").forEach(b => b.onclick = () => { emit("ls", { id: w.dataset.lr, r: b.dataset.r }); toast(b.dataset.r === "h" ? "تمام — الجاية هتبقى أسهل شوية" : b.dataset.r === "e" ? "برافو! الجاية هتبقى أصعب شوية" : "برافو 👏"); listenView(); }));
  app.querySelectorAll("[data-lbad]").forEach(b => b.onclick = () => { emit("lb", { id: b.dataset.lbad }); toast("اتعدّت — جبتلك غيرها"); listenView(); });
}
Object.assign(PAGES, { listen: "اسمع النهارده" });
/* ================= v2: today's plan note (1. 2. 3.) — tracked live ================= */



/* ================= v2: session evaluation + daily warnings ================= */
const pct = (a, b) => b ? Math.round(a / b * 100) : null;
function recentAcc(days) { let a = 0, c = 0; for (let k = 1; k <= days; k++) { const d = P.days[dayOff(k)]; if (d) { a += d.a; c += d.c; } } return a >= 20 ? Math.round(c / a * 100) : null; }
function daysWithout(key) { /* consecutive studied days (incl. today) without any `key` answers */
  let n = 0; for (let k = 0; k < 30; k++) { const d = P.days[dayOff(k)]; if (!d || !d.a) { if (k === 0) { n++; continue; } break; } if (d[key]) break; n++; } return n;
}
function dayWarnings() {
  const td = P.days[today()] || { a: 0 }, w = [];
  const ng = daysWithout("gr"), nr = daysWithout("rv"), due = dueIds().length, weak = gramRows().filter(r => r.st === "weak");
  if (!td.gr) w.push(ng <= 1 ? { lv: 1, t: "خد بالك: ما ذاكرتش جرامر النهارده خالص. الجرامر هو اللي بيخلّيك تركّب جمل بنفسك بدل ما تحفظ جمل جاهزة — من غيره الكلمات بتفضل متشلّحة." } : ng === 2 ? { lv: 2, t: "ده تاني يوم ورا بعض من غير جرامر. أنا بحذّرك: القواعد اللي خدتها بتبدأ تتمسح من دماغك من النهارده، وهترجع تغلط في حاجات كنت عارفها." } : { lv: 3, t: `بقالك ${ng} أيام من غير جرامر. ده تقصير حقيقي في يومك. ١٠ دقايق جرعة جرامر دلوقتي أهم من أي حاجة تانية.` });
  if (due && !td.rv) w.push(nr <= 1 ? { lv: 1, t: `ما راجعتش القديم النهارده، وعندك ${due} حاجة مستحقة. اللي ما بيتراجعش في ميعاده بيتنسي — ده مش رأي، ده منحنى النسيان.` } : { lv: nr >= 3 ? 3 : 2, t: `ده يوم رقم ${nr} من غير مراجعة. المستحق وصل ${due}، وكل يوم بيعدّي الحاجات دي بتضعف أكتر ومراجعتها بتبقى أصعب.` });
  const nl = daysWithout("ls"); if (LISTEN.length && !td.ls && nl >= 2) w.push({ lv: nl >= 3 ? 3 : 2, t: nl === 2 ? "ده تاني يوم من غير سمع. ودنك هي اللي هتفهم الإيطاليين في الشارع — ٥ دقايق بس." : `بقالك ${nl} أيام من غير سمع. ده بيخلّيك تفهم المكتوب بس ومتلقطش الكلام. افتح «اسمع النهارده» دلوقتي.` });
  if (weak.length && td.gr) w.push({ lv: 1, t: `قواعد ضعيفة لسه: ${weak.slice(0, 3).map(r => "«" + r.n.title + "»").join("، ")}. ركّز عليها في الجرعة الجاية.` });
  return w;
}
const warnHTML = w => w.length ? `<div class="warns">${w.map(x => `<div class="warn lv${x.lv}">${x.lv >= 3 ? "⛔" : x.lv === 2 ? "⚠️" : "⚠"} ${esc(x.t)}</div>`).join("")}</div>` : "";
function verdictOf(S) {
  const acc = pct(S.ok, S.n), base = recentAcc(14), avgT = S.n ? S.dt / S.n / 1000 : 0, gr = S.cat.gr;
  const out = [];
  if (S.n < 8) out.push("جلسة قصيرة جدًا — مفيدة، بس الذاكرة بتحتاج ١٥–٢٠ سؤال على الأقل عشان تثبت حاجة.");
  if (acc >= 90) out.push("دقة عالية جدًا. لو الأسئلة بقت سهلة عليك كده، البرنامج هيطلّع أصعب تلقائيًا."); else if (acc >= 75) out.push("أداء كويس. الغلطات دي هي بالظبط اللي هترجعلك الأيام الجاية."); else if (acc >= 60) out.push("أداء متوسط — في حاجات لسه مش ثابتة. راجع الغلطات تحت قبل ما تنام."); else out.push("أداء ضعيف النهارده. مش مشكلة لو كانت حاجات جديدة، بس لو قديمة يبقى محتاج تراجع أكتر وتجرّب «٣ دقايق» بكرة الصبح.");
  if (base != null && acc != null) out.push(acc >= base + 5 ? `أحسن من متوسطك آخر أسبوعين (${base}٪) 👏` : acc <= base - 8 ? `أقل من متوسطك آخر أسبوعين (${base}٪) — يمكن تعبان أو سرحان؟` : `قريب من متوسطك (${base}٪).`);
  if (S.nh >= 3) out.push(`اترددت في ${S.nh} أسئلة (جاوبت صح بس ببطء) — دول لسه مش أوتوماتيك عندك.`);
  if (S.nf >= 2) out.push(`${S.nf} غلطات واثقة ⚡ — حاجات فاكرها غلط. دي أهم حاجة تبص عليها.`);
  if (gr && gr[0]) out.push(`الجرامر: ${gr[1]}/${gr[0]} (${pct(gr[1], gr[0])}٪).`); else out.push("ولا سؤال جرامر في الجلسة دي.");
  if (avgT > 25) out.push(`متوسط وقتك ${Math.round(avgT)} ثانية للسؤال — بطيء شوية، يمكن كنت بتعمل حاجة تانية؟`);
  return { acc, out };
}
function evalView(S, cfg, after, natural) {
  view = "eval"; scrollTo(0, 0);
  const v = verdictOf(S), cats = [["ph", "عبارات"], ["nw", "جديد"], ["rv", "مراجعة القديم"], ["gr", "جرامر"], ["st", "قراية وفهم"]].filter(([k]) => S.cat[k] || k === "gr");
  let h = nav("", "تقييم الجلسة") + `<section class="card"><p class="small" style="margin:0">${esc(cfg.title || "")}</p><div class="row" style="justify-content:space-between;align-items:flex-end"><h1 style="margin:0">تقييم الجلسة</h1><b class="${v.acc >= 75 ? "y" : v.acc >= 60 ? "" : "x"}" style="font-size:42px">${v.acc}٪</b></div>
  <div class="grid3" style="margin:10px 0">${cats.map(([k, t]) => { const c = S.cat[k]; return `<div class="stat ${c && pct(c[1], c[0]) < 60 ? "red" : ""}"><b>${c ? `${c[1]}/${c[0]}` : "—"}</b><span>${t}</span></div>`; }).join("")}<div class="stat"><b>${Math.round((performance.now() - S.t0s) / 60000)} د</b><span>مدة الجلسة</span></div></div>
  <ul class="verdict">${v.out.map(x => `<li>${esc(x)}</li>`).join("")}</ul></section>`;
  h += planNoteHTML(true) + warnHTML(dayWarnings());
  const wr = uniqBy(S.wrong.filter(w => w.id && C.items[w.id]), w => w.id);
  if (wr.length) h += `<section class="card"><h3>غلطاتك في الجلسة</h3><table class="tbl"><tbody>${wr.map(w => { const it = C.items[w.id]; return `<tr><td><span class="it">${esc(it.kind === "d" ? it.full : it.it)}</span></td><td>${esc(it.kind === "d" ? it.exAr || "" : it.ar)}</td><td>${hardBtn(it.id)}</td></tr>`; }).join("")}</tbody></table></section>`;
  const td = P.days[today()] || {};
  h += `<div class="row">${!dailyPlan().all ? `<button class="btn" id="eG">كمّل خطة النهارده ▸</button>` : ""}<button class="btn plain" id="eOk">${natural ? "كمّل" : "رجوع"}</button><button class="btn plain" id="eH">كل تقييماتي</button></div>`;
  app.innerHTML = h; paintSync();
  $("#eOk").onclick = after; $("#eH").onclick = historyView;
  const g = $("#eG"); if (g) g.onclick = startDay;
}

/* ================= v2: grammar report + daily grammar dose ================= */

/* grammar a unit leans on: its own grammar lesson(s) + explicit needs (A2 units use past tense / reflexives early) */
const NEEDS = { u11: ["g10", "g9"], u12: ["g10"], u13: ["g10", "g9"], u14: ["g8"], u15: ["g4"], u16: ["g7"], u17: ["g7"], u18: ["g9"], u19: ["g7"], u20: ["g7", "g10"] };
function gramNeeds(id) { const own = gramSeq().filter(g => C.nodes[g].after === id); return uniqBy(own.concat(NEEDS[id] || [], (C.A2NEEDS || {})[id] || []), x => x).filter(g => C.nodes[g]); }
const gramTouched = g => !!((P.n[g] && (P.n[g].learn || P.n[g].prac || P.n[g].done || P.n[g].skip)) || (P.gstat[g] && P.gstat[g].a >= 5));
function gramGate(id, miss) {
  const m = modal(`<h2>قبل الاختبار: الجرامر بتاع الوحدة دي</h2><p class="mute">جمل الوحدة دي قايمة على القواعد دي، ولسه ما اتمرنتش عليها ولا مرة. لو دخلت الاختبار من غيرها هتكون حافظ جمل من غير ما تفهمها.</p>
  <div class="grid">${miss.map(g => `<button class="btn ghost" data-node="${g}">G · ${esc(C.nodes[g].title)} — ${esc(C.nodes[g].ar)}</button>`).join("")}</div>
  <div class="row" style="margin-top:12px"><button class="btn" data-node="${miss[0]}">افتح أول قاعدة</button><button class="btn plain" id="gGo">ادخل الاختبار برضه</button></div>`);
  m.addEventListener("click", e => { if (e.target.closest("[data-node]")) m.remove(); });
  m.querySelector("#gGo").onclick = () => { m.remove(); emit("st", { n: id, k: "gok", v: 1 }); testFor(id); };
}
function gramRows() {
  return gramSeq().map(id => {
    const n = C.nodes[id], its = nodeItems(id), g = P.gstat[id];
    const rec = g ? g.rec : [], racc = rec.length >= 5 ? pct(rec.reduce((a, b) => a + b, 0), rec.length) : null;
    const m = mastery(id), st = !g || g.a < 5 ? "new" : racc < 60 ? "weak" : racc < 80 || m < 40 ? "mid" : "strong";
    return { id, n, its, g, racc, m, st, open: isOpen(id), ago: g && g.last ? Math.floor((nowM() - g.last) / DAY) : null };
  });
}
function gramDose(n) {
  n = typeof n === "number" ? n : 12;
  const specs = gramPick(n); if (!specs.length) return toast("لسه مفيش درس جرامر مفتوح");
  session({ title: "جرعة جرامر (أضعف حاجات عندك)", mode: "test", requeue: 1, specs, back: home, onDone: S => evalView(S, { title: "جرعة جرامر" }, meView, true) });
}
function gramView() {
  view = "gram"; scrollTo(0, 0); LOC = { page: "gram" };
  const rows = gramRows(), lab = { weak: ["ضعيفة", "x"], mid: ["محتاجة تثبيت", ""], strong: ["قوية", "y"], new: ["لسه ما اتقاستش", "small"] };
  const td = P.days[today()] || {};
  let h = nav("gram") + `<section class="card"><h1>الجرامر: تقييمك قاعدة قاعدة</h1><p class="mute">كل قاعدة ليها تقييم من آخر ٢٠ سؤال عليها (أسئلة القاعدة + التمارين المتولّدة)، والإتقان، وآخر مرة اتمرنت عليها. «جرعة الجرامر» بتختار لوحدها أضعف ٣ قواعد وأقدمهم.</p>
  <div class="grid3" style="margin:10px 0"><div class="stat ${td.gr ? "acc" : "red"}"><b>${td.gr || 0}</b><span>سؤال جرامر النهارده</span></div><div class="stat"><b>${daysWithout("gr")}</b><span>يوم من غير جرامر</span></div><div class="stat"><b>${rows.filter(r => r.st === "strong").length}/${rows.length}</b><span>قواعد قوية</span></div></div>
  <div class="row"><button class="btn" id="gD">جرعة جرامر (١٢ سؤال)</button><button class="btn ghost" id="gD2">جرعة كبيرة (٢٥)</button></div></section>`;
  h += warnHTML(dayWarnings().filter(w => /جرامر|قواعد/.test(w.t)));
  h += `<section class="card"><table class="tbl stack"><thead><tr><th>القاعدة</th><th>الحالة</th><th>دقة آخر ٢٠</th><th>الإتقان</th><th>آخر تمرين</th><th></th></tr></thead><tbody>${rows.map(r => `<tr><td><span class="it">${esc(r.n.title)}</span><br><span class="small">${esc(r.n.ar)}</span></td><td><span class="${lab[r.st][1]}">${lab[r.st][0]}</span></td><td>${r.racc != null ? r.racc + "٪" : "—"}</td><td><div class="meter" style="width:80px"><i style="width:${r.m}%"></i></div></td><td class="small">${r.ago == null ? "أبدًا" : r.ago === 0 ? "النهارده" : r.ago === 1 ? "امبارح" : `من ${r.ago} يوم`}</td><td><button class="btn sm plain" data-goal="${r.id}">افتح</button></td></tr>`).join("")}</tbody></table></section>`;
  app.innerHTML = h; paintSync();
  $("#gD").onclick = () => gramDose(12); $("#gD2").onclick = () => gramDose(25);
}

/* ================= v2: history of evaluations ================= */
function historyView() {
  view = "hist"; scrollTo(0, 0); LOC = { page: "hist" };
  const days = Array.from({ length: 14 }, (_, k) => [dayOff(k), P.days[dayOff(k)]]).filter(([, d]) => d && d.a);
  const cell = (d, k) => d[k] ? `${d[k + "c"] || 0}/${d[k]}` : `<span class="x">٠</span>`;
  let h = nav("hist") + `<section class="card"><h1>تقييماتي</h1><p class="mute">كل يوم وكل جلسة متقيّمة. الأحمر = حاجة اتقصّر فيها.</p>${warnHTML(dayWarnings())}</section>`;
  h += `<section class="card"><h3>آخر ١٤ يوم</h3><div class="scroll"><table class="tbl"><thead><tr><th>اليوم</th><th>الأسئلة</th><th>الدقة</th><th>جديد</th><th>مراجعة</th><th>جرامر</th></tr></thead><tbody>${days.map(([k, d]) => `<tr><td>${k}</td><td>${d.a}</td><td>${pct(d.c, d.a)}٪</td><td>${cell(d, "nw")}</td><td>${cell(d, "rv")}</td><td>${cell(d, "gr")}</td></tr>`).join("") || `<tr><td colspan="6" class="mute">لسه مفيش</td></tr>`}</tbody></table></div></section>`;
  const ses = P.ses.slice().reverse().slice(0, 60);
  h += `<section class="card"><h3>الجلسات</h3><div class="scroll"><table class="tbl"><thead><tr><th>إمتى</th><th>الجلسة</th><th>النتيجة</th><th>جرامر</th><th>تردد / واثقة</th><th>المدة</th></tr></thead><tbody>${ses.map(x => { const a = pct(x.ok, x.n); const dt = new Date(x.t * 60000); return `<tr><td class="small">${dt.toLocaleDateString("ar-EG")} ${dt.toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" })}</td><td>${esc(x.ti || x.m)}</td><td class="${a < 60 ? "x" : a >= 85 ? "y" : ""}">${x.ok}/${x.n} (${a}٪)</td><td>${x.gr ? `${x.gr[1]}/${x.gr[0]}` : `<span class="x">—</span>`}</td><td>${x.h || 0} / ${x.f || 0}</td><td>${Math.round((x.d || 0) / 60)} د</td></tr>`; }).join("") || `<tr><td colspan="6" class="mute">الجلسات اللي هتخلّصها من دلوقتي هتظهر هنا.</td></tr>`}</tbody></table></div></section>`;
  app.innerHTML = h; paintSync();
}
Object.assign(PAGES, { gram: "الجرامر", hist: "تقييماتي" });

/* ================= v3: phrases (reflex chunks) ================= */
let PHT = null;
const DEVCLASS = (() => { try { return matchMedia("(pointer:coarse)").matches ? "touch" : "desk"; } catch (e) { return "desk"; } })();
/* personal speed per device: ms per "unit" (answer chars for typing, prompt chars for choosing), only from right answers */
const phKey = typed => "ph" + (typed ? "t" : "m") + "@" + DEVCLASS;
const phUnits = (typed, ans, ql) => typed ? ans.length + 8 : ql + 20;
const PH_NEW = 8;
const phPrompt = it => it.sit ? esc(it.sit) : `«${esc(it.ar)}»`;
function phPool(it, n, key) {
  const ph = Object.values(C.items).filter(x => x.ph && x.id !== it.id && x[key] && !TRIV.has(x.id));
  const same = shuf(ph.filter(x => x.node === it.node || x.g === it.g)).slice(0, 1), rest = shuf(ph.filter(x => x.node !== it.node && x.g !== it.g)); /* options from other situations are less likely to also fit this one */
  const seen = new Set([plain(it[key])]), out = [];
  for (const x of same.concat(rest)) { const k = plain(x[key]); if (!seen.has(k)) { seen.add(k); out.push(x); } if (out.length >= n) break; }
  return out;
}
function phType(id, mcOnly) {
  const it = C.items[id], L = lvl(id);
  const c = mcOnly ? ["phs", "phs", "phr"] : L <= 1 ? ["phs", "phr", "phs"] : L <= 3 ? ["phs", "phf", "pht", "pht"] : ["pht", "pht", "phf", "phs"];
  const ok = c.filter(t => canType(it, t)); return rnd(ok.length ? ok : ["phr"]);
}
function newPhCard(box, it, go) {
  clearTimeout(PHT);
  box.innerHTML = `<div class="qk"><span>عبارة جديدة — احفظها صمّ زي ما هي</span></div>
  <div class="leech">${it.sit ? `<p class="small" style="margin:0">الموقف: ${esc(it.sit)}</p>` : ""}<p class="q" style="margin:4px 0">${I(it.it)}</p><p style="margin:0"><b>${esc(it.ar)}</b>${it.reg ? ` <span class="regt">${esc(it.reg)}</span>` : ""}</p>${it.lit ? `<p class="small">حرفيًا: «${esc(it.lit)}»</p>` : ""}${it.full && it.full !== it.it ? `<div class="ex"><div>${I(it.full)}<br><span class="small">${esc(it.exAr || "")}</span></div></div>` : ""}${it.note ? `<p class="note">${rich(it.note)}</p>` : ""}
  <p class="small">قولها في سرّك ٣ مرات وانت متخيّل الموقف. بعد كده هسألك عليها بعدّاد.</p></div><div class="row"><button class="btn" id="lgo">جاهز</button>${hardBtn(it.id)}</div>`;
  $("#lgo").onclick = go; $("#lgo").focus();
}
/* very strict clock: choice ~3 s, typing ~6 s growing with length. Right but late = "not automatic yet" */
function phTimer(box, spec, it) {
  clearTimeout(PHT);
  const q = box.querySelector(".q"), ql = q ? q.textContent.length : 30;
  const typed = spec.t === "pht" || spec.t === "phf";
  const ans = spec.t === "phf" ? words(it.it).slice(1).join(" ") : it.it;
  let base = typed ? 6000 + 150 * Math.max(0, ans.length - 12) + 30 * Math.max(0, ql - 40) : 3000 + 40 * Math.max(0, ql - 25);
  if (typed && DEVCLASS === "touch") base *= 1.6; /* phone keyboards + accents are slower */
  const arr = (P.rt || {})[phKey(typed)], u = phUnits(typed, ans, ql);
  /* once it knows your real speed on this device: your fluent speed + 15%, never laxer than 1.8x nor stricter than 0.7x the default */
  spec.lim = arr && arr.length >= 8 ? Math.round(Math.max(base * .7, Math.min(base * 1.8, median(arr) * u * 1.15))) : Math.round(base);
  spec.units = u; spec.typed = typed;
  spec.t0 = performance.now();
  box.insertAdjacentHTML("afterbegin", `<div class="tbar"><i style="animation-duration:${spec.lim}ms"></i></div>`);
  PHT = setTimeout(() => { if (!box.isConnected || box.querySelector(".fb")) return; box.classList.add("late"); const k = box.querySelector(".qk"); if (k) k.insertAdjacentHTML("beforeend", `<span class="x">عدّى الوقت</span>`); }, spec.lim);
}
/* typed the right word with the wrong ending (parla for parlo, caro for cara) */
function formSlip(a, b) {
  const x = norm(a).split(" "), y = norm(b).split(" "); if (x.length !== y.length) return false;
  let slip = false;
  for (let i = 0; i < x.length; i++) { if (x[i] === y[i]) continue; const p = x[i], q = y[i]; let c = 0; while (c < p.length && c < q.length && p[c] === q[c]) c++; if (p.length >= 2 && q.length >= 2 && c >= Math.max(2, Math.min(p.length, q.length) - 2) && Math.abs(p.length - q.length) <= 2 && lexicon().has(p)) slip = true; else return false; }
  return slip;
}
const isIdiomNode = s => /^i\d/.test(s);
/* equally right ways to say it: che cosa / cosa / che, tra / fra, plus hand-written alternatives */
function phAlts(it) {
  const out = new Set([it.it, ...(it.alt || [])]);
  for (const a of [...out]) {
    const v = [a.replace(/\btra\b/g, "fra"), a.replace(/\bfra\b/g, "tra"), a.replace(/\b([Cc])he cosa\b/, "$1osa"), a.replace(/\b([Cc])he cosa\b/, "$1he"), a.replace(/^Cosa\b/, "Che cosa"), a.replace(/^Cosa\b/, "Che")];
    v.forEach(x => out.add(x));
  }
  return [...out];
}
const phNodes = () => C.phrs.concat(C.sets.filter(isIdiomNode));
function phNewPool() {
  const fresh = id => C.items[id] && !TRIV.has(id) && !(P.s[id] && P.s[id][0] > 0);
  const A = uniqBy(C.phrs.flatMap(n => C.nodes[n].items), x => x).filter(fresh), B = uniqBy(C.sets.filter(isIdiomNode).flatMap(n => C.nodes[n].items), x => x).filter(fresh);
  const out = []; let a = 0, b = 0;
  while (a < A.length || b < B.length) { for (let k = 0; k < 7 && a < A.length; k++) out.push(A[a++]); if (b < B.length) out.push(B[b++]); }
  return out;
}
/* if the phrase backlog piles up, new phrases slow down by themselves */
const phCap = () => { const d = phDueIds().length; return d > 45 ? 0 : d > 30 ? 4 : PH_NEW; };
const phNewLeft = () => Math.min(phNewPool().length, Math.max(0, phCap() - ((P.days[today()] || {}).pn || 0)));
const isAuto = id => (P.pa[id] || []).length >= 4;
function phraseSession(o) {
  o = o || {};
  const due = pickPrio(phDueIds(), 40), fresh = o.noNew ? [] : phNewPool().slice(0, phNewLeft());
  const ids = due.slice(); fresh.forEach((id, k) => ids.splice(Math.min(ids.length, k * 3), 0, id));
  if (!ids.length) { toast("مفيش عبارات مستحقة دلوقتي. جرّب «رشّ سريع»"); return o.chainNext ? o.chainNext() : null; }
  session({ title: "عبارات النهارده", mode: "phr", ph: 1, ids, newIds: fresh, back: o.back || home, chainNext: o.chainNext, onDone: () => (o.back || phrasesView)() });
}
function rapidFire(pool, back) {
  const L = (pool || learnedIds()).filter(isPh);
  if (L.length < 4) return toast("لسه محتاج تتعلّم عبارات أكتر الأول");
  session({ title: "رشّ سريع", mode: "phr", ph: 1, mcOnly: 1, ids: pickPrio(L, Math.min(20, L.length)), back: back || phrasesView, onDone: back || phrasesView });
}

/* ================= v3: grammar error map ================= */
const PA6 = ["أنا (io)", "انت (tu)", "هو/هي (lui/lei)", "احنا (noi)", "انتو (voi)", "هم (loro)"];
const genOpen = g => { const a = C.gens[g].after; return passed(a) || stepDone(a, "learn") || stepDone(a, "prac") || (P.gstat["gen:" + g] && P.gstat["gen:" + g].a > 0); };
function gramKeys() {
  const keys = [];
  gramRows().filter(r => r.open || r.g).forEach(r => keys.push({ k: r.id, lab: r.n.title, sub: r.n.ar, rule: r.id }));
  const gens = Object.keys(C.gens).filter(g => isGramGen(g) && genOpen(g));
  gens.forEach(g => keys.push({ k: "gen:" + g, lab: C.gens[g].label, sub: "تمرين متولّد", rule: isGramNode(C.gens[g].after) ? C.gens[g].after : null }));
  const conj = gens.filter(g => g.startsWith("conj"));
  if (conj.length) for (let p = 0; p < 6; p++) keys.push({ k: "per:" + p, lab: "التصريف مع " + PA6[p], sub: "نفس الضمير بيقع معاك في أفعال مختلفة", per: p });
  keys.push({ k: "form", lab: "نهايات الكلمات جوه العبارات", sub: "تكتب الكلمة صح بس آخرها غلط (تصريف أو مذكر/مؤنث)" });
  return keys;
}
function keySpecs(key, n) {
  const out = [], conj = Object.keys(C.gens).filter(g => g.startsWith("conj") && genOpen(g));
  for (let i = 0; i < n; i++) {
    if (key.k.startsWith("gen:")) out.push({ gen: key.k.slice(4) });
    else if (key.k.startsWith("per:")) { if (conj.length) out.push({ gen: rnd(conj), per: key.per }); }
    else if (key.k === "form") { const g = conj.concat(["art", "pp"].filter(x => C.gens[x] && genOpen(x))); if (g.length) out.push({ gen: rnd(g) }); }
    else { const its = nodeItems(key.k), gens = Object.keys(C.gens).filter(g => C.gens[g].after === key.k); if (gens.length && (i % 2 || !its.length)) out.push({ gen: rnd(gens) }); else if (its.length) { const id = rnd(its); out.push({ id, t: lvl(id) >= 2 ? "gram_t" : rnd(["gram", "gram_t"]) }); } }
  }
  return out;
}
/* weakest first; a rule you never measured counts as half-weak so new rules get practised too */
function weakKeys() { return gramKeys().map(x => Object.assign(x, { w: gWeak(x.k) })).map(x => Object.assign(x, { score: x.w != null ? x.w : (x.rule === x.k ? .45 : -1) })).filter(x => x.score >= 0).sort((a, b) => b.score - a.score); }
function topWeak(n) { return weakKeys().filter(x => x.w != null && x.w >= .3 && P.gstat[x.k].rec.slice(-10).includes(0)).slice(0, n || 3); }
function gramPick(n) {
  const ks = weakKeys().slice(0, 3); if (!ks.length) return [];
  const shares = ks.length === 1 ? [n] : ks.length === 2 ? [Math.ceil(n * .6), Math.floor(n * .4)] : [Math.ceil(n * .5), Math.ceil(n * .25), n - Math.ceil(n * .5) - Math.ceil(n * .25)];
  return shuf(ks.flatMap((k, i) => keySpecs(k, shares[i]))).slice(0, n);
}
function gramDoseKey(k) {
  const key = gramKeys().find(x => x.k === k); if (!key) return;
  const specs = keySpecs(key, 12); if (!specs.length) return toast("مفيش تمارين للنقطة دي لسه");
  session({ title: "درّبني: " + key.lab, mode: "test", requeue: 1, specs, back: meView, onDone: S => evalView(S, { title: key.lab }, meView, true) });
}
function weakCard() {
  const tw = topWeak(3);
  return `<section class="card"><h3>أكتر ٣ حاجات بتغلط فيها</h3>${tw.length ? `<p class="small">البرنامج بيحسبها من غلطاتك ويكرّرها عليك أكتر لوحده لحد ما تثبت.</p><div class="wk">${tw.map(x => `<div class="wkrow"><div><b>${esc(x.lab)}</b><br><span class="small">${esc(x.sub || "")}</span></div><div class="meter red" style="width:80px" title="مش ثابت ${Math.round(x.w * 100)}٪"><i style="width:${Math.round(x.w * 100)}%"></i></div><button class="btn sm" data-wk="${x.k}">درّبني</button></div>`).join("")}</div>` : `<p class="mute">لسه مفيش غلطات متكررة كفاية عشان أحكم. كمّل وأنا بتابع.</p>`}<div class="row" style="margin-top:8px"><button class="btn sm plain" data-nav="gram">كل القواعد بالتفصيل ←</button></div></section>`;
}
document.addEventListener("click", e => { const b = e.target.closest("[data-wk]"); if (b) gramDoseKey(b.dataset.wk); });

/* ================= v3: mixed review (words + weak grammar + hard + opposites) ================= */
function oppPick(n) {
  const known = new Set(learnedIds().filter(id => !isPh(id) && C.items[id].kind !== "d").map(id => norm(C.items[id].it).split(" ").pop()));
  const c = Object.values(C.items).filter(x => x.opp && /^o\d/.test(x.node || "") && !(P.s[x.id] && P.s[x.id][0] > 0) && (known.has(norm(x.it)) || known.has(norm(x.opp))));
  const due = Object.values(C.items).filter(x => x.opp && /^o\d/.test(x.node || "") && P.s[x.id] && P.s[x.id][0] > 0 && P.s[x.id][1] <= nowM());
  return due.map(x => x.id).concat(shuf(c).slice(0, Math.max(0, n - due.length)).map(x => x.id)).slice(0, Math.max(n, due.length));
}
function mixedSession(o) {
  o = o || {};
  const td = P.days[today()] || {};
  const due = pickPrio(dueIds(), 30);
  const hd = pickPrio(hardAll().filter(id => !isPh(id) && !due.includes(id)), Math.max(0, 6 - (td.hd || 0)));
  const op = oppPick(3); const fresh = op.filter(id => !(P.s[id] && P.s[id][0] > 0)); if (fresh.length) emit("seed", { ids: fresh });
  const gr = gramPick(Math.max(4, 8 - (td.gr || 0)));
  const specs = shuf(due.concat(hd, op)).map(id => ({ id }));
  gr.forEach((g, i) => specs.splice(Math.min(specs.length, Math.round((i + 1) * specs.length / (gr.length + 1)) + i), 0, g));
  if (!specs.length) { toast("مفيش مراجعة دلوقتي"); return o.chainNext ? o.chainNext() : null; }
  session({ title: "مراجعة مختلطة", mode: "mixed", m: "mx", specs, back: o.back || home, chainNext: o.chainNext, onDone: () => home() });
}

/* ================= v3: the day plan + one "Start" button ================= */
function dailyPlan() {
  const td = P.days[today()] || {}, due = dueIds().length, phDue = phDueIds().length, nl = phNewLeft();
  const grOpen = gramRows().some(r => r.open || r.g), grLeft = grOpen ? Math.max(0, 8 - (td.gr || 0)) : 0;
  const hardN = hardAll().filter(id => !isPh(id)).length, hdLeft = Math.max(0, Math.min(6, hardN) - (td.hd || 0));
  const heavy = due > 80, nx = nextOpen(), k = nx ? firstUndone(nx) : null;
  const items = [
    { k: "ph", t: "عبارات النهارده", s: `${nl ? `${nl} جديدة + ` : ""}${phDue} مراجعة — بعدّاد${phCap() < PH_NEW ? " (الجديد اتقلّل لحد ما المراجعة تخف)" : ""}`, got: td.ph || 0, need: (td.ph || 0) + Math.min(40, phDue) + nl * 2, doneIf: !phDue && !nl, go: () => phraseSession(), unit: "سؤال" },
    { k: "mx", t: "مراجعة مختلطة", s: !due && !grLeft && !hdLeft ? "مفيش حاجة مستحقة دلوقتي" : "كلمات مستحقة + أكتر حاجات جرامر بتغلط فيها + الصعب", got: td.mx || 0, need: (td.mx || 0) + Math.min(30, due) + grLeft + hdLeft, doneIf: !due && !grLeft && !hdLeft, go: () => mixedSession(), unit: "سؤال" },
    heavy ? { k: "nw", t: "مفيش جديد النهارده", s: "المراجعة كتير — خليه يوم تثبيت", got: 1, need: 1, rest: 1 }
      : { k: "nw", t: nx ? `الوحدة: ${C.nodes[nx].title}` : "الوحدة الجاية", s: nx ? `الخطوة الجاية: ${stepName(nx, k)}` : "خلّصت المتاح", got: td.nw || 0, need: 15, go: () => nx ? goStep(nx, k) : courseView(), unit: "سؤال", skip: !nx },
    { k: "ls", t: "اسمع حلقة 🎧", s: "٥–١٠ دقايق على مستواك", got: td.ls || 0, need: 1, go: listenView, unit: "حلقة", skip: !LISTEN.length }
  ].filter(x => !x.skip);
  items.forEach(x => { x.done = x.got >= x.need || !!x.doneIf; });
  const nDone = items.filter(x => x.done).length, extra = (td.a || 0) - items.reduce((a, x) => a + (x.unit === "حلقة" || x.rest ? 0 : x.need), 0);
  return { items, nDone, all: nDone === items.length, extra, total: td.a || 0 };
}
function planNoteHTML(forEval) {
  const d = dailyPlan();
  const li = (x, i) => `<li class="${x.done ? "pdone" : ""}"${x.go && !forEval ? ` data-pl="${x.k}"` : ""}><span class="pk">${x.done ? "✓" : i + 1}</span><span><b>${esc(x.t)}</b><br><span class="small">${esc(x.s || "")}</span></span><span class="small">${x.rest ? "" : x.unit === "حلقة" ? (x.done ? "✓" : "لسه") : `${Math.min(x.got, x.need)}/${x.need}`}</span></li>`;
  let foot = "";
  if (d.all && d.extra > 20) foot = `<p class="pbravo">برافو 👏 خلّصت الخطة كلها وزوّدت عليها ${d.extra} سؤال.</p>`;
  else if (d.all) foot = `<p class="pbravo">برافو 👏 خلّصت خطة النهارده كلها. أي حاجة زيادة دلوقتي بونص.</p>`;
  else if (forEval) foot = `<p class="small" style="margin:6px 0 0">خلّصت ${d.nDone} من ${d.items.length}. لسه: ${d.items.filter(x => !x.done).map(x => "«" + x.t + "»").join(" و")}.</p>`;
  return `<section class="pnote"><div class="row" style="justify-content:space-between"><b>📌 خطة النهارده</b><span class="small">${d.nDone}/${d.items.length}</span></div><ol class="pl">${d.items.map(li).join("")}</ol>${foot}</section>`;
}
function bindPlanNote() { const d = dailyPlan(); app.querySelectorAll("[data-pl]").forEach(b => b.onclick = () => { CHAIN = null; const x = d.items.find(y => y.k === b.dataset.pl); if (x && x.go) x.go(); }); }
let CHAIN = null;
function startDay() { CHAIN = { did: new Set(), cur: null }; chainNext(); }
function chainNext() {
  if (!CHAIN) return home();
  const d = dailyPlan(), x = d.items.find(i => !i.done && !i.rest && !CHAIN.did.has(i.k));
  if (!x) { CHAIN = null; toast("خلّصت خطة النهارده 👏"); return home(); }
  CHAIN.did.add(x.k);
  if (CHAIN.cur) toast(`✓ ${CHAIN.cur} — دلوقتي: ${x.t}`);
  CHAIN.cur = x.t;
  if (x.k === "ph") return phraseSession({ chainNext });
  if (x.k === "mx") return mixedSession({ chainNext });
  if (x.k === "nw") { const nx = nextOpen(); if (!nx) return chainNext(); CHAIN.node = nx; CHAIN.armed = 1; return goStep(nx, firstUndone(nx)); }
  CHAIN = null; return x.go();
}

/* ================= v3: the 4 places ================= */
const TABS = [["home", "النهارده"], ["phr", "عبارات"], ["course", "المنهج"], ["me", "أنا"]];
const TABOF = { home: "home", listen: "home", phr: "phr", course: "course", me: "me", prog: "me", hist: "me", flags: "me", words: "me", read: "me", ms: "me", exams: "me", gram: "me", settings: "me", write: "me", place: "course" };
let TAB = "home";
function nav(cur, extra) {
  if (cur) { LOC = { page: cur }; if (TABOF[cur]) TAB = TABOF[cur]; }
  if (LOC.node && C.nodes[LOC.node]) TAB = C.nodes[LOC.node].kind === "phr" ? "phr" : "course";
  const tabN = (TABS.find(t => t[0] === TAB) || TABS[0])[1];
  let bc = "";
  const root = cur && TABS.some(t => t[0] === cur) && !extra;
  if (!root) {
    bc = `<button data-nav="${TAB}">‹ ${tabN}</button>`;
    if (LOC.page && !TABS.some(t => t[0] === LOC.page) && PAGES[LOC.page]) bc += `<span class="sep">‹</span>` + (extra ? `<button data-nav="${LOC.page}">${PAGES[LOC.page]}</button>` : `<span class="here">${PAGES[LOC.page]}</span>`);
    if (LOC.node && C.nodes[LOC.node]) {
      const n = C.nodes[LOC.node], sub = LOC.step || extra;
      if (n.kind === "gram" && GPARENT && C.nodes[GPARENT]) bc += `<span class="sep">‹</span><button data-node="${GPARENT}"><span class="it">${esc(C.nodes[GPARENT].title)}</span></button>`;
      bc += `<span class="sep">‹</span>` + (sub ? `<button data-node="${LOC.node}"><span class="it">${esc(n.title)}</span></button>` : `<span class="here it">${esc(n.title)}</span>`);
      if (LOC.step) bc += `<span class="sep">‹</span>` + (extra ? `<button data-step="${LOC.node}|${LOC.step}">${esc(stepName(LOC.node, LOC.step))}</button>` : `<span class="here">${esc(stepName(LOC.node, LOC.step))}</span>`);
    }
    if (extra) bc += `<span class="sep">‹</span><span class="here">${esc(extra)}</span>`;
  }
  return `<nav class="tabs">${TABS.map(([k, t]) => `<button data-nav="${k}" aria-current="${TAB === k}">${t}</button>`).join("")}<button class="tsr" data-nav="search" aria-label="دوّر">⌕</button><span class="chip sync" data-sync></span></nav>${bc ? `<div class="bc">${bc}</div>` : ""}`;
}
let GPARENT = null;
function home() {
  view = "home"; scrollTo(0, 0);
  const d = dailyPlan(), L = learnedIds().length;
  let h = nav("home");
  if (!P.placed && !Object.keys(P.n).length) h += `<section class="card" style="border-color:var(--acc)"><h2>عارف حاجات قبل كده؟</h2><p class="mute">اختبار تحديد مستوى (١٠ دقايق). اللي تجاوبه صح بيتعلّم «عدّيته».</p><div class="row"><button class="btn" id="place">ابدأ تحديد المستوى</button><button class="btn plain" id="noplace">هبدأ من الأول</button></div></section>`;
  h += warnHTML(dayWarnings().filter(w => w.lv >= 2));
  h += planNoteHTML();
  h += `<div class="startrow">${d.all ? `<button class="btn big plain" id="go">زيادة: رشّ سريع على العبارات</button>` : `<button class="btn big" id="go">${d.nDone ? "كمّل" : "ابدأ"} ▸</button>`}</div>`;
  h += `<p class="small" style="text-align:center">«${d.all ? "زيادة" : d.nDone ? "كمّل" : "ابدأ"}» بيمشّيك في الخطة بالترتيب لوحده. ولو عايز بند معيّن، دوس عليه.</p>`;
  h += `<section class="card extras"><h3>زيادة</h3><div class="row"><button class="btn sm plain" id="xR"${L ? "" : " disabled"}>رشّ سريع</button><button class="btn sm plain" id="x3"${L ? "" : " disabled"}>٣ دقايق: أخطر ١٠</button><button class="btn sm plain" id="xB"${L >= 20 ? "" : " disabled"}>اختبار الزعيم 👑${bossDue() ? " ●" : ""}</button><button class="btn sm plain" id="xS"${L ? "" : " disabled"}>ورقة تمرين</button><button class="btn sm plain" id="xE"${L ? "" : " disabled"}>تدريب مالوش آخر</button></div></section>`;
  app.innerHTML = h; bindPlanNote(); paintSync();
  const on = (id, f) => { const e = $(id); if (e) e.onclick = f; };
  on("#go", () => d.all ? rapidFire(null, home) : startDay());
  on("#xR", () => rapidFire(null, home)); on("#x3", quick3); on("#xB", bossTest); on("#xE", endless);
  on("#xS", () => worksheet({ title: "ورقة تمرين عامة", ids: learnedIds(), gens: unlockedGens(), n: 30, back: home }));
  on("#place", () => placement()); on("#noplace", () => { emit("set", { k: "placed", v: 1 }); home(); });
}
function phrasesView() {
  view = "phr"; scrollTo(0, 0);
  const all = uniqBy(phNodes().flatMap(n => C.nodes[n].items), x => x).filter(id => !TRIV.has(id));
  const intro = all.filter(known), auto = intro.filter(isAuto), due = phDueIds().length, nl = phNewLeft();
  let h = nav("phr") + `<section class="card"><h1>عبارات</h1><p class="mute">الكلام الجاهز اللي الإيطاليين بيقولوه من غير تفكير. كل يوم ${PH_NEW} جديدة، والمراجعة بعدّاد قاسي: الصح البطيء بيتحسب «لسه مش أوتوماتيكي». العبارة بتبقى أوتوماتيكي لما تجاوبها صح وبسرعة ٤ أيام مختلفة.</p>
  <div class="grid3" style="margin:10px 0"><div class="stat acc"><b>${fmt(auto.length)}</b><span>أوتوماتيكي ⚡</span></div><div class="stat"><b>${fmt(intro.length)}/${fmt(all.length)}</b><span>اتعلّمتهم</span></div><div class="stat ${due ? "red" : ""}"><b>${due}</b><span>مستحقة دلوقتي</span></div></div>
  <div class="row"><button class="btn" id="pS">عبارات النهارده${due || nl ? ` (${due} + ${nl} جديدة)` : ""}</button><button class="btn ghost" id="pR">رشّ سريع (٢٠)</button></div></section>`;
  h += `<section class="card" style="padding:6px 14px"><table class="tbl"><tbody>${phNodes().map(id => { const n = C.nodes[id], its = n.items.filter(i => !TRIV.has(i)), k = its.filter(known).length, a = its.filter(isAuto).length; return `<tr class="click" data-ph="${id}"><td><span class="it">${esc(n.title)}</span><br><span class="small">${esc(n.ar)}</span></td><td class="small">${k}/${its.length}</td><td class="m"><div class="meter"><i style="width:${its.length ? Math.round(a / its.length * 100) : 0}%"></i></div><span class="small">⚡ ${a}</span></td></tr>`; }).join("")}</tbody></table></section>`;
  app.innerHTML = h; paintSync();
  $("#pS").onclick = () => phraseSession({ back: phrasesView }); $("#pR").onclick = () => rapidFire();
  app.querySelectorAll("[data-ph]").forEach(r => r.onclick = () => phrListView(r.dataset.ph));
}
function phrListView(id) {
  const n = C.nodes[id]; view = "phrl"; scrollTo(0, 0); LOC = { page: "phr" };
  const its = n.items.filter(i => !TRIV.has(i)), kn = its.filter(known);
  const st = i => isAuto(i) ? `<span class="y">⚡ أوتوماتيكي</span>` : known(i) ? `<span class="small">${(P.pa[i] || []).length}/4 أيام سريعة</span>` : `<span class="small">جديدة</span>`;
  let h = nav("", n.title) + `<section class="card"><h1 class="it">${esc(n.title)}</h1><p class="mute">${esc(n.ar)} — الجديد بيدخلك ${PH_NEW} في اليوم من «عبارات النهارده». هنا تقدر تتفرّج وترجع للي اتعلمته.</p>${kn.length >= 4 ? `<button class="btn sm" id="r1">رشّ سريع على الموقف ده</button>` : ""}</section>
  <section class="card" style="padding:6px 10px"><div class="scroll"><table class="tbl"><thead><tr><th>الموقف</th><th>بالإيطالي</th><th>المعنى</th><th></th></tr></thead><tbody>${its.map(i => { const it = C.items[i]; return `<tr><td class="small">${esc(it.sit || "")}</td><td><span class="it">${known(i) ? esc(it.it) : `<span class="cv" title="دوس عشان تشوفها">${esc(it.it)}</span>`}</span></td><td>${esc(it.ar)}</td><td>${st(i)}</td></tr>`; }).join("")}</tbody></table></div></section>`;
  app.innerHTML = h; paintSync();
  app.querySelectorAll(".cv").forEach(c => c.onclick = () => c.classList.toggle("show"));
  const r = $("#r1"); if (r) r.onclick = () => rapidFire(kn, () => phrListView(id));
}
function courseView() {
  view = "course"; scrollTo(0, 0);
  let h = nav("course") + `<section class="card"><h1>المنهج</h1><p class="mute">كل وحدة جواها خطواتها بالترتيب — والجرامر بتاعها خطوة منهم. في آخر كل مستوى امتحان.</p></section>`;
  C.roadmap.forEach(lv => {
    const lx = (P.lx[lv.lvl] || []).slice(-1)[0];
    h += `<section class="card" style="padding-top:6px"><div class="sec"><h2>${lv.lvl}</h2><span class="small">${esc(lv.ar)}</span></div>` + mapTable(lv.nodes.map((n, i) => [n, i + 1])) + (lv.nodes.some(n => C.nodes[typeof n === "string" ? n : n.id]) && examSpecs(lv.lvl).length >= 15 ? `<div class="exrow"><b>🎓 امتحان مستوى ${lv.lvl}</b><span class="small">${lx ? `آخر نتيجة ${lx.sc}٪` : "يحدد مستواك الحقيقي"}</span><button class="btn sm" data-ex="${lv.lvl}">امتحن</button></div>` : "") + `</section>`;
  });
  h += `<div class="row"><button class="btn sm plain" id="place2">اختبار تحديد مستوى / تخطّي</button></div>`;
  app.innerHTML = h; paintSync();
  app.querySelectorAll("[data-ex]").forEach(b => b.onclick = () => levelExam(b.dataset.ex));
  app.querySelectorAll("tr[data-id]").forEach(r => r.onclick = () => openNode(r.dataset.id));
  $("#place2").onclick = () => placement();
}
function meView() {
  view = "me"; scrollTo(0, 0);
  const L = learnedIds().length, mast = learnedIds().filter(i => lvl(i) >= 4).length;
  const d7 = [0, 1, 2, 3, 4, 5, 6].map(k => P.days[dayOff(k)] || { a: 0, c: 0 }), a7 = d7.reduce((s, d) => s + d.a, 0), c7 = d7.reduce((s, d) => s + d.c, 0);
  let h = nav("me") + `<section class="card"><h1>أنا</h1><div class="grid3" style="margin-top:10px"><div class="stat acc"><b>${fmt(L)}</b><span>اتعلّمت</span></div><div class="stat"><b>${fmt(mast)}</b><span>متقن</span></div><div class="stat"><b>${a7 ? Math.round(c7 / a7 * 100) + "٪" : "—"}</b><span>دقتك آخر ٧ أيام</span></div><div class="stat"><b>${streakNow()}</b><span>أيام ورا بعض</span></div></div></section>`;
  h += weakCard();
  const L2 = (k, t, s, b) => `<button class="mlink" data-nav="${k}"><span><b>${t}</b><br><span class="small">${s}</span></span>${b ? `<b class="badge">${b}</b>` : ""}</button>`;
  h += `<section class="card"><div class="mlinks">${L2("flags", "نقاط ضعفي والصعب", "اللي علّمته + اللي غلطت فيه ٣ مرات + اللي كتبته", hardAll().length || "")}${L2("hist", "تقييماتي", "كل يوم وكل جلسة")}${L2("prog", "تقدّمي", "الأرقام كلها")}${L2("words", "كلماتي", "كل اللي اتعلمته من الأضعف للأقوى")}${L2("read", "قراية على مقاسك", "قطع فيها ٩٠٪ كلام انت عارفه")}${L2("ms", "مهمات لِكّو", "كلام حقيقي مع ناس حقيقيين")}${L2("settings", "المزامنة والنسخ الاحتياطي", "لينكك الشخصي")}</div></section>`;
  h += `<p class="small">جهاز: ${esc(DEV)} · ${fmt(EV.length)} إجابة وحدث محفوظين</p>`;
  app.innerHTML = h; paintSync();
}
Object.assign(PAGES, { listen: "اسمع النهارده", read: "قراية", ms: "مهمات لِكّو", exams: "امتحانات المستوى", flags: "نقاط ضعفي", phr: "عبارات", course: "المنهج", me: "أنا", home: "النهارده" });

PAGES.settings = "المزامنة";
function selftest() {
  const bad = [], seen = {};
  const host = document.createElement("div"); host.style.cssText = "position:fixed;left:-9999px;top:0;width:600px"; document.body.appendChild(host);
  for (const it of Object.values(C.items)) for (const t of ALLT.concat(["phs", "phr", "pht", "phf"])) {
    if (!canType(it, t, true)) continue;
    host.innerHTML = '<section class="card" id="qc"></section>'; const box = host.querySelector("#qc");
    try { renderItemQ(box, it, t, null, () => { }); const ok = box.querySelector(".opt,#ti,.tile,#ml"); const mc = box.querySelectorAll(".opts .opt"); if (!ok) bad.push([it.id, t, "no controls"]); else if (mc.length && mc.length < 2 && t !== "match") bad.push([it.id, t, "1 option"]); }
    catch (e) { bad.push([it.id, t, String(e)]); }
  }
  for (const [k, g] of Object.entries(C.gens)) for (let i = 0; i < 60; i++) { try { const m = g.make(); if (!m || !(m.mc ? m.mc.some(x => x.ok) && m.mc.length >= 2 : m.typed && m.typed.length && m.typed[0])) { bad.push(["gen", k, "bad shape"]); break; } } catch (e) { bad.push(["gen", k, String(e)]); break; } }
  for (const n of Object.values(C.nodes)) [...(n.story ? n.story.qs : []), ...(n.culture && n.culture.qs ? n.culture.qs : [])].forEach((q, i) => { if (!q.o || q.o.length < 2 || !(q.a >= 0 && q.a < q.o.length)) bad.push([n.id, "storyq", i]); });
  host.remove(); return bad;
}
function bench(n) {
  const ids = Object.keys(C.items).filter(i => !C.items[i].custom), keep = EV, t0m = nowM() - 90 * DAY; const ev = [];
  for (let k = 0; k < n; k++) { const ok = Math.random() < .82, i = ids[Math.floor(Math.random() * ids.length)]; ev.push(["bench." + k.toString(36), t0m + Math.floor(k * 90 * DAY / n), "a", { ok, h: false, k: 1, rt: ["rec_ar", 5000, 30], g: { i, ok, s: false, h: false }, tr: { s: C.items[i].node, ok } }]); }
  EV = ev; const t = performance.now(); replay(); const ms = performance.now() - t; const bytes = JSON.stringify(ev).length;
  EV = keep; replay(); return { events: n, replayMs: Math.round(ms), MB: +(bytes / 1e6).toFixed(2) };
}
window.__andiamo = { emit: (t, p) => emit(t, p), P: () => P, ev: s => eval(s), wa: (x, y) => { const h = wordAt(x, y); return h && { w: h.words[h.i], n: h.words.length }; }, selftest, bench, ct: (v, a, s) => checkTyped(v, a, s), pick: (id, L) => pickType(id, L), n: () => EV.length, learned: () => learnedIds().length, up: () => UPQ.size, sync: k => sync(k), status: () => STATUS.state + "|" + STATUS.msg, stats: () => P.stats.a };
(async () => {
  app.innerHTML = `<p class="mute">بيحمّل تقدّمك…</p>`;
  await loadLocal();
  if (!EV.length && syncReady()) { app.innerHTML = `<p class="mute">بيدوّر على تقدّمك على السحابة…</p>`; await Promise.race([sync("heal"), new Promise(r => setTimeout(r, 9000))]); }
  home(); sync();
})();

}
