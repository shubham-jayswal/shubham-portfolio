import { simulate } from '../src/pidSim.js'
import { readFileSync } from 'node:fs'
const ref = JSON.parse(readFileSync(new URL('./pid_reference.json', import.meta.url)))
let worst = 0
for (const c of ref) {
  const { y } = simulate({ kp: c.kp, ki: c.ki, kd: c.kd, deadTime: c.deadTime })
  const d = Math.max(...y.map((v, i) => Math.abs(v - c.y[i])))
  console.log(`Totzeit ${c.deadTime}: max. Abweichung JS gegen Python = ${d.toExponential(2)}`)
  worst = Math.max(worst, d)
}
if (worst > 1e-6) { console.error('ABWEICHUNG ZU GROSS'); process.exit(1) }
console.log('OK')
