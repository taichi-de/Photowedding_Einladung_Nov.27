# Startkarte v3 – volle Breite, nicht gequetscht, kein Springen

**Was sich ändert**
- **Kein Springen mehr beim Laden:** Umschlag und Startkarte werden erst angezeigt, wenn ihre Größe berechnet ist.
- **Immer volle Breite – oben und unten.** Statt den unteren Teil zu verkleinern, gibt es jetzt zwei fertig gestaltete Varianten:
  - **kompakt** (für niedrige Bildschirme, z. B. iPhone mit Safari-Leisten)
  - **voll** (die Originalgestaltung, große Bildschirme)
  Dazwischen wird stufenlos angepasst. Laterne, Gras und Steine bleiben in voller Größe am Rand, nur der Teich wird bei wenig Platz kleiner; Abstände werden gleichmäßig enger statt gequetscht.
- Getestet: 390×660, 390×750, 390×844, 430×932, 480×900 → volle Breite, Button komplett sichtbar.

Danach: `node build.mjs` → `git add docs` → `git commit -m "Startkarte v3"` → `git push`

---

## 1 · `site/index.html` – Startkarte ersetzen

Markiere den kompletten Block von
```html
<header class="hero stage-wrap page"
```
bis einschließlich zum ersten `</header>` danach, und ersetze ihn durch:

