// JavaScript-Nachbau von pid.py (pid-controller-simulator): PID mit Ableitung auf der Messgröße,
// Strecke erster Ordnung mit Totzeit (exakte Integration, Totzeit als Zero-Order-Hold der Eingänge).
// Gegen die Python-Referenz geprüft: figures/check_pid_js.mjs

function ulp(x) {
  const e = Math.floor(Math.log2(x))
  return Math.pow(2, e - 52)
}

export function simulate({ kp, ki, kd, K = 1, tau = 1, deadTime = 0.5, setpoint = 1, dt = 0.01, duration = 30 }) {
  let integral = 0
  let prevPv = 0
  let hasPrev = false
  let y = 0
  let elapsed = 0
  let delayedU = 0
  const history = [] // [timestamp, u]
  const steps = Math.round(duration / dt)
  const t = new Array(steps)
  const out = new Array(steps)
  let pv = 0
  for (let i = 0; i < steps; i++) {
    // Regler
    const error = setpoint - pv
    integral += error * dt
    const d = hasPrev ? (-kd * (pv - prevPv)) / dt : 0
    const u = kp * error + ki * integral + d
    prevPv = pv
    hasPrev = true
    // Strecke
    const next = elapsed + dt
    const cutoff = next - deadTime
    const tol = 8 * ulp(next)
    let consume = 0
    let du = delayedU
    for (const [ts, old] of history) {
      if (ts > cutoff + tol) break
      du = old
      consume++
    }
    const ready = next <= cutoff + tol
    if (ready) du = u
    const alpha = -Math.expm1(-dt / tau)
    y = (1 - alpha) * y + alpha * K * du
    history.splice(0, consume)
    if (!ready) history.push([next, u])
    elapsed = next
    delayedU = du
    pv = y
    t[i] = i * dt
    out[i] = y
  }
  return { t, y: out }
}

export function metrics(t, y, setpoint = 1) {
  let max = -Infinity
  for (const v of y) if (v > max) max = v
  const overshoot = Math.max(0, ((max - setpoint) / setpoint) * 100)
  let last = -1
  for (let i = 0; i < y.length; i++) if (Math.abs(y[i] - setpoint) > 0.02 * setpoint) last = i
  const settling = last < 0 ? 0 : t[last]
  return { overshoot, settling, settled: last < y.length - 1 }
}
