// Wochenvideo direkt auf YouTube hochladen (ersetzt Buffer, seit 20.12.2026).
// Deutsch und Englisch kommen beide auf PowerPlatformTip (Entscheid Marcel 20.12.2026). Buffer erlaubt nur einen
// YouTube-Beitrag pro Kanal und Tag, darum der direkte Weg. Upload als privat mit publishAt = Slot aus publish.json,
// YouTube schaltet selbst frei. Video derselben Woche, Sprache und Seite bereits auf dem Kanal = uebersprungen.
//   node youtube.mjs --dir out/2026-W51            Trockenlauf: Titel, Slot, Kanal (kein Upload)
//   node youtube.mjs --dir out/2026-W51 --apply    hochladen
// Secrets (nie ausgeben): YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN (Kanal PowerPlatformTip).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = (n, d = null) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const apply = args.includes('--apply');
const dir = path.resolve(opt('--dir', 'out'));
const cfg = JSON.parse(fs.readFileSync(path.join(here, 'publish.json'), 'utf8'));
const EXPECTED_CHANNEL = 'UC7-ulB-gg1S4_lHZKzuVv7A'; // PowerPlatformTip

const manifestFile = path.join(dir, 'manifest.json');
if (!fs.existsSync(manifestFile)) { console.log('Kein manifest.json (diese Woche kein Video), nichts hochzuladen.'); process.exit(0); }
const manifest = JSON.parse(fs.readFileSync(manifestFile, 'utf8'));
const siteId = manifest.site;
const kw = manifest.window.week;
const year = manifest.window.year;
const slot = cfg.slots[siteId];
if (!slot) throw new Error(`Kein Slot fuer ${siteId} in publish.json`);

// ---------- Zeit (Europe/Zurich), gleiche Logik wie publish.mjs ----------
const TZ = cfg.timezone;
const offsetMin = ms => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: TZ, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(new Date(ms)).map(x => [x.type, x.value]));
  return (Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second) - ms) / 60000;
};
function zurichUtc(ymd, hhmm) {
  const [y, m, d] = ymd.split('-').map(Number); const [h, mi] = hhmm.split(':').map(Number);
  const wall = Date.UTC(y, m - 1, d, h, mi);
  let utc = wall - offsetMin(wall) * 60000;
  utc = wall - offsetMin(utc) * 60000;
  return utc;
}
function slotFor() {
  const sunday = new Date(manifest.window.to + 'T00:00:00Z');
  const base = new Date(sunday.getTime() + ((slot.weekday + 7) % 7) * 86400000);
  let s = zurichUtc(base.toISOString().slice(0, 10), slot.time);
  const minUtc = Date.now() + 60 * 60000; // YouTube braucht Zeit fuer die Verarbeitung
  while (s < minUtc) { base.setUTCDate(base.getUTCDate() + 1); s = zurichUtc(base.toISOString().slice(0, 10), slot.time); }
  return new Date(s).toISOString().replace(/\.\d{3}Z$/, 'Z');
}

function readMeta(lang) {
  const base = `${siteId}_${year}-KW${kw}_${lang}`;
  const md = fs.readFileSync(path.join(dir, `${base}_short_youtube.md`), 'utf8');
  const title = md.match(/Titel \(\d+ Zeichen\):\n(.+)\n/)[1].trim();
  const description = md.split('Beschreibung:\n')[1].trim();
  if (title.length > 100) throw new Error('Titel zu lang: ' + title);
  return { title, description, file: path.join(dir, `${base}_9x16.mp4`) };
}

// ---------- YouTube ----------
async function accessToken() {
  const { YT_CLIENT_ID: id, YT_CLIENT_SECRET: secret, YT_REFRESH_TOKEN: refresh } = process.env;
  if (!id || !secret || !refresh) throw new Error('YT_CLIENT_ID, YT_CLIENT_SECRET oder YT_REFRESH_TOKEN fehlt');
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: id, client_secret: secret, refresh_token: refresh, grant_type: 'refresh_token' }) });
  const j = await r.json();
  if (!r.ok || !j.access_token) throw new Error(`Google-Token HTTP ${r.status}: ${j.error || ''} ${j.error_description || ''}`);
  return j.access_token;
}
async function yt(tok, url, init = {}) {
  const r = await fetch(url, { ...init, headers: { Authorization: 'Bearer ' + tok, ...(init.headers || {}) } });
  if (!r.ok) throw new Error(`YouTube HTTP ${r.status} ${url.split('?')[0]}: ${(await r.text()).slice(0, 300)}`);
  return r;
}
const norm = t => String(t || '').split(/\s+/).filter(Boolean).join(' ').toLowerCase();

