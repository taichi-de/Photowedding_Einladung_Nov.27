# Startkarte kompakter – Anleitung zum Selbst-Einfügen

**Ergebnis:** Die Startkarte nutzt immer die **volle Breite**. Ist der Bildschirm niedrig (z. B. Handy mit Suchleiste), wird sie **vertikal gestaucht**, in dieser Reihenfolge:
1. Abstände verkleinern
2. den Teich-Bereich verkleinern (der Button bleibt in voller Größe)
3. oben ein Stück Himmel abschneiden
Erst wenn das nicht reicht, wird alles ein wenig kleiner.
Getestet: 390×844, 390×664, 430×740 → volle Breite, Button komplett sichtbar.

3 Dateien. Danach: `node build.mjs` → `git add docs` → `git commit -m "Startkarte kompakter"` → `git push`

---

## 1 · `site/index.html` – Startkarte ersetzen

Markiere den kompletten Block von
```html
<header class="hero stage-wrap page"
```
bis einschließlich zum ersten
```html
</header>
```
danach und ersetze ihn durch den Block unten.
⚠️ Falls du in der Startkarte Texte geändert hattest (Namen, Titel, Datum): danach im neuen Block kurz wieder anpassen – sie stehen bei `<h1 class="abs">`, `class="hero-title"` und `class="eyebrow"`.

