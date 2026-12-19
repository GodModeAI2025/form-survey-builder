# Test- & Verifikationsplan — UmfrageWerk

## 1. Statische Prüfungen
- [x] Alle 9 Projektdateien vorhanden (`README.md`, `LICENSE`, `spec-kit/*`, `docs/*`, `index.html`).
- [x] JavaScript-Syntaxprüfung via `new Function(script)` fehlerfrei.
- [x] Null externe `http://`/`https://` `<script>`- oder `<link>`-Referenzen.

## 2. Funktionale Akzeptanztests
- **Builder:** Neues Feld vom Typ „Sterne-Bewertung“ anlegen, nach oben verschieben, Pflichtfeld aktivieren → bleibt nach Reload erhalten.
- **Conditional Logic:** Regel „Anzeigen, wenn Gesamtzufriedenheit <= 3“ definieren → Feld erscheint im Live-Modus erst bei Bewertung 1–3.
- **Live-Modus:** Antwort im Karten-Modus absenden → erscheint sofort im Auswertungs-Tab und erhöht den Zähler.
- **Hash-Link:** „Umfrage-Link kopieren“ generiert `#form=...` → Öffnen in neuem Tab lädt exakt dieses Formular im Ausfüll-Modus.
- **Kollaboration:** Zweiten Tab öffnen → Änderung im ersten Tab aktualisiert den zweiten Tab per `BroadcastChannel`.
- **Export/Merge:** JSON exportieren, Eintrag löschen, per „Merge“ wieder einspielen → gelöschter Eintrag wird ohne Duplikate ergänzt.
- **Druck:** `Strg+P` zeigt sauberes Layout ohne Steuerungs-Buttons.
