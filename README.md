# Shubham Jayswal · Engineering & Software Portfolio

B.Sc. Maschinenbau, RWTH Aachen (abgeschlossen 2026) · M.Sc. Produktionstechnik (seit 10/2026) · Aachen

Quellcode der Portfolio-Webseite: https://shubham-jayswal.github.io/shubham-portfolio/

## Inhalt der Seite

Sieben Fallstudien mit Problem, Methode, Ergebnis und Abbildung:

| Fallstudie | Quelle | Tests (pytest, frischer Klon, 05.11.2026) |
| --- | --- | --- |
| IMU-Sensorfusion: Kalman, Komplementär, Tiefpass | [mecha-imu-filter](https://github.com/shubham-jayswal/mecha-imu-filter) | 18 bestanden |
| PID-Regelung mit Totzeit, mit Live-Demo im Browser | [pid-controller-simulator](https://github.com/shubham-jayswal/pid-controller-simulator) | 42 bestanden |
| CartPole mit Windstörung, mit Q-Learning-Lernkurve | [rl-cartpole-custom](https://github.com/shubham-jayswal/rl-cartpole-custom) | 33 bestanden |
| CAD-to-Quote: Vorkalkulation aus DXF (in Arbeit) | nicht öffentlich | – |
| AquaRevier: Gewässerdaten in einer Leaflet-Karte (ISA, RWTH) | nicht öffentlich | – |
| Bachelorarbeit: Restlebensdauer mit Bayes'scher Inferenz | Daten geschützt, Methodenillustration | – |
| Job-Shop-Scheduling (Benchmark in Auswertung) | FT06-Illustration | – |

## Was die Abbildungen zeigen

- `figures/make_figures.py` und `figures/make_figures2.py` erzeugen die Plots (feste Zufallswerte, Laufzeit Sekunden bis wenige Minuten). Kennzahlen: `figures/metrics.json`, `figures/metrics2.json`.
- IMU-Signal, Bayes-Bild und FT06-Gantt sind synthetisch bzw. Illustrationen, keine Mess- oder Benchmark-Ergebnisse.
- Die Q-Learning-Kurve stammt aus einem Skript dieses Repos (ein Seed), nicht aus dem CartPole-Repo.
- Die PID-Demo (`src/pidSim.js`) ist ein JavaScript-Nachbau von `pid.py`; `node figures/check_pid_js.mjs` vergleicht ihn mit der Python-Simulation (`figures/pid_reference.json`).
- AquaRevier zeigt nur Objektanzahlen aus den eigenen Projektunterlagen. Interne Daten und Karten bleiben vertraulich.

## Lokal starten

Voraussetzung: Node.js und npm.

```bash
npm ci
npm run dev
```

Statischer Build: `npm run build`. Vite baut in `dist/`; die Seite ist für den Unterpfad `/shubham-portfolio/` konfiguriert.

**Kontakt:** [jayswalshubham13@gmail.com](mailto:jayswalshubham13@gmail.com) · [GitHub-Profil](https://github.com/shubham-jayswal)
