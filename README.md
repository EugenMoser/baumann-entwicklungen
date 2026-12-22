# baumann-entwicklungen.de

Unternehmenswebsite der Tilo Baumann Spritzgussteile e.K. – gebaut mit **Next.js 13** als statischer Export, gehostet auf einem Apache-Server (IONOS/1&1).

---

## Tech-Stack

| Bereich | Technologie |
|---|---|
| Framework | Next.js 13 (React 18) |
| Styling | MUI (Material UI v5), Emotion, Styled Components |
| Icons | MUI Icons, MDI (Material Design Icons), React Icons |
| Produktdaten | `data/products.json` – nur zur Build-Zeit gelesen, siehe unten |
| Tests | Jest + Testing Library |
| Deployment | Statischer Export → Apache (IONOS) |
| Sitemap | next-sitemap + custom Image-Sitemap-Script |

---

## Projektstruktur

```
├── pages/                  # Next.js Seiten (Routing)
│   ├── index.js            # Startseite
│   ├── products/           # Produktkategorien & Detailseiten
│   ├── quality.js          # Qualitätsseite
│   ├── imprint.js          # Impressum
│   ├── privacy.js          # Datenschutz
│   ├── 404.js              # Fehlerseite
│   └── api/                # API-Route (derzeit ohne Funktion: `output: "export"` sperrt API-Routen)
├── components/             # Wiederverwendbare UI-Komponenten
│   ├── Articles/           # Artikelliste / Produktartikel
│   ├── ColorButtons/       # Farbauswahl-Buttons
│   ├── ContactModal/       # Kontaktformular-Modal
│   ├── Footer/             # Seitenfuß
│   ├── Header/             # Seitenkopf
│   ├── Layout/             # Seitenlayout-Wrapper
│   ├── Navbar/             # Navigation
│   ├── Product/            # Produktkarte/-ansicht
│   ├── ProductList/        # Produktliste
│   ├── Searchbar/          # Suchleiste
│   ├── ShowSelection/      # Auswahl anzeigen / Anfrage per E-Mail
│   └── Style/              # Globale Styles, Theme
├── data/                   # Produktdaten (products.json) und Datentest
├── helpers/                # Hilfsfunktionen & Services
│   ├── constants.js        # Globale Konstanten
│   ├── hooks.js            # Custom React Hooks
│   ├── products.js         # Zugriff auf data/products.json
│   ├── services.js         # Allgemeine Services
│   └── strings.js          # Textkonstanten / i18n-Strings
├── public/                 # Statische Assets (werden direkt ausgeliefert)
│   ├── .htaccess           # Apache-Konfiguration für den statischen Export
│   ├── fonts/
│   ├── images/
│   └── certificates/
├── scripts/                # Build-Hilfsskripte
│   ├── generate-image-sitemap.js
│   ├── submit-indexnow.js  # nach dem Upload: npm run indexnow
│   └── update-lastmod.js
├── next.config.js          # Next.js-Konfiguration
├── next-sitemap.config.js  # Sitemap-Konfiguration
└── out/                    # Statischer Build-Output (wird deployed)
```

---

## Lokale Entwicklung

### Voraussetzungen

- Node.js ≥ 16
- npm

### Installation

```bash
npm install
```

### Produktdaten

Alle Produkte, Artikel und Farben stehen in `data/products.json`. `getStaticPaths`
und `getStaticProps` lesen die Datei beim Build über `helpers/products.js` und
backen das Ergebnis in statisches HTML. Eine Datenbank oder Umgebungsvariablen
braucht das Projekt nicht.

`npm run build` startet zuerst die Tests und bricht bei Fehlern ab. `data/products.test.js`
prüft Pflichtfelder, eindeutige IDs, vorhandene Bilder und überflüssige Leerzeichen.

### Entwicklungsserver starten

```bash
npm run dev
```

Die App läuft unter `http://localhost:3000`.

---

## Build & Deployment

### Produktions-Build erstellen

```bash
npm run build
```

Dieser Befehl führt zuerst die Tests aus (`prebuild`), danach folgende Schritte:
1. `next build` – kompiliert die App und erzeugt durch `output: "export"` in
   `next.config.js` direkt den statischen HTML/CSS/JS-Export im Ordner `out/`
2. `node scripts/update-lastmod.js` – pflegt die Änderungsdaten je Seite in `sitemap-lastmod.json`
3. `next-sitemap` – generiert `sitemap.xml` und `robots.txt` in `out/`
4. `node scripts/generate-image-sitemap.js` – erstellt zusätzlich `sitemap-images.xml`