```html
<header class="hero stage-wrap page" data-page="start" data-fit="hero" data-title="Einladung"><div class="stage">
  <svg class="abs hero-art" viewBox="0 0 390 854" width="390" height="854" aria-hidden="true"><defs><pattern id="nm" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#8A6E5C"/><rect x="1.4" y="1.4" width="7.2" height="7.2" rx="1.8" fill="#FBF5EA"/></pattern></defs>
  <g class="h-sky"><circle cx="296" cy="176" r="168" fill="#EDB27A"/></g>
  <g class="h-hills">
    <path d="M0 330 Q120 262 250 300 T390 280 L390 420 L0 420Z" fill="#E39A5E"/>
    <path d="M0 372 Q140 330 390 356 L390 430 L0 430Z" fill="#C8673A"/>
    <polygon points="6,404 86,404 72,388 20,388" fill="#3A2E29"/><rect x="14" y="404" width="64" height="34" fill="#FBF5EA"/><rect x="14" y="423" width="64" height="15" fill="url(#nm)"/><polygon points="88,396 184,396 170,380 102,380" fill="#3A2E29"/><rect x="96" y="396" width="80" height="42" fill="#FBF5EA"/><rect x="96" y="419" width="80" height="19" fill="url(#nm)"/><polygon points="186,408 254,408 240,392 200,392" fill="#3A2E29"/><rect x="194" y="408" width="52" height="30" fill="#FBF5EA"/><rect x="194" y="424" width="52" height="14" fill="url(#nm)"/><polygon points="256,400 384,400 370,384 270,384" fill="#3A2E29"/><rect x="264" y="400" width="112" height="38" fill="#FBF5EA"/><rect x="264" y="421" width="112" height="17" fill="url(#nm)"/>
    <rect x="0" y="438" width="390" height="6" fill="#A9C2BD"/>
  </g>
  <g class="h-stones"><ellipse cx="92" cy="566" rx="18" ry="9" fill="#BDB5A9"/><ellipse cx="74" cy="584" rx="10" ry="6" fill="#A79E92"/></g>
  <g class="h-pond">
    <circle cx="195" cy="666" r="116" fill="#A9C2BD"/>
    <circle cx="195" cy="666" r="100" fill="none" stroke="#C3D5D1" stroke-width="2" stroke-dasharray="2 12" class="ripple"/>
    <path d="M128 714 a16 16 0 1 0 14 -8 L128 714Z" fill="#7E9B78"/><path d="M268 606 a12 12 0 1 0 10 -6 L268 606Z" fill="#8FAA88"/><g class="drift"><g transform="translate(250 742) rotate(30) scale(0.38)" fill="#C8462F" stroke="#C8462F"><use href="#momiji"/></g></g><g class="drift2"><g transform="translate(118 640) rotate(-40) scale(0.32)" fill="#E08A2E" stroke="#E08A2E"><use href="#momiji"/></g></g><g class="swim"><g transform="translate(236.0 594.985916889676) rotate(30) scale(0.85)"><path d="M2 0 C-4 -3 -10 -10 -13 -9 C-10 -3 -10 3 -13 9 C-10 10 -4 3 2 0Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><path d="M0 0 C8 -9 30 -9 42 -1 C30 7 8 8 0 0Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><path d="M20 4 C18 9 14 12 12 12 C14 8 15 6 17 4Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><ellipse cx="28" cy="-2" rx="6.5" ry="3.6" fill="#D2452F"/><ellipse cx="14" cy="-1" rx="4.5" ry="3" fill="#D2452F"/></g><g transform="translate(236.0 737.014083110324) rotate(150) scale(0.85)"><path d="M2 0 C-4 -3 -10 -10 -13 -9 C-10 -3 -10 3 -13 9 C-10 10 -4 3 2 0Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><path d="M0 0 C8 -9 30 -9 42 -1 C30 7 8 8 0 0Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><path d="M20 4 C18 9 14 12 12 12 C14 8 15 6 17 4Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><ellipse cx="28" cy="-2" rx="6.5" ry="3.6" fill="#D2452F"/><ellipse cx="14" cy="-1" rx="4.5" ry="3" fill="#D2452F"/></g><g transform="translate(113.0 666.0) rotate(270) scale(0.85)"><path d="M2 0 C-4 -3 -10 -10 -13 -9 C-10 -3 -10 3 -13 9 C-10 10 -4 3 2 0Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><path d="M0 0 C8 -9 30 -9 42 -1 C30 7 8 8 0 0Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><path d="M20 4 C18 9 14 12 12 12 C14 8 15 6 17 4Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><ellipse cx="28" cy="-2" rx="6.5" ry="3.6" fill="#D2452F"/><ellipse cx="14" cy="-1" rx="4.5" ry="3" fill="#D2452F"/></g></g><g class="swim2"><g transform="translate(233.10511776651532 688.0) rotate(-60) scale(0.55)"><path d="M2 0 C-4 -3 -10 -10 -13 -9 C-10 -3 -10 3 -13 9 C-10 10 -4 3 2 0Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><path d="M0 0 C8 -9 30 -9 42 -1 C30 7 8 8 0 0Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><path d="M20 4 C18 9 14 12 12 12 C14 8 15 6 17 4Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><ellipse cx="28" cy="-2" rx="6.5" ry="3.6" fill="#E08A2E"/><ellipse cx="14" cy="-1" rx="4.5" ry="3" fill="#E08A2E"/></g><g transform="translate(156.8948822334847 644.0) rotate(120) scale(0.55)"><path d="M2 0 C-4 -3 -10 -10 -13 -9 C-10 -3 -10 3 -13 9 C-10 10 -4 3 2 0Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><path d="M0 0 C8 -9 30 -9 42 -1 C30 7 8 8 0 0Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><path d="M20 4 C18 9 14 12 12 12 C14 8 15 6 17 4Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><ellipse cx="28" cy="-2" rx="6.5" ry="3.6" fill="#E08A2E"/><ellipse cx="14" cy="-1" rx="4.5" ry="3" fill="#E08A2E"/></g></g>
  </g>
  <g class="h-low"><ellipse cx="300" cy="770" rx="22" ry="11" fill="#A79E92"/><ellipse cx="322" cy="752" rx="13" ry="8" fill="#BDB5A9"/><ellipse cx="96" cy="790" rx="30" ry="9" fill="#BDB5A9"/><ellipse cx="160" cy="800" rx="16" ry="7" fill="#A79E92"/><g transform="translate(44 0)"><rect x="-20" y="770" width="40" height="10" rx="2" fill="#8F877C"/><rect x="-7" y="712" width="14" height="58" fill="#A79E92"/><path d="M-22 712 L22 712 L18 702 L-18 702Z" fill="#8F877C"/><rect x="-15" y="668" width="30" height="34" fill="#A79E92"/><rect x="-8" y="676" width="16" height="18" fill="#F6C66A" class="glow"/><path d="M-30 668 Q0 640 30 668Z" fill="#7C746A"/><path d="M-34 668 Q-30 662 -26 666 M34 668 Q30 662 26 666" stroke="#7C746A" stroke-width="3" fill="none"/><circle cx="0" cy="644" r="5" fill="#7C746A"/></g><path d="M352 790 Q362 700 368 640" stroke="#A88C5A" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M368 640 q6 12 2 30" stroke="#E6D3A8" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M360 790 Q352 700 347 618" stroke="#A88C5A" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M347 618 q-6 12 -2 30" stroke="#E6D3A8" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M368 790 Q382 700 390 656" stroke="#A88C5A" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M390 656 q6 12 2 30" stroke="#E6D3A8" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M344 790 Q330 700 322 664" stroke="#A88C5A" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M322 664 q-6 12 -2 30" stroke="#E6D3A8" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M374 790 Q378 700 380 630" stroke="#A88C5A" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M380 630 q6 12 2 30" stroke="#E6D3A8" stroke-width="5" fill="none" stroke-linecap="round"/></g>
  <g class="h-sky"><path d="M-10 52 C70 40 140 96 268 104" fill="none" stroke="#3A2418" stroke-width="3" stroke-linecap="round"/><path d="M120 78 C150 50 180 44 214 40" fill="none" stroke="#3A2418" stroke-width="2" stroke-linecap="round"/><g transform="translate(40 64) rotate(170) scale(0.75)" fill="#E08A2E" stroke="#E08A2E"><use href="#momiji"/></g><g transform="translate(96 70) rotate(190) scale(0.9)" fill="#E8A93A" stroke="#E8A93A"><use href="#momiji"/></g><g transform="translate(150 88) rotate(160) scale(0.7)" fill="#B33A2A" stroke="#B33A2A"><use href="#momiji"/></g><g transform="translate(206 52) rotate(200) scale(0.65)" fill="#C8462F" stroke="#C8462F"><use href="#momiji"/></g><g transform="translate(262 118) rotate(175) scale(0.8)" fill="#C8462F" stroke="#C8462F"><use href="#momiji"/></g><g transform="translate(186 112) rotate(150) scale(0.55)" fill="#B33A2A" stroke="#B33A2A"><use href="#momiji"/></g></g>
</svg>
  <div class="abs h-text">
    <span class="abs tsuwano-v" lang="ja" aria-hidden="true">津和野</span>
    <span class="abs date-v" aria-hidden="true">2027.11.11</span>
    <span class="abs eyebrow">WIR HEIRATEN IN JAPAN</span>
    <h1 class="abs">Taichi<br>&amp; Christina</h1>
  </div>
  <div class="abs hero-title"><p class="t">Photowedding Nov. 2027 🇯🇵</p><p class="d">Donnerstag, 11.11.2027 · Tsuwano</p></div>
  <div class="abs countdown" aria-live="polite"><b id="days">–</b><span id="daysLabel">Tage</span></div>
  <div class="abs hero-cta"><a class="btn btn-primary" href="#/tag">Einladung ansehen</a></div>
  <div class="abs falling" aria-hidden="true"><div class="fall" style="position:absolute;left:30px;top:-60px;animation-duration:11s;animation-delay:-2s"><div class="sway" style="animation-duration:3.4s"><svg viewBox="-30 -30 60 70" width="44" height="52" aria-hidden="true"><g transform="translate(0 0) rotate(0) scale(0.5)" fill="#C8462F" stroke="#C8462F"><use href="#momiji"/></g></svg></div></div><div class="fall" style="position:absolute;left:90px;top:-60px;animation-duration:14s;animation-delay:-7s"><div class="sway" style="animation-duration:4.4s"><svg viewBox="-30 -30 60 70" width="44" height="52" aria-hidden="true"><g transform="translate(0 0) rotate(0) scale(0.4)" fill="#E08A2E" stroke="#E08A2E"><use href="#momiji"/></g></svg></div></div><div class="fall" style="position:absolute;left:150px;top:-60px;animation-duration:12s;animation-delay:-4s"><div class="sway" style="animation-duration:3.8s"><svg viewBox="-30 -30 60 70" width="44" height="52" aria-hidden="true"><g transform="translate(0 0) rotate(0) scale(0.45)" fill="#E8A93A" stroke="#E8A93A"><use href="#momiji"/></g></svg></div></div><div class="fall" style="position:absolute;left:210px;top:-60px;animation-duration:16s;animation-delay:-11s"><div class="sway" style="animation-duration:5.0s"><svg viewBox="-30 -30 60 70" width="44" height="52" aria-hidden="true"><g transform="translate(0 0) rotate(0) scale(0.55)" fill="#B33A2A" stroke="#B33A2A"><use href="#momiji"/></g></svg></div></div><div class="fall" style="position:absolute;left:270px;top:-60px;animation-duration:13s;animation-delay:-1s"><div class="sway" style="animation-duration:4.1s"><svg viewBox="-30 -30 60 70" width="44" height="52" aria-hidden="true"><g transform="translate(0 0) rotate(0) scale(0.42)" fill="#C8462F" stroke="#C8462F"><use href="#momiji"/></g></svg></div></div><div class="fall" style="position:absolute;left:330px;top:-60px;animation-duration:15s;animation-delay:-9s"><div class="sway" style="animation-duration:4.7s"><svg viewBox="-30 -30 60 70" width="44" height="52" aria-hidden="true"><g transform="translate(0 0) rotate(0) scale(0.5)" fill="#E08A2E" stroke="#E08A2E"><use href="#momiji"/></g></svg></div></div><div class="fall" style="position:absolute;left:60px;top:-60px;animation-duration:17s;animation-delay:-13s"><div class="sway" style="animation-duration:5.3s"><svg viewBox="-30 -30 60 70" width="44" height="52" aria-hidden="true"><g transform="translate(0 0) rotate(0) scale(0.35)" fill="#E8A93A" stroke="#E8A93A"><use href="#momiji"/></g></svg></div></div><div class="fall" style="position:absolute;left:300px;top:-60px;animation-duration:12s;animation-delay:-6s"><div class="sway" style="animation-duration:3.8s"><svg viewBox="-30 -30 60 70" width="44" height="52" aria-hidden="true"><g transform="translate(0 0) rotate(0) scale(0.38)" fill="#C8462F" stroke="#C8462F"><use href="#momiji"/></g></svg></div></div></div>
</div></header>
```
⚠️ Eigene Textänderungen in der Startkarte (Namen, Titel, Datum) danach kurz wieder eintragen: `<h1 class="abs">`, `class="eyebrow"`, `class="hero-title"`.

