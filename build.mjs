// ==========================================================
// Baut die passwortgeschützte Seite für GitHub Pages.
//
//   node build.mjs
//
// Liest site/ (index.html, styles.css, config.js, app.js), packt alles in
// eine Datei, verschlüsselt sie mit dem Passwort (AES-256-GCM, Schlüssel
// per PBKDF2) und schreibt docs/index.html. Nur docs/ wird veröffentlicht.
//
// Passwort: aus der Datei .env (SITE_PASSWORD=…), aus einer Umgebungsvariable
// oder es wird beim Bauen gefragt.
// Groß-/Kleinschreibung und Leerzeichen am Rand sind egal.
// ==========================================================
import { readFile, writeFile, mkdir, cp } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { webcrypto as crypto } from 'node:crypto';
import { createInterface } from 'node:readline/promises';

const major = Number(process.versions.node.split('.')[0]);
if (major < 18) {
  console.error(`Node ${process.versions.node} ist zu alt. Bitte Node 18 oder neuer installieren: https://nodejs.org`);
  process.exit(1);
}

// .env einlesen (funktioniert mit jeder Node-Version, kein --env-file nötig)
let fromEnvFile = false;
if (existsSync('.env')) {
  for (const line of (await readFile('.env', 'utf8')).split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*?)\s*$/i);
    if (!m || line.trim().startsWith('#')) continue;
    const val = m[2].replace(/^(['"])(.*)\1$/, '$2');
    if (process.env[m[1]] === undefined) { process.env[m[1]] = val; if (m[1] === 'SITE_PASSWORD') fromEnvFile = true; }
  }
}

const ITERATIONS = 600000;
const HINT = process.env.SITE_HINT || 'Tipp: unser Familienname';

async function ask(q) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const a = await rl.question(q);
  rl.close();
  return a;
}
const b64 = (buf) => Buffer.from(buf).toString('base64');
const normalize = (pw) => pw.trim().toLowerCase();

async function main() {
  let html = await readFile('site/index.html', 'utf8');
  const parts = {
    '<link rel="stylesheet" href="styles.css">': `<style>\n${await readFile('site/styles.css', 'utf8')}\n</style>`,
    '<script src="config.js"></script>': `<script>\n${await readFile('site/config.js', 'utf8')}\n</script>`,
    '<script src="app.js"></script>': `<script>\n${await readFile('site/app.js', 'utf8')}\n</script>`,
  };
  for (const [tag, inline] of Object.entries(parts)) {
    if (!html.includes(tag)) throw new Error(`In site/index.html fehlt: ${tag}`);
    html = html.replace(tag, () => inline);
  }

  const source = process.env.SITE_PASSWORD === undefined ? 'Eingabe' : (fromEnvFile ? 'Datei .env' : 'Umgebungsvariable des Terminals (überschreibt .env!)');
  const raw = process.env.SITE_PASSWORD ?? (await ask('Passwort für die Einladung: '));
  const pw = normalize(raw);
  if (pw.length < 3) throw new Error('Passwort zu kurz.');

  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: ITERATIONS, hash: 'SHA-256' },
    base, { name: 'AES-GCM', length: 256 }, false, ['encrypt'],
  );
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(html));
  const payload = JSON.stringify({ v: 1, iter: ITERATIONS, salt: b64(salt), iv: b64(iv), data: b64(data) });

  const loader = (await readFile('loader.html', 'utf8'))
    .replace('__HINT__', () => HINT.replace(/[<>&]/g, ''))
    .replace('__PAYLOAD__', () => payload);
  await mkdir('docs', { recursive: true });
  await writeFile('docs/index.html', loader);
  await writeFile('docs/.nojekyll', '');
  // Musik & andere Dateien (nicht verschlüsselt – nur lizenzfreie Inhalte hineinlegen!)
  if (existsSync('site/assets')) await cp('site/assets', 'docs/assets', { recursive: true });
  console.log(`Passwort aus: ${source} – beginnt mit „${pw.slice(0, 2)}…“ (${pw.length} Zeichen, kleingeschrieben)`);
  console.log(`Fertig: docs/index.html (${Math.round(loader.length / 1024)} KB, verschlüsselt).`);
}

main().catch((e) => { console.error('Fehler:', e.message); process.exit(1); });