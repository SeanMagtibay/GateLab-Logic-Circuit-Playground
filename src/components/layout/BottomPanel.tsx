import { useEdges, useNodes } from '@xyflow/react'
import { generateTruthTable, hasFeedback, MAX_INPUTS } from '../../engine/truthTable'
import type { CircuitNodeType } from '../../types/circuit'

export default function BottomPanel() {
  const nodes = useNodes<CircuitNodeType>()
  const edges = useEdges()

  const parts = nodes.map((n) => ({ id: n.id, kind: n.data.kind, value: n.data.value }))
  const wires = edges.map((e) => ({ source: e.source, target: e.target, pin: e.targetHandle ?? 'a' }))

  // Top-most component comes first
  const sorted = [...nodes].sort((a, b) => a.position.y - b.position.y)
  const inputs = sorted.filter((n) => n.data.kind === 'INPUT')
  const outputs = sorted.filter((n) => n.data.kind === 'OUTPUT')

  let message = ''
  if (!inputs.length || !outputs.length) message = 'Add at least one INPUT and one OUTPUT.'
  else if (inputs.length > MAX_INPUTS) message = `Truth tables support up to ${MAX_INPUTS} inputs.`
  else if (hasFeedback(wires)) message = 'This circuit has feedback (memory), so a truth table does not apply.'

  const rows = message
    ? []
    : generateTruthTable(parts, wires, inputs.map((n) => n.id), outputs.map((n) => n.id))

  const headers = [
    ...inputs.map((n, i) => n.data.label || String.fromCharCode(65 + i)),
    ...outputs.map((n, i) => n.data.label || (outputs.length === 1 ? 'Y' : `Y${i + 1}`)),
  ]

  return (
    <section className="h-44 shrink-0 overflow-auto border-t border-slate-800 bg-slate-900 p-3">
      <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Truth Table & Simulation
      </h2>

      {message ? (
        <p className="text-sm text-slate-400">{message}</p>
      ) : (
        <table className="border-collapse text-center font-mono text-sm">
          <thead>
            <tr className="text-cyan-300">
              {headers.map((h, i) => (
                <th key={i} className="border border-slate-700 px-4">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => {
              const active = inputs.every((n, i) => (n.data.value ?? 0) === row.inputs[i])
              return (
                <tr key={r} className={active ? 'bg-emerald-900' : ''}>
                  {[...row.inputs, ...row.outputs].map((bit, c) => (
                    <td key={c} className="border border-slate-700 px-4">{bit}</td>
                  ))}
                </tr>
              )
            })}
          </tbody>
        </table>
      )}
    </section>
  )
}