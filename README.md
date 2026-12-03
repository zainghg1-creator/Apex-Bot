# Apex Bot

Apex ist ein Discord-Bot mit einer Weboberfläche zur Serververwaltung.

## Schnellstart

### Web-Dashboard (Node.js 24)

1. Node.js 24 installieren.
2. Abhängigkeiten installieren: `npm install`
3. `.env.example` nach `.env` kopieren und die Werte eintragen.
4. Entwicklungsserver starten: `npm run dev`

Für einen normalen Start: `npm start`.

### Discord-Bot (Python)

1. Python und eine virtuelle Umgebung installieren.
2. Abhängigkeiten installieren: `python -m pip install -r requirements.txt`
3. Die Bot- und Datenbankwerte in `.env` setzen.
4. Den Bot mit `python main.py` starten.

**Sicherheit:** `.env.example` enthält ausschließlich Platzhalter. Trage echte Tokens, Datenbank-URLs und Sitzungsschlüssel nur in deine lokale `.env` oder die Umgebungsvariablen des Hosters ein. Committe niemals echte Geheimnisse. Für `NODE_ENV=production` muss `SESSION_SECRET` gesetzt sein und mindestens 32 Zeichen lang sein. Das Dashboard wird lokal und auf Vercel über den Server-Handler ausgeliefert; interne Quell-, Konfigurations- und Dokumentationsdateien werden nicht als öffentliche statische Dateien ausgeliefert. Schreibende API-Anfragen benötigen außerdem eine passende Origin-Angabe. Discord-OAuth-Tokens werden verschlüsselt in der Cookie-Session abgelegt; der OAuth-Callback prüft einen zufälligen State-Wert gegen Login-CSRF.

## Automatische Prüfungen

- `npm run check` prüft JavaScript-Syntax, HTML-/CSS-Assets, geschützte Routen und führt alle Tests aus.
- `npm test` entdeckt Testdateien rekursiv unter `tests/`; neue Unterordner werden automatisch berücksichtigt.
- Die Tests prüfen unter anderem Sicherheits-Middleware, OAuth-State und Token-Verschlüsselung.
- `python -m py_compile main.py` prüft die Python-Syntax.
- GitHub Actions führt die Prüfungen bei Pull Requests und Pushes auf `main` aus.

Die automatischen Prüfungen ersetzen keine Live-Tests mit Discord, MongoDB, OAuth oder der Hosting-Umgebung.

## Projektstruktur

- `backend/middleware/`: Request- und Sicherheits-Middleware.
- `backend/oauth/`: OAuth-State und Verschlüsselung von Sitzungstokens.
- `bot/`: vorbereitete Bereiche für die spätere fachliche Aufteilung des Python-Discord-Bots.
- `frontend/`: vorbereitete Zielstruktur für Stylesheets und Browser-JavaScript; aktive Asset-Pfade bleiben bis zur sicheren Hosting-Umstellung im Projektstamm.
- `tests/backend/`: nach Backend-Bereichen sortierte Regressionstests.
- `docs/`: Projekt- und Architektur-Dokumentation.
- `konfiguration/`: Hinweise zur sicheren Konfiguration, keine echten Geheimnisse.

Die Webserver-Imports nutzen bereits die neuen Backend-Pfade. Die alten Dateien im Stamm bleiben vorerst als kompatible Einstiegspunkte erhalten.

## Wichtige Dateien

| Datei | Aufgabe |
| --- | --- |
| `main.py` | Discord-Bot: Ereignisse, Befehle, Interaktionen und Hintergrundaufgaben |
| `server-secure.js` | Sicherer Einstiegspunkt für den Webserver |
| `server.js` | Express-Server, Anmeldung, API und Datenbankzugriff |
| `backend/middleware/security-middleware.js` | Sicherheitsprüfungen für Dashboard-API-Aufrufe |
| `backend/oauth/session-token.js` | Verschlüsselt OAuth-Tokens für die Cookie-Session |
| `backend/oauth/oauth-state.js` | Erzeugt und prüft den OAuth-State-Wert |
| `dashboard.html`, `dashboard.css`, `dashboard.js` | Server-Dashboard |
| `index.html`, `startseite.css`, `startseite.js` | Öffentliche Startseite |
| `scripts/pruefe-assets.js` | Asset-, Import- und Routenprüfungen |
| `scripts/lauf-tests.js` | Rekursive Erkennung und Ausführung der Tests |
| `requirements.txt`, `package.json` | Python- und Node.js-Abhängigkeiten |
| `vercel.json` | Vercel-Builds und Weiterleitungen |

## Wartung

- Änderungen zuerst auf einem separaten Branch testen, nicht direkt auf `main`.
- Nach Änderungen an Login, Berechtigungen oder Datenbankzugriff auch die Sicherheitsprüfungen kontrollieren.
- Nach Änderungen am Dashboard Anmeldung, Serverauswahl, Speichern der Module und Fehlerzustände manuell testen.
- Die Python-Botdatei ist noch groß. Die Aufteilung in echte Discord-Cogs sollte schrittweise erfolgen, damit Datenbankzugriffe, Interaktionen und Hintergrundaufgaben zuverlässig bleiben.
