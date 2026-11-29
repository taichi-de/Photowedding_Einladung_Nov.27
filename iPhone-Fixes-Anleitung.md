# Fix: Platz unter dem Button (iPhone) & Datumsfelder

Nur 2 kleine Änderungen. Danach: `node build.mjs` → `git add docs` → `git commit -m "iPhone-Fixes"` → `git push`

---

## 1 · `site/app.js` – eine Zeile ergänzen

**Suche** (in `function route()`):
```js
    topbar.hidden = isStart;
```
**Ersetze durch:**
```js
    topbar.hidden = isStart;
    document.body.classList.toggle('is-start', isStart);
```

---

## 2 · `site/styles.css` – ans Ende anhängen

```css
/* ---------- Startseite: keine Extra-Höhe unter der Karte (iPhone: 100vh ist größer als sichtbar) ---------- */
body.is-start .app { min-height: 100vh; min-height: 100svh; display: flex; flex-direction: column; justify-content: center; }

/* ---------- Datumsfelder: auf dem iPhone nicht breiter als der Platz ---------- */
.dates label { min-width: 0; }
.dates .input[type="date"] { -webkit-appearance: none; appearance: none; display: block; width: 100%; min-width: 0; max-width: 100%; text-align: left; }
.dates .input[type="date"]::-webkit-date-and-time-value { text-align: left; }
```

---

## Warum es auf dem Handy anders aussah als in den DevTools

- **Platz unter dem Button:** Die Seite hatte `min-height: 100vh`. Auf dem iPhone bedeutet `100vh` die Höhe **ohne** Safari-Leisten – also mehr, als tatsächlich sichtbar ist. Darum entstand unter der Startkarte leerer Platz. Jetzt richtet sich die Startseite nach der **sichtbaren** Höhe (`100svh`), und unter dem Button bleiben nur noch ca. 10–15 px. In den DevTools gibt es keine Safari-Leisten, deshalb sah es dort richtig aus.
- **Datumsfelder:** Safari auf dem iPhone gibt Datumsfeldern eine eigene Mindestbreite und ignoriert dabei `width: 100%`. Mit `appearance: none` und `min-width: 0` passen sich beide Felder jetzt an und halten links wie rechts denselben Abstand zum Rand. Der Kalender zum Auswählen öffnet sich beim Antippen weiterhin.

**Testen:** am besten direkt auf dem iPhone in Safari (nach dem Hochladen im privaten Tab öffnen).
