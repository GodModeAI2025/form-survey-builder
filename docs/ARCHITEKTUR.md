# Architektur-Dokumentation — UmfrageWerk

## Überblick
`index.html` bündelt HTML5-Struktur, CSS3-Designsystem und modulares Vanilla-ES6-JavaScript in einer einzigen, direkt lauffähigen Datei.

## Module (logische Trennung im Script)
1. **Storage Layer (`Store`)**: Asynchrone `IndexedDB`-Schnittstelle mit automatischem Fallback auf `localStorage`, falls der Browser im privaten Modus `IndexedDB` einschränkt.
2. **Domain & Logic Engine**: Evaluierung bedingter Sichtbarkeitsregeln (`isFieldVisible`), Formular-Validierung, Vorlagen-Generator.
3. **UI Renderer**:
   - `renderBuilder()`: Zwei-Spalten-Editor (Feldliste mit Drag-&-Drop + Eigenschafts-Inspektor).
   - `renderLiveSurvey()`: Umschaltbar zwischen Karten-Modus und klassischer Ansicht.
   - `renderAnalytics()`: Berechnung von Verteilungen, Mittelwerten und Ausgabe als sauberes Inline-SVG.
4. **Compression & Hash Sharing**: Nutzt `CompressionStream('gzip')` / `DecompressionStream('gzip')` (mit Base64URL-Fallback für ältere Umgebungen) für `#form=` und `#snapshot=` Links.
5. **Collaboration Engine**:
   - `BroadcastChannel('form-survey-builder-sync')` für verzögerungsfreie Multi-Tab-Updates.
   - Natives `RTCPeerConnection` + `RTCDataChannel` mit konfigurierbaren ICE-Servern und Copy/Paste-SDP-Handshake zum Live-Einsammeln von Antworten.
   - Zerstörungsfreier Merge über eindeutige UUIDs (`id`) und Zeitstempel.

## Unterbrechung während des Speicherns

Noch vor der asynchronen Übergabe speichert `pendingEdit` die letzte angenommene Änderung samt Ausgangsstand in einem eigenen Eintrag von `localStorage`. Jeder Tab verwendet eine zufällige Kennung unter `form-survey-builder:pending:v1:`. Eine neuere Änderung ersetzt in demselben Tab die vorherige. Nach erfolgreicher Übergabe wird nur die zugehörige Zwischenkopie entfernt. Eine gesperrte oder volle Ablage führt zu einem sichtbaren Hinweis. Die Kopie ist wie die regulären Anwendungsdaten im vertrauenswürdigen Browserprofil lesbar.

Beim Start berücksichtigt die App nur verwaiste Einträge. Sie prüft den Besitz per Web Lock oder verwendet ohne diese API einen Zeitabstand von 30 Sekunden. Bereits vorhandene identische Daten brauchen keine erneute Übernahme. Für die automatische Wiederherstellung müssen geladener Stand, Ausgangsstand und aktuelle Daten innerhalb der IndexedDB-Schreibtransaktion übereinstimmen. Sonst bleibt der gespeicherte Stand bestehen und die Zwischenkopie kann als JSON gesichert werden. Die App verspricht keine Wiederherstellung vor dem Auslösen der Speicherlogik, bei Speichermangel oder nach Löschen der Website-Daten.
