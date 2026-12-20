# UmfrageWerk

Nicht mehr sichtbare Antworten entfallen vor der Abgabe. Mehrfachklicks erzeugen keine weitere Antwort. Geteilte Formulare bleiben getrennt vom lokalen Entwurf. Die Sperre gilt pro Abgabe, ohne Identitätsprüfung.

## Bedienung

Die Auswertung gruppiert Antworten nach ursprünglichem Fragenstand und trennt Altbestände ohne belegte Frage. Prüfe neue Eingänge aus abweichenden Formularen vor der Zuordnung. Der Gastlink erlaubt die eigene Abgabe. Eine Teamverbindung zum selben Formular überträgt den Fragenbestand und die erhobenen Antworten. Nur „Nachrichtenkanal offen“ bestätigt eine aufgebaute Direktverbindung. Für ein neues Angebot zuerst die alte Verbindung beenden. Im lokalen Chromium-Test werden die Daten manuell ohne externen STUN-Server ausgetauscht. Titel, Beschreibung, Reihenfolge und einzelne Fragen erhalten eigene Änderungsstände. Widersprüche im Änderungsverlauf auflösen, bevor das Formular weitergegeben wird. Der Formularlink enthält nur den aktuellen Aufbau. Teamabgleich und Vollbackup enthalten auch die Änderungshistorie. Die Bedienung mit Tastatur und kleinen Bildschirmen wird durch angepasste Beschriftungen und Rückmeldungen unterstützt.

Noch nicht zugeordnete Antworten bleiben außerhalb von Auswertung und CSV. Die Schaltflächen nennen den jeweiligen Vorgang. Frage, Feldtyp und Aktionen stehen untereinander. Auch beim Abgleich mit einem zweiten Bearbeiter bleiben die offenen Antworten getrennt.

Sternbewertungen nennen die Skala. Die Verschiebeaktionen nennen die gewählte Frage.

Die Feldliste nennt Duplizieren und Entfernen auch ohne Zeiger. Die zugänglichen Namen enthalten die jeweilige Frage.

Beschriftungen und Gesamtzahlen richten sich nach dem Farbschema. Die Balken liegen unter den Antworten und behalten auf schmalen Bildschirmen lesbare Schrift.

## Browser testen

Wähle oben **Browser testen**. Der Test prüft die lokale Speicherung, die Komprimierung für Formularlinks und die Grafikfunktion für die Auswertung.

Der WebRTC-Test verbindet zwei Endpunkte im selben Browser. Prüfe die Verbindung mit anderen Geräten und Netzwerken vor der gemeinsamen Sitzung separat.

**Bestanden** bedeutet, dass ein kurzer Funktionstest gelungen ist. Bei Einschränkungen findest du neben dem Ergebnis einen Hinweis. Nach einer Änderung der Einstellungen kannst du **Erneut testen** wählen. Die Speicherprobe nutzt eine eigene temporäre Datenbank.

Mit Node.js und Playwright lässt sich der Dialog in Chromium und WebKit über `node tests/browser-check.cjs` prüfen.

## Lokal öffnen

Die Datei `index.html` herunterladen und direkt in einem aktuellen Browser öffnen. Für den Start wird kein Server benötigt. Die Browserdaten hängen vom Profil und vom Speicherort ab. Dateistart und Website können getrennte Bestände haben. Vor einem Browserwechsel wichtige Daten separat sichern.

## Zusammenarbeit

Lokale Tabs und WebRTC sind getrennte Übertragungswege. Für WebRTC werden Verbindungsdaten manuell mit der Gegenstelle ausgetauscht. Je nach Netz sind ICE-Dienste erforderlich. Inhalte von Freigabelinks und Verbindungsdaten nur an die vorgesehenen Personen weitergeben. Das gemeinsame Website-Hosting bietet keine Isolation nach Unterverzeichnis.

## WebMCP nutzen

Wähle oben **WebMCP**. Dort siehst du, ob dein Browser die Werkzeuge dieser App registriert hat. WebMCP ist eine experimentelle Schnittstelle für KI-Assistenten. Die App funktioniert auch ohne sie.

1. Öffne diese Seite in einem Browser mit WebMCP und nutze einen kompatiblen Assistenten für den aktuellen Tab.
2. Wähle **Beispiel kopieren**, schließe die Hilfe und füge den Text beim Assistenten ein. Je nach Anbieter können Anfragen und Ergebnisse verarbeitet werden.
3. Falls **Hier testen** angezeigt wird, kannst du die Leseabfrage direkt im Browser ohne KI-Assistenten ausführen. Die Schaltfläche ruft nur das registrierte Werkzeug dieser Seite auf.

- **Formular und Rücklauf** (`get_survey_summary`) – „Wie viele Felder hat das Formular und wie viele Antworten sind eingegangen?“ Das Werkzeug zählt Formularfelder und eingereichte Antworten. Es liefert keine Antworttexte.

[WebMCP in Chrome testen](https://developer.chrome.com/docs/ai/webmcp?hl=de#local_webmcp) · [WebMCP-Spezifikation](https://webmachinelearning.github.io/webmcp/)

Mit Node.js und Playwright prüft `node tests/webmcp-help.cjs` die Hilfe in Chromium und WebKit. Der Test simuliert die WebMCP-Schnittstellen und die Zwischenablage.

## Prüfung und Lizenz

Siehe [lokale Tests](docs/TESTS.md) und [Lizenz](LICENSE).

## Nach einem Tab-Absturz

Öffne dieselbe Seite im selben Browserprofil. Bei einer lokalen HTML-Datei verwende den bisherigen Speicherort. Wenn beim Absturz ein Speichervorgang ausstand, prüft die App die letzte Zwischenkopie. Passt sie zum gespeicherten Ausgangsstand, übernimmt die App die Änderung automatisch.

Sind inzwischen andere Änderungen gespeichert, bleibt der aktuelle Stand erhalten. Klicke **Zwischenstand als JSON sichern** und vergleiche die Datei mit dem aktuellen Inhalt, bevor du etwas verwirfst. **Hinweis schließen** blendet die Meldung vorübergehend aus. **Zwischenstand verwerfen** löscht die betreffende Kopie erst nach Bestätigung.

Beim Gastgeber zählen auch bereits eingetroffene Antworten. Eine Nachricht, die den Gastgeber vor dem Abbruch nicht erreicht hat, kann nur der Absender erneut übergeben.

Diese Hilfe gilt für Änderungen, die in den Speichervorgang gelangt sind. Offene Dialogentwürfe können verloren gehen. Die Zwischenkopie liegt vorübergehend im lokalen Browserspeicher. Ist dieser voll oder gesperrt, beachte die Warnung. Ohne Web Locks kann nach einem Absturz eine Wartezeit von 30 Sekunden mit erneutem Öffnen nötig sein. Sichere wichtige Daten zusätzlich als Datei. Das Löschen der Browserdaten kann auch die Zwischenkopie entfernen.

## Quellen und Lizenzen

Über **Quellen & Lizenzen** findest du die Lizenztexte auch in der heruntergeladenen HTML-Datei. Das [Quellenverzeichnis](docs/QUELLEN.md) trennt eingebettete Bestandteile, Referenzen, Dienste und Prüfwerkzeuge. Die [Testanleitung](docs/TESTS.md) erklärt die Prüfungen zur Wiederherstellung und zur Offline-Ansicht.
