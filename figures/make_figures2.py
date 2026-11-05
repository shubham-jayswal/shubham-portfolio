"""Zusatz-Abbildungen: CartPole-Lernkurve, CAD-Beispielteil, Bayes-Illustration, Job-Shop-Gantt.
Aufruf: python figures/make_figures2.py <repos-ordner> <cad_quotation_parser-ordner>
"""
import json, logging, os, sys
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

TESTS, CADREPO = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2])
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "src", "assets")
logging.disable(logging.CRITICAL)
plt.rcParams.update({"font.size": 10, "axes.grid": True, "grid.alpha": 0.25, "axes.spines.top": False, "axes.spines.right": False})
metrics = {}

# ---- 1. CartPole: tabellarisches Q-Learning auf WindCartPole-v0 ----
sys.path.insert(0, os.path.join(TESTS, "rl-cartpole-custom")); os.chdir(os.path.join(TESTS, "rl-cartpole-custom"))
import gymnasium as gym
import custom_cartpole  # noqa: F401
gym.register(id="WindCartPole-v0", entry_point="custom_cartpole:WindCartPoleEnv", max_episode_steps=500)
BINS = [np.linspace(-2.4, 2.4, 7)[1:-1], np.linspace(-3, 3, 7)[1:-1], np.linspace(-0.21, 0.21, 11)[1:-1], np.linspace(-3.5, 3.5, 11)[1:-1]]
def disc(o): return tuple(int(np.digitize(v, b)) for v, b in zip(o, BINS))
def train(wind, eps=3000, seed=0):
    rng = np.random.default_rng(seed)
    env = gym.make("WindCartPole-v0", wind_mode="random", wind_intensity=wind)
    Q = np.zeros([len(b) + 1 for b in BINS] + [2]); lens = []
    for e in range(eps):
        eg = max(0.02, 1.0 - e / (0.6 * eps)); lr = 0.15
        o, _ = env.reset(seed=int(rng.integers(1e9))); s = disc(o); n = 0
        while True:
            a = int(rng.integers(2)) if rng.random() < eg else int(np.argmax(Q[s]))
            o, _, term, trunc, _ = env.step(a); s2 = disc(o); n += 1
            target = -1.0 if term else 1.0 + 0.99 * Q[s2].max()
            Q[s + (a,)] += lr * (target - Q[s + (a,)])
            s = s2
            if term or trunc: break
        lens.append(n)
    env.close(); return np.array(lens), Q
def evaluate(Q, wind, eps=30):
    out = []
    for e in range(eps):
        env = gym.make("WindCartPole-v0", wind_mode="random", wind_intensity=wind)
        o, _ = env.reset(seed=5000 + e); n = 0
        while True:
            o, _, t, tr, _ = env.step(int(np.argmax(Q[disc(o)]))); n += 1
            if t or tr: break
        out.append(n); env.close()
    return float(np.mean(out))
fig, ax = plt.subplots(figsize=(8, 4), dpi=160); metrics["qlearning"] = {}
for wind, col in [(0, "#00798c"), (5, "#d1495b")]:
    lens, Q = train(wind); ma = np.convolve(lens, np.ones(100) / 100, mode="valid")
    ax.plot(np.arange(len(ma)) + 100, ma, color=col, label=f"Wind {wind} (gleitender Mittelwert, 100 Episoden)")
    metrics["qlearning"][f"wind_{wind}"] = {"letzte_100_train_mittel": float(lens[-100:].mean()), "greedy_eval_30_episoden": evaluate(Q, wind)}
ax.set_xlabel("Trainingsepisode"); ax.set_ylabel("Episodenlänge [Schritte, max. 500]")
ax.set_title("Tabellarisches Q-Learning auf WindCartPole-v0 (ein Seed je Kurve)", fontsize=10); ax.legend(fontsize=8)
fig.tight_layout(); fig.savefig(os.path.join(OUT, "fig_qlearning.png")); plt.close(fig)

# ---- 2. CAD-Beispielteil: DXF -> Analyzer ----
import ezdxf
from matplotlib.patches import Circle, Rectangle
dxf = os.path.join(HERE, "sample_plate.dxf")
doc = ezdxf.new(); msp = doc.modelspace()
msp.add_lwpolyline([(0, 0), (120, 0), (120, 60), (0, 60)], close=True)
for x in (20, 60, 100): msp.add_circle((x, 30), 8)
doc.saveas(dxf)
sys.path.insert(0, CADREPO); os.chdir(CADREPO)
from src.cad_analyzer import CADAnalyzer
r = CADAnalyzer().parse_dxf(dxf, material="Alu 6061", quantity=10, sheet_thickness_mm=3.0)
exp_cut = 2 * (120 + 60) + 3 * 2 * np.pi * 8
metrics["cad"] = {"analyzer_cut_length_mm": r["cut_length_mm"], "hand_nachgerechnet_mm": float(exp_cut), "holes": r["hole_count"], "dim": [r["dim_x"], r["dim_y"], r["dim_z"]],
                  "weight_g": r["weight_g"], "unit_cost": r["unit_cost"], "confidence": r["confidence_gate"]["category"]}
fig, ax = plt.subplots(figsize=(8, 4), dpi=160)
ax.add_patch(Rectangle((0, 0), 120, 60, fill=False, ec="#00798c", lw=2))
for x in (20, 60, 100): ax.add_patch(Circle((x, 30), 8, fill=False, ec="#d1495b", lw=2))
ax.annotate("", (0, -8), (120, -8), arrowprops=dict(arrowstyle="<->")); ax.text(60, -14, "120 mm", ha="center")
ax.annotate("", (-8, 0), (-8, 60), arrowprops=dict(arrowstyle="<->")); ax.text(-10, 30, "60 mm", rotation=90, va="center", ha="right")
ax.text(60, 70, f"Schnittlänge {r['cut_length_mm']:.1f} mm · {r['hole_count']} Bohrungen Ø16 · Blech 3 mm Alu 6061 · {r['weight_g']:.1f} g", ha="center", fontsize=9)
ax.set_xlim(-25, 135); ax.set_ylim(-22, 78); ax.set_aspect("equal"); ax.axis("off")
fig.tight_layout(); fig.savefig(os.path.join(OUT, "fig_cad.png")); plt.close(fig)

