# Technischer Umsetzungsplan — UmfrageWerk

## Phase 1: Design-System & Grundstruktur
- Implementierung des GodModeAI2025 House Design Systems mit CSS Custom Properties, responsiven Breakpoints und `@media print`.
- Topbar mit Ansichts-Tabs (*Builder*, *Live-Umfrage*, *Auswertung*) und Aktionen (*Kollaboration*, *Import/Export*, *Vorlagen*).

## Phase 2: Persistenz & Zustandsverwaltung
- `IndexedDB`-Wrapper (`umfragewerk-db`, Object Store `state`) mit transparentem `localStorage`-Fallback.
- Realistische deutsche Beispieldaten inkl. 6 vorbefüllten Antworten und 3 Schnellvorlagen.

## Phase 3: Builder, Conditional Logic & Live-Modus
- Drag-&-Drop-Feldliste, Detail-Editor für alle 8 Feldtypen, Regel-Editor für bedingte Logik.
- Dualer Live-Umfrage-Modus (Karten-Ansicht mit Fortschritt & klassische Ansicht) mit Echtzeit-Validierung.

## Phase 4: Auswertung, Export & 4-Schichten-Kollaboration
- Reiner SVG-Chart-Renderer (Balken- und Donut-Diagramme) ohne Fremdbibliotheken.
- RFC-4180-konformer CSV-Export, JSON-Vollbackup, zerstörungsfreier UUID-Merge.
- `BroadcastChannel`, natives WebRTC DataChannel P2P (SDP-Copy/Paste + STUN/TURN) und gzip-komprimierter `location.hash`-Link.