const when = slotFor();
console.log(`${siteId} KW${kw}/${year}, publishAt ${when} (${apply ? 'APPLY' : 'Trockenlauf'})`);
// Sprachen fuer den Tip-Kanal: publish.json youtubeLangs (Marcel 20.12.2026: nur Englisch auf Tip)
const metas = (cfg.youtubeLangs || ['de', 'en']).map(lang => ({ lang, ...readMeta(lang) }));
for (const m of metas) {
  console.log(`[${m.lang}] ${m.title} | ${fs.existsSync(m.file) ? 'Video da' : 'VIDEO FEHLT'}`);
  if (!fs.existsSync(m.file)) throw new Error('Video fehlt: ' + m.file);
}
if (!apply) process.exit(0);

const tok = await accessToken();
const ch = (await (await yt(tok, 'https://www.googleapis.com/youtube/v3/channels?part=snippet,contentDetails&mine=true')).json()).items?.[0];
if (!ch || ch.id !== EXPECTED_CHANNEL) throw new Error(`Falscher Kanal: ${ch ? ch.id + ' ' + ch.snippet.title : 'keiner'}, erwartet PowerPlatformTip`);
// Doppelschutz nach Woche, Sprache und Seite, nicht nach ganzem Titel: ein neuer Lauf kann andere Meldungen waehlen
// (Top 3 statt Top 4). Quellen: Uploads-Playlist plus Suche forMine (findet auch eben hochgeladene, private Videos).
const uploads = ch.contentDetails.relatedPlaylists.uploads;
const titles = [];
for (const i of ((await (await yt(tok, `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=50&playlistId=${uploads}`)).json()).items || [])) titles.push(i.snippet.title);
for (const q of [`KW ${kw}/${year}`, `Week ${kw}, ${year}`]) {
  const r = await (await yt(tok, `https://www.googleapis.com/youtube/v3/search?part=snippet&forMine=true&type=video&maxResults=25&q=${encodeURIComponent(q)}`)).json();
  for (const i of r.items || []) titles.push(i.snippet.title);
}
const suffix = t => t.split('|').pop().trim().toLowerCase();
const weekMark = lang => lang === 'de' ? `kw ${kw}/${year}` : `week ${kw}, ${year}`;
const already = m => titles.some(t => norm(t).includes(weekMark(m.lang)) && suffix(t) === suffix(m.title));

const results = [];
for (const m of metas) {
  if (already(m)) { console.log(`  [${m.lang}] schon auf dem Kanal, uebersprungen`); results.push({ lang: m.lang, skipped: true }); continue; }
  const bytes = fs.readFileSync(m.file);
  const meta = {
    snippet: { title: m.title, description: m.description, categoryId: '28', defaultLanguage: m.lang, defaultAudioLanguage: m.lang },
    status: { privacyStatus: 'private', publishAt: when, selfDeclaredMadeForKids: false, containsSyntheticMedia: true, embeddable: true, license: 'youtube', publicStatsViewable: true },
  };
  const init = await yt(tok, 'https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status&notifySubscribers=true', {
    method: 'POST', body: JSON.stringify(meta),
    headers: { 'Content-Type': 'application/json; charset=UTF-8', 'X-Upload-Content-Type': 'video/mp4', 'X-Upload-Content-Length': String(bytes.length) },
  });
  const loc = init.headers.get('location');
  if (!loc) throw new Error('YouTube lieferte keine Upload-Adresse');
  const done = await (await yt(tok, loc, { method: 'PUT', body: bytes, headers: { 'Content-Type': 'video/mp4' } })).json();
  console.log(`  [${m.lang}] hochgeladen https://youtu.be/${done.id} (privat, oeffentlich ab ${when})`);
  const pl = (cfg.playlists || {})[m.lang];
  if (pl && done.id) {
    // Getrennte Playlists DE und EN (Rat 20.12.2026). Fehler hier stoppt den Lauf nicht, das Video ist schon oben.
    try {
      await yt(tok, 'https://www.googleapis.com/youtube/v3/playlistItems?part=snippet', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ snippet: { playlistId: pl, position: 0, resourceId: { kind: 'youtube#video', videoId: done.id } } }) });
      console.log(`  [${m.lang}] in Playlist ${pl}`);
    } catch (e) { console.log(`  [${m.lang}] Playlist ${pl} fehlgeschlagen: ${e.message}`); }
  }
  results.push({ lang: m.lang, id: done.id, publishAt: when, title: m.title });
}
fs.writeFileSync(path.join(dir, 'youtube-uploads.json'), JSON.stringify(results, null, 2));
