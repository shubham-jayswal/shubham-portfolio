# Portfolio-Umbau: Bericht (05.11.2026)

Branch `portfolio-fallstudien`, nichts gepusht, nichts veröffentlicht. `npm run build` und `npm run lint` laufen ohne Fehler. Screenshots: `screenshots/desktop.png` (1280 px) und `screenshots/mobile-375.png` (375 px); kein horizontaler Überlauf, keine Konsolenfehler, Live-Demo per Klick getestet.

## Geändert
- 57 Register-Einträge und Filterleiste entfernt. Statt dessen sieben Fallstudien mit Problem, Methode, Ergebnis und Abbildung: IMU-Filter, PID mit Totzeit (plus Live-Demo), CartPole mit Wind (plus Q-Learning-Lernkurve), CAD-to-Quote, AquaRevier, Bachelorarbeit (Methodenillustration), Job-Shop-Scheduling (FT06-Illustration).
- Kompakte Liste „Weitere Repositories“ (4 Links, keine Testbehauptungen).
- Entfernt: „100 % bestandene Tests“, „Keine erfundenen Erfolge“, „Geprüfte Nachweise“, Badges „VERIFIED CODE“, alte Testzahlen (14/14, 18/18), unbelegte Technologien (SciPy, Simulink, CI, REST-APIs).
- Neu gebaut, weil die Arbeit vorher nicht zeigbar war:
  - **Q-Learning auf WindCartPole** (`figures/make_figures2.py`): echte Lernkurve statt nur einer handgeschriebenen Regel.
  - **Live-PID-Demo** (`src/pidSim.js`, `src/PidDemo.jsx`): Schieberegler für Totzeit, Kp, Ki, Kd im Browser. JS-Nachbau von `pid.py`, gegen Python in vier Fällen (3.000 Schritte) bitgleich (`node figures/check_pid_js.mjs`, Abweichung 0).
  - **CAD-Beispielblech**: eigene DXF-Datei (`figures/sample_plate.dxf`) durch den echten Analyzer des CAD-Projekts geschickt.
  - **Bayes-Illustration** und **FT06-Gantt** (CP-SAT).
- URL-Basis `/shubham-portfolio/` unverändert.

## Belegt
| Angabe | Quelle |
|---|---|
| IMU 18, PID 42, CartPole 33 Tests bestanden | `pytest` in frischen Klonen am 05.11.2026, deckt sich mit BEWERBER_FAKTEN.md |
| IMU-RMSE 4,06 / 1,83 / 1,86 / 0,68° | `make_figures.py`, `metrics.json`; synthetisches Signal; Kalman-Q und Tiefpass-α per Raster eingestellt |
| PID Überschwingen 56/39/28 %, Ausregelzeit 1,9/3,0/4,6 s | gleicher Lauf; Live-Demo zeigt für die Voreinstellungen dieselben Werte |
| CartPole Regel 500 → 432 Schritte, Zufall 20 bis 23 | `metrics.json`, 30 Episoden je Windstärke |
| Q-Learning: greedy-Eval 500 (Wind 0), ca. 300 (Wind 5), Kurve instabil | `metrics2.json`, ein Seed, 3.000 Episoden |
| CAD: 510,8 mm Schnittlänge, 3 Bohrungen, 58,3 g | Analyzer-Lauf; Schnittlänge von Hand nachgerechnet 510,80 mm |
| FT06 Makespan 55, OPTIMAL | CP-SAT-Lauf; entspricht dem bekannten Optimum der Instanz |
| Bayes: Median 99 h, 90-%-Intervall 89–112 h | synthetische Daten, `metrics2.json` |
| AquaRevier 3.746 / 101 / 60 / 46 Objekte | BEWERBER_FAKTEN.md (Selbstangabe) |
| Job-Shop 4.608 Läufe, Bachelorarbeit Note 2,0, CAD-to-Quote in Arbeit | BEWERBER_FAKTEN.md |

## Einschränkungen und offen
- Das Q-Learning-Skript und die Plot-Skripte liegen im Portfolio-Repo, nicht in den Quell-Repos; die Seite sagt das. Die Q-Learning-Kurve ist instabil (ein Seed); eine Wiederholung mit mehr Seeds und Glättung wäre ein Folgeschritt.
- IMU-Signal ist synthetisch. Bayes-Bild und FT06-Gantt sind Illustrationen, keine Thesis- oder Benchmark-Ergebnisse; das steht jeweils auf der Seite.
- CAD-to-Quote: Stundensätze im Analyzer sind Beispielwerte, nicht an Aufträgen geprüft; Repository nicht öffentlich, keine Verlinkung. Der Analyzer-Checkout (`Projects/Lab/cad_quotation_parser`) hat uncommittete Änderungen; Lauf auf diesem Arbeitsstand.
- AquaRevier: kein Kartenausschnitt, nur ein Balkendiagramm aus Fakten-Zahlen. Ein anonymisierter Kartenausschnitt bräuchte Freigabe des Instituts.
- Job-Shop-Benchmark: Ergebnisse (v3-Hauptlauf) sind intern vorhanden, werden aber nicht gezeigt, solange die Auswertung nicht abgeschlossen ist; kein Überlegenheitsergebnis.
- Beschreibung der Bachelorarbeit („Prüfstandsmessungen mit Verschleißmodell verknüpft“) aus dem Titel abgeleitet; bitte gegenlesen.
- Im Repo-Root liegen öffentlich sichtbare Dateien (`aachen_outreach_plan.md`, `freelance_contract_template.md`, `100_discovery_questions.md` u. a.); vor einem Merge entscheiden, ob sie dort bleiben.
- Auf 375 px sind die Plot-Beschriftungen klein, aber lesbar.
- Merge und Veröffentlichung sind Entscheidung des Nutzers.
