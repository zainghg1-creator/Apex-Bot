# Dateiübersicht und Wartung

## Struktur

- `backend/middleware/`: produktiv eingebundene Express-Middleware.
- `backend/oauth/`: OAuth-State-Prüfung und Token-Verschlüsselung.
- `tests/backend/middleware/`: Tests für Request-Schutz, Origin-Prüfung und Adminrechte.
- `tests/backend/oauth/`: Tests für OAuth-State und verschlüsselte Session-Tokens.
- `scripts/lauf-tests.js`: findet Tests rekursiv; neue Test-Unterordner benötigen keine Änderung an `package.json`.
- `bot/cogs/`, `bot/dienste/`, `bot/datenbank/`: vorbereitete Bereiche für eine spätere Aufteilung des Python-Bots.
- `frontend/css/`, `frontend/js/`: Zielordner für Web-Assets. Aktive Asset-Dateien bleiben vorerst an ihren bisherigen Pfaden, bis Hosting- und Asset-Referenzen gemeinsam umgestellt werden.
- `konfiguration/`: Dokumentation zur sicheren Konfiguration; niemals Geheimnisse dort ablegen.
- `docs/architektur/`: Architektur- und Migrationsdokumentation.

## Weboberfläche

- `index.html`, `startseite.css`, `startseite.js`: öffentliche Startseite.
- `dashboard.html`, `dashboard.css`, `dashboard-inline.js`, `dashboard.js`: Server-Dashboard.
- `style.css`: vorhandene weitere Styles; vor Änderungen zuerst Referenzen prüfen.

## Backend

- `server-secure.js`: validiert die Umgebung und lädt den Server.
- `server.js`: Express-Routen, Discord-Anmeldung und MongoDB; schützt Dashboard-Routen und sperrt interne Dateien vor dem Static-Server.
- `backend/middleware/security-middleware.js`: Sicherheits-Header, Rate-Limits, Origin- und Berechtigungsprüfungen.
- `backend/oauth/session-token.js`: AES-256-GCM-Verschlüsselung der OAuth-Tokens.
- `backend/oauth/oauth-state.js`: sichere Erzeugung und Prüfung des OAuth-State-Werts.
- `security-middleware.js`, `session-token.js`, `oauth-state.js`: Kompatibilitätsdateien für ältere Imports.
- `main.py`: Python-Discord-Bot; noch nicht in Cogs zerlegt.

## Sicherheit und Deployment

- `/dashboard` und `/dashboard.html` müssen durch `server-secure.js` laufen, damit der Login-Check greift.
- Der Static-Server darf keine Backend-Quellen, Konfigurationsdateien oder Ordner wie `docs/`, `scripts/` und `tests/` ausliefern.
- Auf Vercel müssen interne Pfade vor der allgemeinen Static-Route zum Server-Handler geleitet werden.
- Nach Änderungen an `vercel.json` oder der Express-Middleware-Reihenfolge `npm run check` ausführen.

## Vor dem Veröffentlichen

1. `npm install` und `npm start` lokal prüfen.
2. Den Bot in einer virtuellen Umgebung mit den Paketen aus `requirements.txt` starten.
3. Discord-Login, Berechtigungen, Dashboard-Speichern, Ticket-Interaktionen und Bot-Start manuell testen.
4. Niemals echte Tokens oder eine produktive Datenbank-URL in Git speichern.

## Noch ausstehende Architekturarbeiten

Die Python-Botdatei sollte in fachliche Discord-Cogs aufgeteilt werden, zum Beispiel Tickets, Bewerbungen, Teamverwaltung, Schichten und Minispiele. Vorher müssen gemeinsame Datenbank- und Konfigurationsschnittstellen definiert und die Interaktionen mit Laufzeittests abgesichert werden. Ein blindes Verschieben von Funktionen könnte bestehende Abläufe beschädigen.

Die Frontend-Dateien können in `frontend/` verschoben werden, sobald lokale Express-Auslieferung, Vercel-Builds, Rewrite-Regeln und Asset-Referenzen in einem gemeinsamen Schritt angepasst und getestet werden.
