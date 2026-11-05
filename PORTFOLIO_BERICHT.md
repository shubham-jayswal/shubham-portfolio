# Portfolio-Umbau: Bericht (05.11.2026)

Branch `portfolio-fallstudien`, nichts gepusht, nichts veröffentlicht. `npm run build` und `npm run lint` laufen ohne Fehler. Screenshots: `screenshots/desktop.png` (1280 px), `screenshots/mobile-375.png` (375 px, kein horizontaler Überlauf, keine Konsolenfehler).

## Geändert
- 57 Register-Einträge und Filterleiste entfernt (`archiveData.js`, altes `ProjectArchive.css`). Statt dessen vier Fallstudien mit Problem, Methode, Ergebnis, Abbildung und Quellcode-Link: IMU-Filter, PID mit Totzeit, CartPole mit Wind, AquaRevier (nur Anzahlen).
- „Weitere Arbeiten“ als Textkarten: Job-Shop-Benchmark und CAD-to-Quote (in Arbeit), Bachelorarbeit als Methodenbeschreibung ohne Daten.
- Kompakte Liste „Weitere Repositories“ (4 Links, keine Testbehauptungen).
- Entfernt: „100 % bestandene Tests“, „Keine erfundenen Erfolge“, „Geprüfte Nachweise“, Badges „VERIFIED CODE“, veraltete Testzahlen (14/14, 18/18), unbelegte Technologien (SciPy, ezdxf, Simulink, CI, REST-APIs).
- Abbildungen werden von `figures/make_figures.py` aus den Repo-Klonen erzeugt (Sekunden, lokal, feste Seeds); Kennzahlen in `figures/metrics.json`.
- URL-Basis `/shubham-portfolio/` unverändert (`vite.config.js` nicht angefasst).

## Belegt
| Angabe | Quelle |
|---|---|
| IMU 18, PID 42, CartPole 33 Tests bestanden | `pytest` in frischen Klonen am 05.11.2026 (deckt sich mit BEWERBER_FAKTEN.md, Stand 31.10.) |
| IMU-RMSE 4,06 / 1,83 / 1,86 / 0,68° | `figures/make_figures.py`, synthetisches Signal; Kalman-Q und Tiefpass-α per Raster eingestellt |
| PID Überschwingen 56/39/28 %, Ausregelzeit 1,9/3,0/4,6 s | gleicher Lauf, Repo-Funktion `ziegler_nichols_tuning` |
| CartPole 500 → 432 Schritte (Regel), 20 bis 23 (Zufall) | gleicher Lauf, 30 Episoden je Windstärke |
| AquaRevier 3.746 / 101 / 60 / 46 Objekte | BEWERBER_FAKTEN.md (Selbstangabe, kein Zeugnis) |
| Job-Shop 4.608 Läufe, CAD-to-Quote in Arbeit, Bachelorarbeit Note 2,0 | BEWERBER_FAKTEN.md |

## Einschränkungen und offen
- IMU-Signal ist synthetisch, nicht aus Messdaten. Die CartPole-„Regel“ ist eine handgeschriebene Regel, kein gelernter Agent; das Repo enthält keinen Trainingscode, eine echte Lernkurve fehlt also (so auf der Seite benannt).
- Die Plot-Skripte liegen im Portfolio-Repo, nicht in den drei Quell-Repos; die Seite sagt „mit dem Code der Repositories erzeugt“, das stimmt nur für die verwendeten Module.
- AquaRevier: kein Kartenausschnitt, nur ein Balkendiagramm aus Fakten-Zahlen; es gibt kein öffentliches Repo. Ein anonymisierter Kartenausschnitt bräuchte Freigabe des Instituts.
- Job-Shop-Benchmark ohne Abbildung (kein belegtes Ergebnis). CAD-to-Quote ohne Abbildung.
- Bachelorarbeit-Beschreibung („Prüfstandsmessungen mit Verschleißmodell verknüpft, Unsicherheit aus Posterior“) ist aus dem Titel abgeleitet; bitte vom Nutzer gegenlesen.
- Dateien im Repo-Root (aachen_outreach_plan.md, freelance_contract_template.md, 100_discovery_questions.md u. a.) sind öffentlich im Repo sichtbar und nicht Teil dieser Aufgabe; vor einem Merge prüfen, ob sie dort bleiben sollen.
- Handy-Breite: Plot-Beschriftungen sind klein, aber lesbar; Bilder sind 1280 px breit.
- Merge und Veröffentlichung sind Entscheidung des Nutzers.