---

## 2 · `site/app.js` – Skalierung ersetzen

Ersetze den ganzen Block von der Zeile
```js
  /* ---------- Bühnen (390×844-Gestaltung) passend skalieren ---------- */
```
bis **vor** die Zeile `  /* ---------- Countdown ---------- */` durch:
```js
  /* ---------- Bühnen (390×844-Gestaltung) passend skalieren ---------- */
  // Höhe nur bei Breitenänderung neu messen – so "springt" nichts, wenn die Handy-Suchleiste ein-/ausfährt.
  let screenH = window.innerHeight, lastW = window.innerWidth;
  const HERO_MIN = 660, HERO_MAX = 854; // kompakte bzw. volle Höhe der Startkarte (Gestaltungs-Pixel)

  function fitStages() {
    if (window.innerWidth !== lastW) { lastW = window.innerWidth; screenH = window.innerHeight; }
    document.querySelectorAll('.stage-wrap[data-fit]').forEach((wrap) => {
      const stage = wrap.querySelector('.stage');
      if (wrap.dataset.fit === 'hero') {
        // volle Breite; die Höhe wird stufenlos zwischen kompakt und voll angepasst
        let s = wrap.parentElement.clientWidth / 390;
        const avail = screenH / s;
        const k = Math.max(0, Math.min(1, (avail - HERO_MIN) / (HERO_MAX - HERO_MIN)));
        const h = HERO_MIN + (HERO_MAX - HERO_MIN) * k;
        if (h * s > screenH) s = screenH / h; // nur bei sehr kleinen Bildschirmen: alles etwas kleiner
        stage.style.setProperty('--k', k.toFixed(3));
        stage.style.height = h + 'px';
        stage.style.setProperty('--s', s);
        wrap.style.width = 390 * s + 'px';
        wrap.style.height = h * s + 'px';
      } else {
        const s = Math.min(window.innerWidth / 390, window.innerHeight / 844);
        wrap.style.width = 390 * s + 'px';
        wrap.style.height = 844 * s + 'px';
        stage.style.setProperty('--s', s);
      }
      wrap.classList.add('fitted');
    });
  }
  fitStages();
  window.addEventListener('resize', fitStages);
  window.addEventListener('orientationchange', () => setTimeout(() => { lastW = -1; fitStages(); }, 300));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitStages);
```

