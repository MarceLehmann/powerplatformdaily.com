// Wochenvideo als LinkedIn-Beitrag ueber Buffer (seit 20.12.2026, Marcel: «jeden Sonntag, direkt live»).
// Governance -> LinkedIn-Seite powerplatformgovernance (EN), Daily -> Marcels Profil marcelehmann (DE); Kanal und Sprache in publish.json «linkedin».
// Fester Termin = Slot aus publish.json (Sonntag 12:00 Europe/Zurich), kein Queue. Text und erster Kommentar aus <site>_<jahr>-KW<kw>_<lang>_linkedin.md.
// Video: oeffentliche URL ueber die Ablage MarceLehmann/linkedin-assets (GitHub Pages), wie bisher fuer Buffer-YouTube.
//   node linkedin.mjs --dir out/2026-W51            Trockenlauf: Text, Termin, Kanal (kein Upload, kein Post)
//   node linkedin.mjs --dir out/2026-W51 --apply    Video ablegen und Beitrag fest einplanen
// Secrets (nie ausgeben): BUFFER_API_KEY_LINKEDIN (Buffer-Konto mit dem Kanal), GH_TOKEN (Schreibrecht linkedin-assets).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = (n, d = null) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const apply = args.includes('--apply');
const dir = path.resolve(opt('--dir', 'out'));
const cfg = JSON.parse(fs.readFileSync(path.join(here, 'publish.json'), 'utf8'));
const li = cfg.linkedin;
if (!li || !li.channelId || !li.lang) throw new Error('publish.json: Abschnitt linkedin mit channelId und lang fehlt');
const key = process.env.BUFFER_API_KEY_LINKEDIN;

const manifestFile = path.join(dir, 'manifest.json');
if (!fs.existsSync(manifestFile)) { console.log('Kein manifest.json (diese Woche kein Video), nichts zu posten.'); process.exit(0); }
const manifest = JSON.parse(fs.readFileSync(manifestFile, 'utf8'));
const siteId = manifest.site;
const kw = manifest.window.week;
const year = manifest.window.year;
const slot = cfg.slots[siteId];
if (!slot) throw new Error(`Kein Slot fuer ${siteId} in publish.json`);

// ---------- Zeit (Europe/Zurich), gleiche Logik wie youtube.mjs ----------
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
  const minUtc = Date.now() + 30 * 60000;
  while (s < minUtc) { base.setUTCDate(base.getUTCDate() + 1); s = zurichUtc(base.toISOString().slice(0, 10), slot.time); }
  return new Date(s).toISOString().replace(/\.\d{3}Z$/, 'Z');
}

// ---------- Text ----------
const base = `${siteId}_${year}-KW${kw}_${li.lang}`;
const md = fs.readFileSync(path.join(dir, `${base}_linkedin.md`), 'utf8').replace(/\r\n/g, '\n');
const textStart = md.indexOf(':\n', md.indexOf('Posttext')) + 2;
const commentMark = md.indexOf('\nErster Kommentar:\n');
if (md.indexOf('Posttext') < 0 || commentMark < 0) throw new Error('LinkedIn-Datei hat nicht den erwarteten Aufbau: ' + base);
const text = md.slice(textStart, commentMark).trim();
const firstComment = md.slice(commentMark + '\nErster Kommentar:\n'.length).trim();
const video = path.join(dir, `${base}_9x16.mp4`);
if (!text || text.length > 3000) throw new Error(`Posttext leer oder zu lang (${text.length} Zeichen)`);
if (!fs.existsSync(video)) throw new Error('Video fehlt: ' + video);
const marker = text.split('\n')[0].trim(); // erste Zeile nennt die Woche, dient als Doppelschutz

