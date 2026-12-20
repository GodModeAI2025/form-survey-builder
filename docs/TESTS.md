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

## Bedingte Antworten und Formularlinks trennen

Nicht mehr sichtbare Antworten entfallen vor der Abgabe. Mehrfachklicks erzeugen keine weitere Antwort. Geteilte Formulare bleiben getrennt vom lokalen Entwurf. Die Sperre gilt pro Abgabe, ohne Identitätsprüfung.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Speicherfehler in UmfrageWerk sichtbar machen

Die Anwendung meldet fehlgeschlagene Schreibvorgänge und weist vor dem Verlassen auf ungesicherte Änderungen hin. Ein Testdouble simuliert die gleichzeitige Verweigerung von IndexedDB und localStorage.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Antworten aus älteren Formularen verlustfrei zuordnen

Die WebMCP-Registrierung beschreibt Eingabe und Ausgabe. Testdoubles prüfen beide API-Profile, Vorrang bei gleichzeitiger Verfügbarkeit und Betrieb ohne Schnittstelle. Löschmarken verhindern das Wiederauftauchen beim Abgleich mit einem älteren Stand. Tabellen lassen sich lokal horizontal bewegen und bekommen ausreichend breite Zellen. Unpassende Antworten werden gesondert abgelegt. Das Original ist als JSON abrufbar.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Antworten in Auswertung und CSV nach Fragenstand trennen

Die Auswertung gruppiert Antworten nach ursprünglichem Fragenstand und trennt Altbestände ohne belegte Frage. Prüfe neue Eingänge aus abweichenden Formularen vor der Zuordnung. Der Gastlink erlaubt die eigene Abgabe. Eine Teamverbindung zum selben Formular überträgt den Fragenbestand und die erhobenen Antworten. Die Bedienung mit Tastatur und kleinen Bildschirmen wird durch angepasste Beschriftungen und Rückmeldungen unterstützt.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Parallele Formularänderungen zusammenführen und Direktverbindung erklären

Die Auswertung gruppiert Antworten nach ursprünglichem Fragenstand und trennt Altbestände ohne belegte Frage. Prüfe neue Eingänge aus abweichenden Formularen vor der Zuordnung. Der Gastlink erlaubt die eigene Abgabe. Eine Teamverbindung zum selben Formular überträgt den Fragenbestand und die erhobenen Antworten. Nur „Nachrichtenkanal offen“ bestätigt eine aufgebaute Direktverbindung. Für ein neues Angebot zuerst die alte Verbindung beenden. Im lokalen Chromium-Test werden die Daten manuell ohne externen STUN-Server ausgetauscht. Titel, Beschreibung, Reihenfolge und einzelne Fragen erhalten eigene Änderungsstände. Widersprüche im Änderungsverlauf auflösen, bevor das Formular weitergegeben wird. Der Formularlink enthält nur den aktuellen Aufbau. Teamabgleich und Vollbackup enthalten auch die Änderungshistorie. Die Bedienung mit Tastatur und kleinen Bildschirmen wird durch angepasste Beschriftungen und Rückmeldungen unterstützt.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Offene Antworten beim Zusammenführen getrennt halten

Noch nicht zugeordnete Antworten bleiben außerhalb von Auswertung und CSV. Die Schaltflächen nennen den jeweiligen Vorgang. Frage, Feldtyp und Aktionen stehen untereinander. Auch beim Abgleich mit einem zweiten Bearbeiter bleiben die offenen Antworten getrennt.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Bewertungen und Verschiebeaktionen präzisieren

Sternbewertungen nennen die Skala. Die Verschiebeaktionen nennen die gewählte Frage.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Aktionen zum Kopieren und Entfernen ausschreiben

Die Feldliste nennt Duplizieren und Entfernen auch ohne Zeiger. Die zugänglichen Namen enthalten die jeweilige Frage.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Balken und Ringe mit lesbaren Legenden anzeigen