# ---- 3. Bachelor: Bayes'sche Verschleißprognose, nur synthetische Daten ----
rng = np.random.default_rng(7)
t = np.linspace(0, 100, 26); k_true, sig = 0.35, 1.5
w = k_true * t + rng.normal(0, sig, t.size)
limit = 50.0; ks = np.linspace(0.05, 0.8, 600)
def post(n):
    ll = -0.5 * np.sum((w[:n, None] - ks[None, :] * t[:n, None]) ** 2, axis=0) / sig ** 2
    p = np.exp(ll - ll.max()); return p / p.sum()
fig, axs = plt.subplots(1, 2, figsize=(8, 3.6), dpi=160)
n = 12; p = post(n); samples = rng.choice(ks, 200, p=p)
axs[0].scatter(t[:n], w[:n], color="black", s=14, zorder=3, label="Messpunkte (synthetisch)")
for s in samples[:60]: axs[0].plot([0, 140], [0, s * 140], color="#00798c", alpha=0.06)
axs[0].axhline(limit, color="#d1495b", ls="--", lw=1, label="Verschleißgrenze"); axs[0].set_xlim(0, 140); axs[0].set_ylim(0, 60)
axs[0].set_xlabel("Laufzeit [h]"); axs[0].set_ylabel("Verschleiß [µm]"); axs[0].legend(fontsize=7, loc="upper left")
rul = limit / samples - t[n - 1]; lo, mid, hi = np.percentile(rul, [5, 50, 95])
axs[1].hist(rul, bins=25, color="#00798c", alpha=0.8); axs[1].axvline(mid, color="black", lw=1)
axs[1].set_xlabel("Restlebensdauer [h]"); axs[1].set_yticks([])
axs[1].set_title(f"Median {mid:.0f} h, 90-%-Intervall {lo:.0f} bis {hi:.0f} h", fontsize=9)
fig.suptitle("Methodenillustration mit synthetischen Daten (keine Thesis-Daten)", fontsize=9)
fig.tight_layout(); fig.savefig(os.path.join(OUT, "fig_bayes.png")); plt.close(fig)
metrics["bayes"] = {"n_messpunkte": n, "rul_median_h": float(mid), "rul_p5_h": float(lo), "rul_p95_h": float(hi), "wahre_rate": k_true}

# ---- 4. Job-Shop: FT06 (Fisher/Thompson), CP-SAT ----
from ortools.sat.python import cp_model
FT06 = [[(2,1),(0,3),(1,6),(3,7),(5,3),(4,6)],[(1,8),(2,5),(4,10),(5,10),(0,10),(3,4)],[(2,5),(3,4),(5,8),(0,9),(1,1),(4,7)],
        [(1,5),(0,5),(2,5),(3,3),(4,8),(5,9)],[(2,9),(1,3),(4,5),(5,4),(0,3),(3,1)],[(1,3),(3,3),(5,9),(0,10),(4,4),(2,1)]]
m = cp_model.CpModel(); H = 200; iv = {}; mach = {}
for j, job in enumerate(FT06):
    for k, (mc, d) in enumerate(job):
        s = m.NewIntVar(0, H, ""); e = m.NewIntVar(0, H, ""); i = m.NewIntervalVar(s, d, e, ""); iv[j, k] = (s, e, i); mach.setdefault(mc, []).append(i)
    for k in range(len(job) - 1): m.Add(iv[j, k + 1][0] >= iv[j, k][1])
for mc in mach: m.AddNoOverlap(mach[mc])
mk = m.NewIntVar(0, H, ""); m.AddMaxEquality(mk, [iv[j, len(FT06[j]) - 1][1] for j in range(6)]); m.Minimize(mk)
sv = cp_model.CpSolver(); sv.parameters.max_time_in_seconds = 20; sv.parameters.random_seed = 1; st = sv.Solve(m)
metrics["ft06"] = {"status": sv.StatusName(st), "makespan": int(sv.Value(mk)), "bekanntes_optimum": 55}
fig, ax = plt.subplots(figsize=(8, 3.6), dpi=160); cols = plt.cm.tab10.colors
for j, job in enumerate(FT06):
    for k, (mc, d) in enumerate(job):
        s = sv.Value(iv[j, k][0]); ax.barh(mc, d, left=s, color=cols[j], edgecolor="white")
        ax.text(s + d / 2, mc, f"J{j}", ha="center", va="center", color="white", fontsize=7)
ax.set_yticks(range(6)); ax.set_yticklabels([f"M{i}" for i in range(6)]); ax.invert_yaxis(); ax.grid(axis="y", visible=False)
ax.set_xlabel("Zeit"); ax.set_title(f"FT06 (6 Jobs × 6 Maschinen), CP-SAT: Makespan {sv.Value(mk)}, {sv.StatusName(st)}", fontsize=10)
fig.tight_layout(); fig.savefig(os.path.join(OUT, "fig_jssp.png")); plt.close(fig)

with open(os.path.join(HERE, "metrics2.json"), "w", encoding="utf-8") as f: json.dump(metrics, f, indent=2, ensure_ascii=False)
print(json.dumps(metrics, indent=2, ensure_ascii=False))
