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
