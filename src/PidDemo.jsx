import { useMemo, useState } from 'react'
import { simulate, metrics } from './pidSim'

// Ziegler-Nichols-Parameter aus dem Python-Repo (figures/metrics.json), K = 1, τ = 1 s
const presets = [
  { label: 'Totzeit 0,2 s', deadTime: 0.2, kp: 5.04, ki: 13.263157894736842, kd: 0.4788 },
  { label: 'Totzeit 0,5 s', deadTime: 0.5, kp: 2.28, ki: 2.6358381502890174, kd: 0.49305 },
  { label: 'Totzeit 0,8 s', deadTime: 0.8, kp: 1.56, ki: 1.2093023255813955, kd: 0.5031 }
]

const W = 560
const H = 240
const PAD = { l: 38, r: 10, t: 10, b: 28 }

export default function PidDemo() {
  const [p, setP] = useState(presets[1])
  const set = k => e => setP({ ...p, label: 'eigene Werte', [k]: Number(e.target.value) })

  const res = useMemo(() => {
    const { t, y } = simulate({ kp: p.kp, ki: p.ki, kd: p.kd, deadTime: p.deadTime, duration: 20 })
    return { t, y, m: metrics(t, y) }
  }, [p])

  const unstable = res.m.overshoot > 1000
  const yMax = unstable ? 3 : Math.max(1.6, ...res.y)
  const yMin = unstable ? -1 : Math.min(0, ...res.y)
  const x = v => PAD.l + (v / 20) * (W - PAD.l - PAD.r)
  const yy = v => H - PAD.b - ((Math.min(yMax, Math.max(yMin, v)) - yMin) / (yMax - yMin)) * (H - PAD.t - PAD.b)
  const path = res.t.filter((_, i) => i % 5 === 0).map((v, i) => `${i ? 'L' : 'M'}${x(v).toFixed(1)},${yy(res.y[i * 5]).toFixed(1)}`).join(' ')

  return (
    <div className="pid-demo">
      <p className="pid-demo-title">Live ausprobieren (läuft im Browser, JavaScript-Nachbau von <code>pid.py</code>)</p>
      <div className="pid-presets">
        {presets.map(pr => (
          <button key={pr.label} type="button" className={p.label === pr.label ? 'filter selected' : 'filter'} onClick={() => setP(pr)}>
            {pr.label}
          </button>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Sprungantwort der geregelten Strecke">
        <line x1={PAD.l} x2={W - PAD.r} y1={yy(1)} y2={yy(1)} stroke="#111" strokeDasharray="4 3" strokeWidth="1" />
        <line x1={PAD.l} x2={PAD.l} y1={PAD.t} y2={H - PAD.b} stroke="#99a" />
        <line x1={PAD.l} x2={W - PAD.r} y1={yy(0)} y2={yy(0)} stroke="#99a" />
        {[0, 5, 10, 15, 20].map(v => <text key={v} x={x(v)} y={H - 10} fontSize="10" textAnchor="middle" fill="#556c78">{v} s</text>)}
        {[0, 0.5, 1, 1.5, 2, 3].filter(v => v <= yMax).map(v => <text key={v} x={PAD.l - 4} y={yy(v) + 3} fontSize="10" textAnchor="end" fill="#556c78">{v}</text>)}
        <path d={path} fill="none" stroke="#00798c" strokeWidth="2" />
      </svg>
      <div className="pid-sliders">
        {[['deadTime', 'Totzeit [s]', 0, 1.5, 0.05], ['kp', 'Kp', 0, 8, 0.05], ['ki', 'Ki', 0, 20, 0.1], ['kd', 'Kd', 0, 2, 0.01]].map(([k, lab, mn, mx, st]) => (
          <label key={k}>
            <span>{lab}: <strong>{p[k].toFixed(k === 'kd' ? 2 : 2)}</strong></span>
            <input type="range" min={mn} max={mx} step={st} value={p[k]} onChange={set(k)} />
          </label>
        ))}
      </div>
      <p className="pid-readout">
        {unstable ? 'Regelkreis instabil: die Schwingung wächst.' : <>Überschwingen {res.m.overshoot.toFixed(0)} %, Ausregelzeit (2-%-Band) {res.m.settled ? `${res.m.settling.toFixed(1)} s` : 'nicht erreicht in 20 s'}.</>}{' '}
        Strecke K = 1, τ = 1 s. Der JS-Nachbau weicht von der Python-Simulation in vier Testfällen nicht ab (Prüfskript <code>figures/check_pid_js.mjs</code>).
      </p>
    </div>
  )
}
