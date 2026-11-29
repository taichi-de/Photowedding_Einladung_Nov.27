# Photowedding Nov. 2027 🇯🇵 – Taichi & Christina

Digitale Einladung zur Fotohochzeit in Tsuwano am 11.11.2027:
Goshugi-Umschlag zum Öffnen → animierte Karte → eigene Seiten für Der Tag, Anreise, Unterkunft, Japan-Guide, Inspiration und Umfrage. Mit Hintergrundmusik.
Mobile-first, passwortgeschützt, gehostet auf GitHub Pages, Antworten landen in eurem Google Sheet.

## Ordner

| Ordner / Datei | Inhalt |
|---|---|
| `site/` | **Quelltext** der Seite: `index.html`, `styles.css`, `app.js`, `config.js`. Hier wird bearbeitet. Wird **nicht** veröffentlicht. |
| `site/assets/music.mp3` | Hintergrundmusik (lizenzfrei, Pixabay). Wird **unverschlüsselt** mit hochgeladen – nur lizenzfreie Dateien hier ablegen. |
| `config.js` (in `site/`) | Eure Einstellungen: Google-Sheet-Adresse, WhatsApp-Nummer, Countdown-Zeit. |
| `build.mjs` + `loader.html` | Baut aus `site/` die verschlüsselte Seite `docs/index.html`. |
| `docs/` | Das, was online geht (nur verschlüsselt). |
| `apps-script/Code.gs` | Script für das Google Sheet. |

Voraussetzung zum Bauen: [Node.js](https://nodejs.org) ab Version 18.

---

## Schritt 1 – Lokal ansehen

Im Ordner `site/` die Datei `index.html` im Browser öffnen (Doppelklick).
Tipp: Im Browser die Handy-Ansicht der Entwicklertools nutzen (F12 → Gerätesymbol).
Der Umschlag erscheint nur beim ersten Öffnen pro Browser-Tab – zum erneuten Ansehen einen neuen Tab öffnen.

## Schritt 2 – Google Sheet für die Umfrage

1. In Google Drive ein neues Google Sheet anlegen, z. B. „Photowedding Antworten“.
2. Im Sheet: **Erweiterungen → Apps Script**.
3. Den Inhalt von `apps-script/Code.gs` komplett hineinkopieren (vorhandenen Code ersetzen), speichern.
4. **Bereitstellen → Neue Bereitstellung** → Typ **Web-App**
   - Ausführen als: **Ich**
   - Zugriff: **Jeder**
5. Berechtigungen erlauben (Google warnt „App nicht überprüft“ → *Erweitert* → *Zu … wechseln* – es ist euer eigenes Script).
6. Die **Web-App-URL** kopieren (endet auf `/exec`) und in `site/config.js` bei `SHEET_URL` eintragen.

Jede Antwort wird eine neue Zeile im Tabellenblatt „Antworten“.
Wenn ihr das Script später ändert: *Bereitstellungen verwalten → Bearbeiten → Version: Neu* (die URL bleibt gleich).

## Schritt 3 – WhatsApp

In `site/config.js` bei `WHATSAPP` eure Nummer eintragen, z. B. `"491701234567"` (ohne +, ohne führende 0).
Leer lassen = Buttons werden ausgeblendet.

## Schritt 4 – Verschlüsselt bauen

```bash
node build.mjs
```

Das Script fragt nach dem Passwort (euer Familienname). Groß-/Kleinschreibung ist egal.
Ergebnis: `docs/index.html`. Zum Testen diese Datei im Browser öffnen und das Passwort eingeben.

Den Hinweistext unter dem Passwortfeld ändern: `SITE_HINT="Tipp: …" node build.mjs`

Passwort nicht jedes Mal eintippen? Lege im Projektordner eine Datei `.env` an:
```
SITE_PASSWORD=euerFamilienname
SITE_HINT=Tipp: unser Familienname
```
und baue mit `node --env-file=.env build.mjs` (Node 20.6 oder neuer). `.env` ist per `.gitignore` vom Hochladen ausgeschlossen.

**Nach jeder Änderung in `site/` erneut `node build.mjs` ausführen.**

## Schritt 5 – GitHub Pages

1. Auf GitHub ein neues Repository anlegen (z. B. `photowedding-2027`, **Public** – für Pages im kostenlosen Plan nötig).
2. Diesen Ordner hochladen. `site/` ist per `.gitignore` ausgeschlossen – online steht nur die verschlüsselte Seite.
   ```bash
   git init
   git add .
   git commit -m "Einladung"
   git branch -M main
   git remote add origin https://github.com/<euer-name>/photowedding-2027.git
   git push -u origin main
   ```
3. Auf GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main`, Ordner `/docs`** → Save.
4. Nach ca. 1 Minute ist die Seite erreichbar unter `https://<euer-name>.github.io/photowedding-2027/`.

> **Wichtig:** Da `site/` nicht auf GitHub liegt, ist euer Computer die einzige Kopie des Quelltexts.
> Bitte zusätzlich sichern (z. B. Google Drive / iCloud).

### Wie sicher ist das Passwort?
Die Seite ist mit AES-256 verschlüsselt; ohne Passwort ist der Inhalt nicht lesbar.
Weil ein Familienname leicht zu erraten ist, schützt das gut gegen Zufallsbesucher, aber nicht gegen jemanden, der euch kennt.
Ein Passwort ändern = einfach neu bauen und hochladen.
„Auf diesem Gerät merken“ speichert den Schlüssel im Browser des Gastes.

---

## Inhalte ändern

Alle Texte stehen in `site/index.html`. Jede Seite ist ein `<section class="page" data-page="…">`:
`tag`, `anreise`, `unterkunft`, `guide`, `inspiration`, `umfrage` (Startkarte: `data-page="start"`).
Die Adressen lauten `…/#/tag`, `…/#/anreise` usw. – Zurück-Button und Teilen einzelner Seiten funktionieren.

### Musik
Startet sanft, sobald der Gast die Schleife wegwischt; unten rechts ist ein Knopf zum Ein-/Ausschalten.
Andere Musik: Datei in `site/assets/` legen und in `config.js` bei `MUSIC` eintragen. `MUSIC: ""` = keine Musik.
Auf iPhones lässt sich die Lautstärke nicht per Webseite regeln – dort spielt die Musik mit der Gerätelautstärke.

Offene Punkte:
- **Taichis Tipp** – Abschnitt `#guide`, Kasten `class="taichi"`.
- **Fukuzushi** – verlinkt aktuell eine Google-Maps-Suche. Für einen genauen Link in `index.html` die Adresse bei „Fukuzushi“ ersetzen.
- **Shooting-Spots** – die zwei Google-Maps-Links bitte einmal anklicken und prüfen, ob sie zur richtigen Station gehören (Taikodani Inari / Hori Gardens).
- **Uhrzeit Treffpunkt Yamaguchi** – Abschnitt `#anreise`, Kasten `class="meet"`.
- **Google Sheet:** Falls ihr das Sheet schon vor diesem Update eingerichtet habt: `Code.gs` neu einfügen und eine neue Version bereitstellen (neue Spalte „Personen“). Die Spalten in der ersten Zeile ggf. anpassen.
- Fahrzeiten und Einreiseregeln vor dem Versand noch einmal prüfen.

Farben & Schriften: oben in `site/styles.css` (`:root`).
