"""Erzeugt die Abbildungen der Fallstudien aus dem Code der oeffentlichen Repos.

Aufruf: python figures/make_figures.py <ordner-mit-den-drei-repo-klonen>
Alle Laeufe dauern wenige Sekunden. Seeds sind fest, Kennzahlen landen in figures/metrics.json.
"""
import json
import logging
import os
import sys

import numpy as np
import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt

ROOT = os.path.abspath(sys.argv[1])
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src", "assets")
logging.disable(logging.CRITICAL)
plt.rcParams.update({"font.size": 10, "axes.grid": True, "grid.alpha": 0.25,
                     "axes.spines.top": False, "axes.spines.right": False})
metrics = {}


def use_repo(name):
    for k in [m for m in sys.modules if m in ("filters", "config", "pid", "custom_cartpole", "resilience", "logger_setup")]:
        del sys.modules[k]
    sys.path = [p for p in sys.path if not p.startswith(ROOT)]
    path = os.path.join(ROOT, name)
    sys.path.insert(0, path)
    os.chdir(path)


# ---- 1. IMU-Filter (synthetische Signale) ----
use_repo("mecha-imu-filter")
from filters import KalmanFilter, ComplementaryFilter, LowPassFilter  # noqa: E402

rng = np.random.default_rng(42)
dt, n = 0.01, 2000
t = np.arange(n) * dt
true = 20 * np.sin(2 * np.pi * 0.3 * t) + 5 * np.sin(2 * np.pi * 0.9 * t)  # Grad
rate_true = np.gradient(true, dt)
accel = true + rng.normal(0, 4.0, n)                      # verrauschter Beschleunigungswinkel
gyro = rate_true + 1.5 + rng.normal(0, 0.8, n)            # Gyro mit Bias
rmse = lambda x: float(np.sqrt(np.mean((x[200:] - true[200:]) ** 2)))
# Faire Einstellung: je Filter beste Parameter aus kleinem Raster (nur Kalman-Q und Tiefpass-alpha sind frei)
runk = lambda q: np.array([x for x in map(KalmanFilter(q, 16.0, 1.0).update, accel)])
runl = lambda a: np.array([x for x in map(LowPassFilter(alpha=a).update, accel)])
q_best = min([1e-2, 0.1, 1, 10, 100], key=lambda q: rmse(runk(q)))
a_best = min([0.02, 0.05, 0.1, 0.2, 0.4], key=lambda a: rmse(runl(a)))
k, l = runk(q_best), runl(a_best)
cf = ComplementaryFilter(alpha=0.98, initial_value=0.0)
c = np.array([cf.update(a, g, dt) for a, g in zip(accel, gyro)])
metrics["imu_parameter"] = {"kalman_q": q_best, "kalman_r": 16.0, "tiefpass_alpha": a_best, "komplementaer_alpha": 0.98}
metrics["imu_rmse_deg"] = {"roh_accel": rmse(accel), "kalman": rmse(k), "komplementaer": rmse(c), "tiefpass": rmse(l)}
fig, ax = plt.subplots(figsize=(8, 4), dpi=160)
ax.plot(t, accel, color="#c8ccd4", lw=0.6, label="Beschleunigungswinkel (Rauschen)")
ax.plot(t, true, color="black", lw=1.6, label="Wahrer Winkel")
ax.plot(t, k, color="#d1495b", lw=1.2, label=f"Kalman (RMSE {rmse(k):.2f}°)")
ax.plot(t, c, color="#00798c", lw=1.2, label=f"Komplementär (RMSE {rmse(c):.2f}°)")
ax.plot(t, l, color="#edae49", lw=1.2, label=f"Tiefpass (RMSE {rmse(l):.2f}°)")
ax.set_xlim(2, 12); ax.set_xlabel("Zeit [s]"); ax.set_ylabel("Winkel [°]")
ax.set_title("Synthetisches Signal (Rauschen σ=4°, Gyro-Bias 1,5°/s); Kalman/Tiefpass nur Beschleunigungswinkel", fontsize=10)
ax.legend(fontsize=7, loc="upper right", ncol=2)
fig.tight_layout(); fig.savefig(os.path.join(OUT, "fig_imu.png")); plt.close(fig)

# ---- 2. PID mit Totzeit ----
use_repo("pid-controller-simulator")
from pid import PIDController, FirstOrderSystem, ziegler_nichols_tuning  # noqa: E402