Beschriftungen und Gesamtzahlen richten sich nach dem Farbschema. Die Balken liegen unter den Antworten und behalten auf schmalen Bildschirmen lesbare Schrift.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Antwortzeilen und Löschaktionen gemeinsam nummerieren

Jede Antwort hat innerhalb ihrer Fassung eine auch beim Filtern sichtbare Nummer. Der Test prüft die Aktion für Antwort 3 mit Abbruch, Bestätigung und erneutem Öffnen. Keine Antworttexte im Aktionsnamen.

## Lokale Formulare und neue Antworten zwischen Dateitabs abgleichen

Die Prüfung vergleicht den neuen Titel in der zweiten Ansicht und im Export. Der Test öffnet den eigenen Formularlink, reicht eine siebte Antwort ein und prüft Zähler, Inhalt, Export und erneutes Öffnen. Lokal legt der Gast nur seine eigene Antwort für bis zu 30 Sekunden in den Dateieingang. Die Leitung verarbeitet sie mit Versionsprüfung in einer Transaktion. Ohne Empfang bleibt die Übergabe per JSON verfügbar. Beide Browser öffnen die App direkt als Datei und an einem vollständig lokal abgefangenen gemeinsamen HTTPS-Ursprung.

## Wiederherstellung prüfen

Mit Node.js, Playwright und Chromium in einem frischen, isolierten Browserprofil ausführen. `CHROMIUM_PATH` kann auf eine lokale Chrome-Anwendung zeigen. Der Test lädt die echte HTML-Datei über einen abgefangenen Testursprung, betätigt die Bedienelemente, beendet den Renderer über `Page.crash` und öffnet die App in demselben Profil erneut.

```sh
node tests/session-crash.cjs
node tests/session-crash.cjs --webkit
node tests/session-crash.cjs --fallback
node tests/session-crash.cjs --conflict
node tests/session-crash.cjs --conflict --webkit
node tests/guest-crash.cjs chromium
node tests/guest-crash.cjs webkit
```

Geprüft wird die Wiederherstellung für den geänderten Formulartitel. In WebKit wird der Tab geschlossen. Mit der Option `--pages` wird die veröffentlichte Seite abgerufen und mit der lokalen Datei verglichen. `--fallback` simuliert vollen Zwischenspeicher und kontrolliert den Warnhinweis sowie die normale Speicherung. Anschließend wird die Web-Locks-API im Test deaktiviert. Die Prüfung kontrolliert die Wartefrist und versetzt die Zeit ausschließlich für den Wiederanlauf um 31 Sekunden. Im Konflikttest ist der schnelle Nachrichtenaustausch über BroadcastChannel testweise abgeschaltet. Tab A bricht während der Speicherung ab. Tab B speichert einen abweichenden Stand. Beim nächsten Start prüft der Test die aktive Fassung, den separaten JSON-Download der anderen Fassung, Abbruch und Bestätigung beim Verwerfen der Zwischenkopie. Ein zweiter Lauf hält die Datenbank bis zum Absturz in einem neutralen Tab besetzt. So prüft er auch das Zeitfenster vor Abschluss der normalen Speicherung. Der Zusatztest kontrolliert eine eingetroffene Gastantwort im Export der wieder geöffneten Leitung und prüft auf Doppelungen. In WebKit wird für diesen Zusatztest der Tab geschlossen.

## Quellen und Lizenztexte prüfen

Die beiden folgenden Läufe öffnen die Offline-Ansicht mit Touch beziehungsweise Tastatur, vergleichen die aufgeklappten Texte mit den Projektdateien und prüfen Escape, Fokusrückkehr und Linkziel. Das externe Ziel wird lokal abgefangen. Mit `--pages` als letztem Argument prüft der Test die öffentliche Seite und vergleicht die HTML-Datei byteweise.

```sh
node tests/licenses.cjs chromium
node tests/licenses.cjs webkit
```