// ---------- Buffer ----------
const gql = async (query, variables) => {
  const r = await fetch('https://api.buffer.com', { method: 'POST', headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json', 'User-Agent': 'weekly-video/2.0' }, body: JSON.stringify({ query, variables }) });
  const t = await r.text();
  let j; try { j = JSON.parse(t); } catch { throw new Error(`Buffer HTTP ${r.status}: ${t.slice(0, 200)}`); }
  if (j.errors) throw new Error('Buffer: ' + JSON.stringify(j.errors).slice(0, 600));
  return j.data;
};
const CREATE = 'mutation($i: CreatePostInput!){ createPost(input: $i){ __typename ... on PostActionSuccess { post { id status dueAt } } ... on MutationError { message } } }';
const POSTS = 'query($o: OrganizationId!, $c: [ChannelId!]){ posts(first: 50, input: {organizationId: $o, filter: {status: [draft, needs_approval, scheduled, sending, sent], channelIds: $c}}){ edges { node { id status dueAt text } } } }';

// ---------- Video-Ablage (wie publish.mjs) ----------
async function hostVideo(file) {
  const rel = `${cfg.hostPath}/${siteId}/${year}-W${String(kw).padStart(2, '0')}/${path.basename(file)}`;
  const url = `${cfg.hostPagesBase}/${rel.split('/').map(encodeURIComponent).join('/')}`;
  const head = await fetch(url, { method: 'HEAD' });
  if (head.ok && +(head.headers.get('content-length') || 0) > 100000) return url; // schon abgelegt
  const api = `repos/${cfg.hostRepo}/contents/${rel}`;
  const gh = (a, input) => spawnSync('gh', a, { encoding: 'utf8', env: process.env, input, maxBuffer: 64 * 1024 * 1024 });
  const cur = gh(['api', api, '-q', '.sha']);
  const body = { message: `Wochenvideo ${siteId} KW${kw}/${year}: ${path.basename(file)}`, content: fs.readFileSync(file).toString('base64'), branch: cfg.hostBranch };
  if (cur.status === 0 && cur.stdout.trim()) body.sha = cur.stdout.trim();
  let put;
  for (let i = 0; i < 3; i++) { // KW49: einmal «unexpected end of JSON input», darum Wiederholung
    put = gh(['api', '-X', 'PUT', api, '--input', '-'], JSON.stringify(body));
    if (put.status === 0) break;
    await new Promise(res => setTimeout(res, 10000));
  }
  if (put.status !== 0) throw new Error('GitHub-Ablage fehlgeschlagen: ' + (put.stderr || '').slice(0, 300));
  for (let i = 0; i < 40; i++) {
    const r = await fetch(url, { method: 'HEAD' });
    if (r.ok && +(r.headers.get('content-length') || 0) > 100000) return url;
    await new Promise(res => setTimeout(res, 15000));
  }
  throw new Error('Pages liefert die Datei nicht aus: ' + url);
}

// ---------- Lauf ----------
const when = slotFor();
console.log(`${siteId} KW${kw}/${year} LinkedIn ${li.lang}, Kanal ${li.channelId}, Termin ${when} (${apply ? 'APPLY' : 'Trockenlauf'})`);
console.log(`  ${marker} | ${text.length} Zeichen Text, ${firstComment.length} Zeichen erster Kommentar`);
if (!apply) process.exit(0);
if (!key) throw new Error('BUFFER_API_KEY_LINKEDIN fehlt');

const org = (await gql('{ account { organizations { id name } } }')).account.organizations[0];
const ch = (await gql('query($o: OrganizationId!){ channels(input:{organizationId:$o}){ id name service isDisconnected isLocked } }', { o: org.id })).channels.find(c => c.id === li.channelId);
if (!ch || ch.service !== 'linkedin' || ch.isDisconnected || ch.isLocked) throw new Error(`LinkedIn-Kanal ${li.channelId} nicht verfuegbar (${ch ? ch.name + (ch.isDisconnected ? ', getrennt' : '') : 'nicht im Konto'})`);
const existing = (await gql(POSTS, { o: org.id, c: [ch.id] })).posts.edges.map(e => e.node).find(p => (p.text || '').split('\n')[0].trim() === marker);
if (existing) { console.log(`  schon in Buffer (${existing.id}, ${existing.status}), uebersprungen`); process.exit(0); }

const url = await hostVideo(video);
console.log('  Video-URL:', url);
const input = {
  channelId: ch.id, schedulingType: 'automatic', mode: 'customScheduled', dueAt: when, text, aiAssisted: true,
  assets: [{ video: { url } }],
  metadata: { linkedin: { firstComment } },
};
const res = (await gql(CREATE, { i: input })).createPost;
if (res.__typename !== 'PostActionSuccess') throw new Error(`Buffer LinkedIn: ${JSON.stringify(res)}`);
console.log(`  Post ${res.post.id} ${res.post.status} ${res.post.dueAt} auf ${ch.name}`);
fs.writeFileSync(path.join(dir, 'linkedin-post.json'), JSON.stringify({ id: res.post.id, dueAt: res.post.dueAt, channel: ch.name, url }, null, 2));
