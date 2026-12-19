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
