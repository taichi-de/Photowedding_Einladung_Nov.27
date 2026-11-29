// ==========================================================
// Baut die passwortgeschützte Seite für GitHub Pages.
//
//   node build.mjs
//
// Liest site/ (index.html, styles.css, config.js, app.js), packt alles in
// eine Datei, verschlüsselt sie mit dem Passwort (AES-256-GCM, Schlüssel
// per PBKDF2) und schreibt docs/index.html. Nur docs/ wird veröffentlicht.
//
// Passwort per Umgebungsvariable (sonst wird gefragt):
//   SITE_PASSWORD=Familienname node build.mjs
// Groß-/Kleinschreibung und Leerzeichen am Rand sind egal.
// ==========================================================
import { readFile, writeFile, mkdir, cp } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { webcrypto as crypto } from 'node:crypto';
import { createInterface } from 'node:readline/promises';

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
  console.log(`Fertig: docs/index.html (${Math.round(loader.length / 1024)} KB, verschlüsselt).`);
}

main().catch((e) => { console.error('Fehler:', e.message); process.exit(1); });
