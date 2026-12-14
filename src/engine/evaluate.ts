import type { ComponentKind } from '../types/circuit'

export type Bit = 0 | 1
export type Signals = Record<string, Bit>

export interface Part {
  id: string
  kind: ComponentKind
  value?: Bit // only used by INPUT
}

export interface Wire {
  source: string // part the signal comes from
  target: string // part the signal goes to
  pin: string // input pin on the target: 'a' or 'b'
}

function compute(kind: ComponentKind, a: Bit, b: Bit, value: Bit): Bit {
  switch (kind) {
    case 'INPUT':
      return value
    case 'OUTPUT':
      return a
    case 'NOT':
      return a ? 0 : 1
    case 'AND':
      return (a & b) as Bit
    case 'OR':
      return (a | b) as Bit
    case 'XOR':
      return (a ^ b) as Bit
  }
}

export function evaluate(parts: Part[], wires: Wire[], previous: Signals = {}) {
  const signals: Signals = {}
  for (const part of parts) signals[part.id] = previous[part.id] ?? 0

  // An unconnected pin reads as 0
  const read = (id: string, pin: string): Bit => {
    const wire = wires.find((w) => w.target === id && w.pin === pin)
    return wire ? (signals[wire.source] ?? 0) : 0
  }

  // Repeat until nothing changes. This also handles feedback loops.
  const limit = parts.length + 100
  for (let pass = 0; pass < limit; pass++) {
    let changed = false

    for (const part of parts) {
      const next = compute(part.kind, read(part.id, 'a'), read(part.id, 'b'), part.value ?? 0)
      if (next !== signals[part.id]) {
        signals[part.id] = next
        changed = true
      }
    }

    if (!changed) return { signals, stable: true }
  }

  return { signals, stable: false }
}