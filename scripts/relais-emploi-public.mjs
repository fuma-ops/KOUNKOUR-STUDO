#!/usr/bin/env node
// Relais radar KounKour — à lancer sur un ordinateur AU MAROC (emploi-public.ma bloque les serveurs cloud).
// Lit les listes et fiches d'emploi-public.ma (robots.txt respecté, une requête à la fois) puis les envoie
// au radar, qui les traite comme un scan normal (file de validation, doublons, fiches détail).
// Usage : RADAR_KEY=<clé robot> node scripts/relais-emploi-public.mjs      (Node 18 ou plus, aucune dépendance)
const KEY = process.env.RADAR_KEY;
if (!/^[0-9a-f]{64}$/.test(KEY || '')) { console.error('RADAR_KEY manquante ou invalide.'); process.exit(1); }
const API = process.env.RADAR_API || 'https://kounkour-studo.vercel.app/api/radar/scrape-live';
const ORIGIN = 'https://www.emploi-public.ma';
const STATS = ['service_etat', 'collec', 'etab_publics'];
const MAX_PAGES = Number(process.env.RELAIS_PAGES || 4);
const HEADERS = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36', 'Accept-Language': 'fr-FR,fr;q=0.9' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const listUrl = (stat, page) => `${ORIGIN}/fr/concours-liste?key_word=&stat=${encodeURIComponent(stat)}&corps=0&region=0&datePicker=&date_from=&date_to=&procedure=0${page > 1 ? `&page=${page}` : ''}`;
const slim = (h) => h.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<svg[\s\S]*?<\/svg>/gi, '').replace(/\s{2,}/g, ' ');
async function get(url) {
  for (let i = 0; i < 2; i++) {
    try { const r = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(20000) }); return { status: r.status, html: r.ok ? await r.text() : '' }; }
    catch { await sleep(1500); }
  }
  return { status: 0, html: '' };
}
const robots = await get(`${ORIGIN}/robots.txt`);
if (robots.status === 0) { console.error('emploi-public.ma injoignable depuis ce poste.'); process.exit(2); }
if (/User-agent:\s*\*[\s\S]*?Disallow:\s*\/\s*$/im.test(robots.html)) { console.error('robots.txt interdit l’exploration : arrêt.'); process.exit(3); }
let total = 0;
for (const stat of STATS) {
  const pages = [{ url: `${ORIGIN}/robots.txt`, html: robots.html }];
  const ids = new Set();
  for (let n = 1; n <= MAX_PAGES; n++) {
    const url = listUrl(stat, n);
    const r = await get(url); await sleep(600);
    if (!r.html) break;
    pages.push({ url, html: slim(r.html) });
    const found = [...r.html.matchAll(/\/fr\/concours\/details\/([0-9a-zA-Z-]{8,})/g)].map((m) => m[1]);
    if (!found.length) break;
    found.forEach((id) => ids.add(id));
  }
  for (const id of ids) {
    const url = `${ORIGIN}/fr/concours/details/${id}`;
    const r = await get(url); await sleep(500);
    if (r.html) pages.push({ url, html: slim(r.html) });
  }
  const res = await fetch(`${API}?source=emploi-public&stat=${stat}&key=${KEY}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ pages }) });
  const j = await res.json().catch(() => ({}));
  total += j.inserted || 0;
  console.log(`${stat} : ${pages.length - 1} page(s) envoyée(s), ${j.count ?? '?'} annonce(s) ouverte(s) nouvelles, ${j.inserted ?? 0} ajoutée(s) à la file.`);
}
console.log(`Terminé : ${total} nouveau(x) concours dans la file de validation.`);
