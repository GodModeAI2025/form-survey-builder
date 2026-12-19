# Produkt-Spezifikation — UmfrageWerk

## 1. Zielsetzung
Bereitstellung eines produktiven, sofort nutzbaren Formular-, Umfrage- und Checklisten-Builders im Browser, der Erstellen, Verteilen, Ausfüllen und Auswerten ohne Backend ermöglicht.

## 2. Kernfunktionen & User Stories
- **US-01 Formular-Erstellung:** Als Redakteur kann ich Felder aller 8 Typen hinzufügen, bearbeiten, per Drag-&-Drop oder Buttons sortieren, duplizieren und löschen.
- **US-02 Bedingte Logik:** Als Redakteur kann ich für jedes Feld eine Sichtbarkeitsregel („Anzeigen, wenn Feld X gleich/enthält Wert Y“) definieren.
- **US-03 Live-Umfrage:** Als Teilnehmer kann ich ein Formular entweder im fokussierten Karten-Modus oder in der klassischen Komplettansicht ausfüllen und absenden.
- **US-04 Offline-Link-Teilen:** Als Organisator kann ich einen komprimierten `location.hash`-Link generieren, der beim Öffnen sofort das jeweilige Formular im Ausfüll-Modus lädt.
- **US-05 Live-Auswertung:** Als Analyst sehe ich KPI-Kennzahlen, SVG-Diagramme (Balken & Donut) je Frage sowie eine filterbare Antworttabelle und kann Ergebnisse als CSV oder JSON exportieren.
- **US-06 Serverlose Kollaboration:** Als Team können wir Antworten über `BroadcastChannel` (mehrere Tabs), WebRTC DataChannel P2P oder JSON-Merge zusammenführen.

## 3. Datenmodell
- `FormDoc`: `{ id, title, description, updatedAt, fields: Field[] }`
- `Field`: `{ id, type, label, help, required, options?: string[], condition?: { fieldId, operator, value } }`
- `ResponseDoc`: `{ id, formId, submittedAt, respondent, answers: Record<string, any> }`

## 4. Nicht-Ziele
- Kein zentraler Cloud-Server, keine Nutzerkonten, keine externe Datenbank.