### Deployment

Den Inhalt des `out/`-Verzeichnisses per FTP/SFTP auf den IONOS-Webspace hochladen. Die `public/.htaccess` wird automatisch mit ins `out/`-Verzeichnis kopiert (Next.js kopiert alles aus `public/` in den Export-Output).

Nach dem Upload `npm run indexnow` ausführen. Das Skript meldet die Seiten mit dem neuesten Änderungsdatum an Bing und andere IndexNow-Suchmaschinen (Google nimmt nicht teil). Lagen mehrere Builds zwischen zwei Uploads, das Datum des letzten Uploads angeben: `npm run indexnow -- 2026-12-22`. `sitemap-lastmod.json` aus dem Build committen, der live gegangen ist.

### Vorschau für den Kunden (Coolify)

`preview/Dockerfile` baut die Website und liefert sie mit nginx aus. In Coolify: Build Pack **Dockerfile**, Base Directory `/`, Dockerfile Location `/preview/Dockerfile`, Port `80`. Die Vorschau sendet `X-Robots-Tag: noindex`, damit sie nicht bei Google erscheint. Die `.htaccess` wirkt dort nicht, Weiterleitungen alter Adressen gibt es also nur live.

---

## Apache-Konfiguration (.htaccess)

### `public/.htaccess` (wird mit deployed → `out/.htaccess`)

Diese Datei liegt in `public/` und landet dadurch automatisch im `out/`-Verzeichnis (dem eigentlichen Webroot). Sie ist die Haupt-Serverkonfiguration und enthält folgende Bereiche:

#### 1. Weiterleitungen

Jede Variante einer Adresse führt mit genau einem 301 auf `https://www.…` ohne `.html` und ohne Slash am Ende:

| Block | Beschreibung |
|---|---|
| Aliasse | `/impressum`, `/kontakt`, `/datenschutz`, `/qualitaet`, `/products` |
| Alte Website | Adressen der Vorgänger-Website (`/Moebel/M_….html`) auf die heutigen Produktseiten |
| Regel 1–2 | ohne `www` und `http` → `https://www.…` |
| Regel 3–5 | `index.html`, `.html` und Slash am Ende entfernen |

IONOS terminiert SSL am Load Balancer, daher ist `%{HTTPS}` serverseitig immer `off`. Die Weiterleitung prüft zusätzlich `X-Forwarded-Proto`, um eine Schleife zu vermeiden.

#### 2. Statisches Next.js-Export-Routing (Regeln 6–7)

Da kein Node.js-Server läuft, liefert Apache für `/seite` intern `seite.html` aus. `DirectorySlash Off` verhindert eine Schleife mit Regel 5.

> **Keine `Options`-Zeile ergänzen** (auch nicht `Options -MultiViews`): Erlaubt IONOS das nicht, antwortet die ganze Website mit HTTP 500.

#### 3. Komprimierung (gzip)

`mod_deflate` komprimiert HTML, CSS, JavaScript, JSON, XML, Text und SVG.

#### 4. Browser-Caching

| Ressourcentyp | Cache-Dauer | Begründung |
|---|---|---|
| Fonts, JS, CSS | 1 Jahr (`immutable`) | Next.js versieht diese Dateien mit Content-Hash im Dateinamen |
| Bilder | 1 Tag + `stale-while-revalidate` | Selten geändert, aber keine Hash-basierten Namen |
| HTML | Kein Cache (`no-cache`) | Damit Inhaltsänderungen sofort sichtbar sind |

---

## Tests

```bash
npm test            # Einmalig ausführen
npm run test:watch  # Im Watch-Modus
```

---

## Linting & Formatierung

```bash
npm run lint        # ESLint
npm run prettier    # Prettier (formatiert alle Dateien)
```

---

## Sitemap

Die Website verwendet zwei Sitemaps:

- `sitemap.xml` – alle regulären Seiten (generiert durch `next-sitemap`)
- `sitemap-images.xml` – Bild-Sitemap für Google Bilder (generiert durch `scripts/generate-image-sitemap.js`)

Beide werden beim `npm run build` erzeugt und landen im `out/`-Verzeichnis. Die `robots.txt` verweist automatisch auf beide.

**Prioritäten in `sitemap.xml`:**

| URL-Muster | Priorität | Änderungsfrequenz |
|---|---|---|
| `/` (Startseite) | `1.0` | wöchentlich |
| `/products/[kategorie]` | `0.8` | wöchentlich |
| `/products/[kategorie]/[produkt]` | `0.9` | monatlich |
| Alle anderen Seiten | `0.7` | wöchentlich |
