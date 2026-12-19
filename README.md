# UmfrageWerk — Formular-, Umfrage- & Checklisten-Builder

Eine vollständig im Browser laufende, serverlose **Single-File-HTML-Anwendung** zum Erstellen, Teilen und Auswerten von Formularen, Umfragen und Checklisten — ohne Cloud-Zwang, ohne Tracking und ohne externe Abhängigkeiten.

## In einer Minute ausprobieren
1. `index.html` direkt im Browser öffnen (Doppelklick oder über statisches Hosting wie GitHub Pages).
2. Die vorinstallierte Beispiel-Umfrage (**„Team-Retrospektive & Arbeitszufriedenheit Q4“**) im **Builder** anpassen oder neue Felder hinzufügen.
3. Auf **Live-Umfrage** wechseln (Karten-Modus oder klassische Ansicht) und eine Antwort abschicken.
4. Im Tab **Auswertung** die sofort aktualisierten SVG-Diagramme (Balken- & Donut-Charts) und die Antworttabelle prüfen oder als CSV/JSON exportieren.

## Funktionsumfang
- **Visueller Formular-Builder:** Drag-&-Drop-Sortierung sowie Hoch-/Runter-Tasten, Duplizieren, Pflichtfeld-Option, Hilfetexte.
- **8 Feldtypen:** Kurztext, Langtext, Einfachauswahl, Mehrfachauswahl, Sterne-Bewertung (1–5), Skala (1–10), Datum und Kontrollkästchen/Checkliste.
- **Bedingte Logik (Conditional Logic):** Fragen dynamisch nur einblenden, wenn eine vorherige Antwort einer Bedingung entspricht.
- **Live-Umfrage-Modus:** Wahlweise **Karten-Modus** (Schritt-für-Schritt mit Fortschrittsbalken) oder **klassische Ansicht** (alle Fragen untereinander).
- **Teilbare Umfrage-Links (`location.hash`):** Komprimiert die komplette Formular-Definition per nativer `CompressionStream('gzip')`-API in den URL-Hash — öffnet bei Empfängern direkt den Ausfüll-Modus, ohne dass Daten über einen Server laufen.
- **Live-Auswertung:** KPI-Karten, automatisch gerenderte SVG-Balken- und Donut-Diagramme, durchsuchbare Antworttabelle, CSV- und JSON-Export.
- **4-Schichten-Kollaboration:** Multi-Tab-Sync via `BroadcastChannel`, natives WebRTC DataChannel P2P (Copy/Paste-SDP, optionaler STUN/TURN), URL-Hash-Snapshot und zerstörungsfreier JSON-Merge.
- **Offline-Persistenz & Druck:** Speicherung in `IndexedDB` (mit `localStorage`-Fallback) sowie saubere `@media print`-Ansicht.

## Abgedeckte Top-100-Business-Kategorien
- Online-Formular-Builder & Lead-Erfassung
- Mitarbeiter- & Kundenumfragen (NPS/CSAT)
- Interaktive Checklisten & Audit-Bögen
- Veranstaltungs- & Feedback-Formulare

## Datenschutz & Lizenz
Alle Daten verbleiben lokal im Browser (`IndexedDB`). Keine externen Skripte, keine CDNs, kein Referrer (`<meta name="referrer" content="no-referrer">`).  
Veröffentlicht unter der **MIT-Lizenz** (siehe `LICENSE`).