fig, ax = plt.subplots(figsize=(8, 4), dpi=160)
metrics["pid"] = {}
for L, col in [(0.2, "#00798c"), (0.5, "#d1495b"), (0.8, "#edae49")]:
    sysm = FirstOrderSystem(1.0, 1.0, L)
    kp, ki, kd = ziegler_nichols_tuning(sysm, setpoint=1.0, dt=0.01, max_time=50.0)
    sysm = FirstOrderSystem(1.0, 1.0, L)
    pid = PIDController(kp, ki, kd)
    ts, ys = [], []
    y = 0.0
    for i in range(3000):
        u = pid.update(1.0, y, 0.01)
        y = sysm.update(u, 0.01)
        ts.append(i * 0.01); ys.append(y)
    ys = np.array(ys)
    over = float(max(0.0, (ys.max() - 1.0) * 100))
    outside = np.where(np.abs(ys - 1.0) > 0.02)[0]
    settle = float(ts[outside[-1]]) if len(outside) else 0.0
    metrics["pid"][f"totzeit_{L}"] = {"kp": kp, "ki": ki, "kd": kd, "ueberschwingen_prozent": over, "ausregelzeit_2prozent_s": settle}
    ax.plot(ts, ys, color=col, lw=1.5, label=f"Totzeit {L} s (Überschwingen {over:.0f} %)")
ax.axhline(1.0, color="black", lw=0.8, ls="--")
ax.set_xlim(0, 30); ax.set_xlabel("Zeit [s]"); ax.set_ylabel("Ausgang y")
ax.set_title("Sprungantwort FOPDT (K=1, τ=1 s), je Totzeit mit Ziegler-Nichols abgestimmt", fontsize=10)
ax.legend(fontsize=8)
fig.tight_layout(); fig.savefig(os.path.join(OUT, "fig_pid.png")); plt.close(fig)

# ---- 3. CartPole mit Wind ----
use_repo("rl-cartpole-custom")
import gymnasium as gym  # noqa: E402
import custom_cartpole  # noqa: E402,F401

gym.register(id="WindCartPole-v0", entry_point="custom_cartpole:WindCartPoleEnv", max_episode_steps=500)
winds = [0, 1, 2, 4, 6, 8, 10]


def run(policy, wind, eps=30):
    lens = []
    for e in range(eps):
        env = gym.make("WindCartPole-v0", wind_mode="random", wind_intensity=wind)
        obs, _ = env.reset(seed=1000 + e)
        env.action_space.seed(e)
        n = 0
        while True:
            obs, _, term, trunc, _ = env.step(policy(obs, env))
            n += 1
            if term or trunc:
                break
        lens.append(n); env.close()
    return np.array(lens)


rand = lambda o, env: env.action_space.sample()
rule = lambda o, env: int(o[2] + 0.5 * o[3] > 0)   # Regel auf Winkel und Winkelgeschwindigkeit
res = {"zufall": [run(rand, w) for w in winds], "regel": [run(rule, w) for w in winds]}
metrics["cartpole"] = {"wind_intensitaeten": winds, "episoden_je_punkt": 30,
                       "mittel_zufall": [float(x.mean()) for x in res["zufall"]],
                       "mittel_regel": [float(x.mean()) for x in res["regel"]]}
fig, ax = plt.subplots(figsize=(8, 4), dpi=160)
for key, col, lab in [("zufall", "#8d99ae", "Zufallspolicy"), ("regel", "#00798c", "Einfache Regel (Winkel + Winkelgeschw.)")]:
    m = np.array([x.mean() for x in res[key]]); s = np.array([x.std() for x in res[key]])
    ax.plot(winds, m, marker="o", color=col, label=lab)
    ax.fill_between(winds, m - s, m + s, color=col, alpha=0.15)
ax.set_xlabel("wind_intensity (random)"); ax.set_ylabel("Episodenlänge [Schritte, max. 500]")
ax.set_title("WindCartPole-v0: 30 Episoden je Punkt, Band = ±1 Std.abw.", fontsize=10)
ax.legend(fontsize=8)
fig.tight_layout(); fig.savefig(os.path.join(OUT, "fig_cartpole.png")); plt.close(fig)

# ---- 4. AquaRevier: Objektarten in der Karte (Zahlen aus BEWERBER_FAKTEN.md, keine Rohdaten) ----
objs = [("Grundwassermessstellen", 3746), ("Einleiter", 101), ("Kläranlagen", 60), ("Pegel", 46)]
fig, ax = plt.subplots(figsize=(8, 3.2), dpi=160)
ax.barh([o[0] for o in objs][::-1], [o[1] for o in objs][::-1], color="#00798c")
for i, (_, v) in enumerate(objs[::-1]):
    ax.text(v + 40, i, f"{v:,}".replace(",", "."), va="center", fontsize=9)
ax.set_xlim(0, 4300); ax.set_xlabel("Anzahl Objekte (aus ELWAS-WEB erfasst)"); ax.grid(axis="y", visible=False)
ax.set_title("AquaRevier-Karte: Objektarten, insgesamt rund 4.000", fontsize=10)
fig.tight_layout(); fig.savefig(os.path.join(OUT, "fig_aquarevier.png")); plt.close(fig)

with open(os.path.join(OUT, "..", "..", "figures", "metrics.json"), "w", encoding="utf-8") as f:
    json.dump(metrics, f, indent=2, ensure_ascii=False)
print(json.dumps(metrics, indent=2, ensure_ascii=False))