```html
<header class="hero stage-wrap page" data-page="start" data-fit="hero" data-title="Einladung"><div class="stage">
  <div class="hero-shift">
    <svg class="abs hero-art" viewBox="0 0 390 450" width="390" height="450" aria-hidden="true"><defs><pattern id="nm" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#8A6E5C"/><rect x="1.4" y="1.4" width="7.2" height="7.2" rx="1.8" fill="#FBF5EA"/></pattern></defs>
<circle cx="296" cy="176" r="168" fill="#EDB27A"/>
<path d="M0 330 Q120 262 250 300 T390 280 L390 420 L0 420Z" fill="#E39A5E"/>
<path d="M0 372 Q140 330 390 356 L390 430 L0 430Z" fill="#C8673A"/>
<polygon points="6,404 86,404 72,388 20,388" fill="#3A2E29"/><rect x="14" y="404" width="64" height="34" fill="#FBF5EA"/><rect x="14" y="423" width="64" height="15" fill="url(#nm)"/><polygon points="88,396 184,396 170,380 102,380" fill="#3A2E29"/><rect x="96" y="396" width="80" height="42" fill="#FBF5EA"/><rect x="96" y="419" width="80" height="19" fill="url(#nm)"/><polygon points="186,408 254,408 240,392 200,392" fill="#3A2E29"/><rect x="194" y="408" width="52" height="30" fill="#FBF5EA"/><rect x="194" y="424" width="52" height="14" fill="url(#nm)"/><polygon points="256,400 384,400 370,384 270,384" fill="#3A2E29"/><rect x="264" y="400" width="112" height="38" fill="#FBF5EA"/><rect x="264" y="421" width="112" height="17" fill="url(#nm)"/>
<rect x="0" y="438" width="390" height="6" fill="#A9C2BD"/>
<path d="M-10 52 C70 40 140 96 268 104" fill="none" stroke="#3A2418" stroke-width="3" stroke-linecap="round"/><path d="M120 78 C150 50 180 44 214 40" fill="none" stroke="#3A2418" stroke-width="2" stroke-linecap="round"/><g transform="translate(40 64) rotate(170) scale(0.75)" fill="#E08A2E" stroke="#E08A2E"><use href="#momiji"/></g><g transform="translate(96 70) rotate(190) scale(0.9)" fill="#E8A93A" stroke="#E8A93A"><use href="#momiji"/></g><g transform="translate(150 88) rotate(160) scale(0.7)" fill="#B33A2A" stroke="#B33A2A"><use href="#momiji"/></g><g transform="translate(206 52) rotate(200) scale(0.65)" fill="#C8462F" stroke="#C8462F"><use href="#momiji"/></g><g transform="translate(262 118) rotate(175) scale(0.8)" fill="#C8462F" stroke="#C8462F"><use href="#momiji"/></g><g transform="translate(186 112) rotate(150) scale(0.55)" fill="#B33A2A" stroke="#B33A2A"><use href="#momiji"/></g></svg>
    <span class="abs tsuwano-v" lang="ja" aria-hidden="true">津和野</span>
    <span class="abs date-v" aria-hidden="true">2027.11.11</span>
    <span class="abs eyebrow">WIR HEIRATEN IN JAPAN</span>
    <h1 class="abs">Taichi<br>&amp; Christina</h1>
    <div class="abs hero-title"><p class="t">Photowedding Nov. 2027 🇯🇵</p><p class="d">Donnerstag, 11.11.2027 · Tsuwano</p></div>
    <div class="abs hero-bottom">
      <svg class="abs hero-pond" viewBox="0 540 390 304" width="390" height="304" aria-hidden="true">
<circle cx="195" cy="666" r="116" fill="#A9C2BD"/>
<circle cx="195" cy="666" r="100" fill="none" stroke="#C3D5D1" stroke-width="2" stroke-dasharray="2 12" class="ripple"/>
<ellipse cx="300" cy="770" rx="22" ry="11" fill="#A79E92"/><ellipse cx="322" cy="752" rx="13" ry="8" fill="#BDB5A9"/><ellipse cx="92" cy="566" rx="18" ry="9" fill="#BDB5A9"/><ellipse cx="74" cy="584" rx="10" ry="6" fill="#A79E92"/><ellipse cx="96" cy="790" rx="30" ry="9" fill="#BDB5A9"/><ellipse cx="160" cy="800" rx="16" ry="7" fill="#A79E92"/><g transform="translate(44 0)"><rect x="-20" y="770" width="40" height="10" rx="2" fill="#8F877C"/><rect x="-7" y="712" width="14" height="58" fill="#A79E92"/><path d="M-22 712 L22 712 L18 702 L-18 702Z" fill="#8F877C"/><rect x="-15" y="668" width="30" height="34" fill="#A79E92"/><rect x="-8" y="676" width="16" height="18" fill="#F6C66A" class="glow"/><path d="M-30 668 Q0 640 30 668Z" fill="#7C746A"/><path d="M-34 668 Q-30 662 -26 666 M34 668 Q30 662 26 666" stroke="#7C746A" stroke-width="3" fill="none"/><circle cx="0" cy="644" r="5" fill="#7C746A"/></g><path d="M352 790 Q362 700 368 640" stroke="#A88C5A" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M368 640 q6 12 2 30" stroke="#E6D3A8" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M360 790 Q352 700 347 618" stroke="#A88C5A" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M347 618 q-6 12 -2 30" stroke="#E6D3A8" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M368 790 Q382 700 390 656" stroke="#A88C5A" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M390 656 q6 12 2 30" stroke="#E6D3A8" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M344 790 Q330 700 322 664" stroke="#A88C5A" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M322 664 q-6 12 -2 30" stroke="#E6D3A8" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M374 790 Q378 700 380 630" stroke="#A88C5A" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M380 630 q6 12 2 30" stroke="#E6D3A8" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M128 714 a16 16 0 1 0 14 -8 L128 714Z" fill="#7E9B78"/><path d="M268 606 a12 12 0 1 0 10 -6 L268 606Z" fill="#8FAA88"/><g class="drift"><g transform="translate(250 742) rotate(30) scale(0.38)" fill="#C8462F" stroke="#C8462F"><use href="#momiji"/></g></g><g class="drift2"><g transform="translate(118 640) rotate(-40) scale(0.32)" fill="#E08A2E" stroke="#E08A2E"><use href="#momiji"/></g></g><g class="swim"><g transform="translate(236.0 594.985916889676) rotate(30) scale(0.85)"><path d="M2 0 C-4 -3 -10 -10 -13 -9 C-10 -3 -10 3 -13 9 C-10 10 -4 3 2 0Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><path d="M0 0 C8 -9 30 -9 42 -1 C30 7 8 8 0 0Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><path d="M20 4 C18 9 14 12 12 12 C14 8 15 6 17 4Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><ellipse cx="28" cy="-2" rx="6.5" ry="3.6" fill="#D2452F"/><ellipse cx="14" cy="-1" rx="4.5" ry="3" fill="#D2452F"/></g><g transform="translate(236.0 737.014083110324) rotate(150) scale(0.85)"><path d="M2 0 C-4 -3 -10 -10 -13 -9 C-10 -3 -10 3 -13 9 C-10 10 -4 3 2 0Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><path d="M0 0 C8 -9 30 -9 42 -1 C30 7 8 8 0 0Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><path d="M20 4 C18 9 14 12 12 12 C14 8 15 6 17 4Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><ellipse cx="28" cy="-2" rx="6.5" ry="3.6" fill="#D2452F"/><ellipse cx="14" cy="-1" rx="4.5" ry="3" fill="#D2452F"/></g><g transform="translate(113.0 666.0) rotate(270) scale(0.85)"><path d="M2 0 C-4 -3 -10 -10 -13 -9 C-10 -3 -10 3 -13 9 C-10 10 -4 3 2 0Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><path d="M0 0 C8 -9 30 -9 42 -1 C30 7 8 8 0 0Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><path d="M20 4 C18 9 14 12 12 12 C14 8 15 6 17 4Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><ellipse cx="28" cy="-2" rx="6.5" ry="3.6" fill="#D2452F"/><ellipse cx="14" cy="-1" rx="4.5" ry="3" fill="#D2452F"/></g></g><g class="swim2"><g transform="translate(233.10511776651532 688.0) rotate(-60) scale(0.55)"><path d="M2 0 C-4 -3 -10 -10 -13 -9 C-10 -3 -10 3 -13 9 C-10 10 -4 3 2 0Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><path d="M0 0 C8 -9 30 -9 42 -1 C30 7 8 8 0 0Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><path d="M20 4 C18 9 14 12 12 12 C14 8 15 6 17 4Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><ellipse cx="28" cy="-2" rx="6.5" ry="3.6" fill="#E08A2E"/><ellipse cx="14" cy="-1" rx="4.5" ry="3" fill="#E08A2E"/></g><g transform="translate(156.8948822334847 644.0) rotate(120) scale(0.55)"><path d="M2 0 C-4 -3 -10 -10 -13 -9 C-10 -3 -10 3 -13 9 C-10 10 -4 3 2 0Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><path d="M0 0 C8 -9 30 -9 42 -1 C30 7 8 8 0 0Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><path d="M20 4 C18 9 14 12 12 12 C14 8 15 6 17 4Z" fill="#FFF8EE" stroke="#3A2418" stroke-width=".8"/><ellipse cx="28" cy="-2" rx="6.5" ry="3.6" fill="#E08A2E"/><ellipse cx="14" cy="-1" rx="4.5" ry="3" fill="#E08A2E"/></g></g></svg>
      <div class="abs countdown" aria-live="polite"><b id="days">–</b><span id="daysLabel">Tage</span></div>
    </div>
    <div class="abs hero-cta"><a class="btn btn-primary" href="#/tag">Einladung ansehen</a></div>
  </div>
  <div class="abs falling" aria-hidden="true"><div class="fall" style="position:absolute;left:30px;top:-60px;animation-duration:11s;animation-delay:-2s"><div class="sway" style="animation-duration:3.4s"><svg viewBox="-30 -30 60 70" width="44" height="52" aria-hidden="true"><g transform="translate(0 0) rotate(0) scale(0.5)" fill="#C8462F" stroke="#C8462F"><use href="#momiji"/></g></svg></div></div><div class="fall" style="position:absolute;left:90px;top:-60px;animation-duration:14s;animation-delay:-7s"><div class="sway" style="animation-duration:4.4s"><svg viewBox="-30 -30 60 70" width="44" height="52" aria-hidden="true"><g transform="translate(0 0) rotate(0) scale(0.4)" fill="#E08A2E" stroke="#E08A2E"><use href="#momiji"/></g></svg></div></div><div class="fall" style="position:absolute;left:150px;top:-60px;animation-duration:12s;animation-delay:-4s"><div class="sway" style="animation-duration:3.8s"><svg viewBox="-30 -30 60 70" width="44" height="52" aria-hidden="true"><g transform="translate(0 0) rotate(0) scale(0.45)" fill="#E8A93A" stroke="#E8A93A"><use href="#momiji"/></g></svg></div></div><div class="fall" style="position:absolute;left:210px;top:-60px;animation-duration:16s;animation-delay:-11s"><div class="sway" style="animation-duration:5.0s"><svg viewBox="-30 -30 60 70" width="44" height="52" aria-hidden="true"><g transform="translate(0 0) rotate(0) scale(0.55)" fill="#B33A2A" stroke="#B33A2A"><use href="#momiji"/></g></svg></div></div><div class="fall" style="position:absolute;left:270px;top:-60px;animation-duration:13s;animation-delay:-1s"><div class="sway" style="animation-duration:4.1s"><svg viewBox="-30 -30 60 70" width="44" height="52" aria-hidden="true"><g transform="translate(0 0) rotate(0) scale(0.42)" fill="#C8462F" stroke="#C8462F"><use href="#momiji"/></g></svg></div></div><div class="fall" style="position:absolute;left:330px;top:-60px;animation-duration:15s;animation-delay:-9s"><div class="sway" style="animation-duration:4.7s"><svg viewBox="-30 -30 60 70" width="44" height="52" aria-hidden="true"><g transform="translate(0 0) rotate(0) scale(0.5)" fill="#E08A2E" stroke="#E08A2E"><use href="#momiji"/></g></svg></div></div><div class="fall" style="position:absolute;left:60px;top:-60px;animation-duration:17s;animation-delay:-13s"><div class="sway" style="animation-duration:5.3s"><svg viewBox="-30 -30 60 70" width="44" height="52" aria-hidden="true"><g transform="translate(0 0) rotate(0) scale(0.35)" fill="#E8A93A" stroke="#E8A93A"><use href="#momiji"/></g></svg></div></div><div class="fall" style="position:absolute;left:300px;top:-60px;animation-duration:12s;animation-delay:-6s"><div class="sway" style="animation-duration:3.8s"><svg viewBox="-30 -30 60 70" width="44" height="52" aria-hidden="true"><g transform="translate(0 0) rotate(0) scale(0.38)" fill="#C8462F" stroke="#C8462F"><use href="#momiji"/></g></svg></div></div></div>
</div></header>
```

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

  // Startkarte: volle Breite; wenn der Bildschirm zu niedrig ist, wird sie vertikal gestaucht:
  // 1. Abstände verkleinern  2. Teich-Bereich verkleinern  3. oben etwas Himmel abschneiden
  // 4. erst wenn das nicht reicht, wird alles zusammen kleiner.
  function heroLayout(H) {
    let d = 854 - H;
    const take = (max) => { const x = Math.min(max, Math.max(0, d)); d -= x; return x; };
    const g1 = take(20), g2 = take(16);
    let f = 1 - take(252 * 0.2) / 252;
    const c = take(55);
    f -= take(252 * (f - 0.56)) / 252;
    const t = 466 - g1, b = 540 - g1 - g2, ct = b + 252 * f; // ct = Button bleibt immer gleich groß
    return { t, b, f, c, ct, h: ct + 62 - c };
  }

  function fitStages() {
    if (window.innerWidth !== lastW) { lastW = window.innerWidth; screenH = window.innerHeight; }
    document.querySelectorAll('.stage-wrap[data-fit]').forEach((wrap) => {
      const stage = wrap.querySelector('.stage');
      if (wrap.dataset.fit === 'hero') {
        let s = wrap.parentElement.clientWidth / 390;
        const L = heroLayout(screenH / s);
        if (L.h * s > screenH) s = screenH / L.h; // Notlösung: alles kleiner
        stage.style.setProperty('--t', L.t);
        stage.style.setProperty('--b', L.b);
        stage.style.setProperty('--f', L.f);
        stage.style.setProperty('--c', L.c);
        stage.style.setProperty('--ct', L.ct);
        stage.style.height = L.h + 'px';
        wrap.style.width = 390 * s + 'px';
        wrap.style.height = L.h * s + 'px';
        stage.style.setProperty('--s', s);
        return;
      }
      const s = Math.min(window.innerWidth / 390, window.innerHeight / 844);
      wrap.style.width = 390 * s + 'px';
      wrap.style.height = 844 * s + 'px';
      stage.style.setProperty('--s', s);
    });
  }
  fitStages();
  window.addEventListener('resize', fitStages);
  window.addEventListener('orientationchange', () => setTimeout(() => { lastW = -1; fitStages(); }, 300));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitStages);
```

---

## 3 · `site/styles.css` – ans Ende anhängen

```css
/* ---------- Startkarte: vertikal stauchbar ---------- */
.hero { margin: 0 auto; }
.hero-shift { position: absolute; left: 0; top: 0; width: 390px; height: 844px; transform: translateY(calc(var(--c, 0) * -1px)); }
.hero-art { left: 0; top: 0; }
.hero-title { top: calc(var(--t, 466) * 1px); }
.hero-bottom { left: 0; width: 390px; height: 266px; top: calc(var(--b, 540) * 1px); transform: scale(var(--f, 1)); transform-origin: 50% 0; }
.hero-pond { left: 0; top: 0; }
.hero-bottom .countdown { left: 125px; top: 86px; }
.hero-shift > .hero-cta { left: 0; right: 0; top: calc(var(--ct, 792) * 1px); }
```
(Die Zeile `.hero { margin: 0 auto; }` aus dem letzten Update darf stehen bleiben.)

---

## Testen
`site/index.html` im Browser öffnen → Entwicklertools (F12) → Handy-Ansicht → z. B. 390×664 einstellen und neu laden:
volle Breite, „Einladung ansehen“ komplett sichtbar.
