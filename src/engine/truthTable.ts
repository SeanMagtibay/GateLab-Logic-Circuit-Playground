import { evaluate, type Bit, type Part, type Wire } from './evaluate'

export const MAX_INPUTS = 8

// True if any signal loops back into itself
export function hasFeedback(wires: Wire[]): boolean {
  const state = new Map<string, 'visiting' | 'done'>()

  function visit(id: string): boolean {
    if (state.get(id) === 'visiting') return true
    if (state.get(id) === 'done') return false
    state.set(id, 'visiting')
    const found = wires.some((w) => w.source === id && visit(w.target))
    state.set(id, 'done')
    return found
  }

  return wires.some((w) => visit(w.source))
}

export function generateTruthTable(
  parts: Part[],
  wires: Wire[],
  inputIds: string[],
  outputIds: string[],
) {
  return Array.from({ length: 2 ** inputIds.length }, (_, row) => {
    const inputs = inputIds.map((_, i) => ((row >> (inputIds.length - 1 - i)) & 1) as Bit)
    const testParts = parts.map((p) => {
      const i = inputIds.indexOf(p.id)
      return i === -1 ? p : { ...p, value: inputs[i] }
    })
    const { signals } = evaluate(testParts, wires)
    return { inputs, outputs: outputIds.map((id) => signals[id] ?? 0) }
  })
}