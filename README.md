# Shubham Jayswal · Engineering & Software Portfolio

B.Sc. Maschinenbau, RWTH Aachen (abgeschlossen 2026) · M.Sc. Produktionstechnik (seit 10/2026) · Aachen

Quellcode der Portfolio-Webseite: https://shubham-jayswal.github.io/shubham-portfolio/

## Inhalt der Seite

Vier Fallstudien mit Problem, Methode, Ergebnis, Abbildung und Quellcode-Link:

| Fallstudie | Repository | Tests (pytest, frischer Klon, 05.11.2026) |
| --- | --- | --- |
| IMU-Sensorfusion: Kalman, Komplementär, Tiefpass | [mecha-imu-filter](https://github.com/shubham-jayswal/mecha-imu-filter) | 18 bestanden |
| PID-Regelung einer Strecke mit Totzeit | [pid-controller-simulator](https://github.com/shubham-jayswal/pid-controller-simulator) | 42 bestanden |
| CartPole mit Windstörung | [rl-cartpole-custom](https://github.com/shubham-jayswal/rl-cartpole-custom) | 33 bestanden |
| AquaRevier: Gewässerdaten in einer Leaflet-Karte (ISA, RWTH) | kein öffentliches Repository | – |

Außerdem als Kurzbeschreibung: Job-Shop-Benchmark und CAD-to-Quote (beide in Arbeit, ohne Ergebnisbehauptung) sowie die Bachelorarbeit als Methodenbeschreibung ohne Daten.

## Was die Abbildungen zeigen

- Die Plots entstehen mit `figures/make_figures.py` aus den Modulen der drei Repositories (feste Zufallswerte, Laufzeit wenige Sekunden). Kennzahlen stehen in `figures/metrics.json`.
- Das IMU-Signal ist synthetisch, nicht aus Messdaten.
- Die CartPole-Regel ist eine handgeschriebene Regel, kein gelernter Agent. Das Repository enthält keinen Trainingscode.
- AquaRevier zeigt nur Objektanzahlen aus den eigenen Projektunterlagen. Interne Daten und Karten bleiben vertraulich.

## Lokal starten

Voraussetzung: Node.js und npm.

```bash
npm ci
npm run dev
```

Statischer Build: `npm run build`. Vite baut in `dist/`; die Seite ist für den Unterpfad `/shubham-portfolio/` konfiguriert.

**Kontakt:** [jayswalshubham13@gmail.com](mailto:jayswalshubham13@gmail.com) · [GitHub-Profil](https://github.com/shubham-jayswal)