---

## 3 · `site/styles.css`

**3a – Alten Block entfernen** (falls du das letzte Update eingefügt hast):
Lösche alles ab der Zeile
```css
/* ---------- Startkarte: vertikal stauchbar ---------- */
```
bis einschließlich der Zeile
```css
.hero-bottom .hero-cta { left: 0; right: 0; top: 252px; }
```
(bzw. `.hero-shift > .hero-cta …` – also die 8–9 Zeilen dieses Blocks).

**3b – Ans Ende der Datei anhängen:**
```css
/* ---------- Startkarte v3: volle Breite, stufenlos zwischen kompakt (660) und voll (854) ---------- */
/* --k kommt aus app.js: 0 = kompakt (niedriger Bildschirm), 1 = volle Gestaltung */
.hero { margin: 0 auto; }
.hero .stage { --ik: calc(1 - var(--k, 1)); --ps: calc(1 - .388 * var(--ik)); overflow: hidden; }
.hero-art { left: 0; top: 0; overflow: visible; }
.h-sky, .h-text { transform: translateY(calc(-40px * var(--ik))); }
.h-text { left: 0; top: 0; width: 390px; height: 300px; }
.h-hills { transform: translateY(calc(-44px * var(--ik))); }
.h-stones { transform: translateY(calc(-94px * var(--ik))); }
.h-low { transform: translateY(calc(-188px * var(--ik))); }
.h-pond { transform-box: view-box; transform-origin: 195px 666px; transform: translateY(calc(-133px * var(--ik))) scale(var(--ps)); }
.hero .hero-title { top: calc(466px - 62px * var(--ik)); }
.hero .countdown { left: 125px; top: calc(626px - 133px * var(--ik)); transform: scale(var(--ps)); transform-origin: 50% 40px; }
.hero .hero-cta { left: 0; right: 0; top: calc(792px - 192px * var(--ik)); }
/* erst zeigen, wenn die Größe berechnet ist – kein Springen beim Laden */
.stage-wrap[data-fit]:not(.fitted) { visibility: hidden; }
```

---

## Testen
`site/index.html` im Browser öffnen → Entwicklertools (F12) → Handy-Ansicht.
Probiere z. B. **390 × 660** und **390 × 844**: Der Umschlag erscheint mittig ohne Sprung, die Startkarte füllt die ganze Breite, „Einladung ansehen“ ist komplett sichtbar.
