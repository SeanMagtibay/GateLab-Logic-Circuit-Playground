import type { Edge } from '@xyflow/react'
import type { CircuitNodeType } from '../types/circuit'

const KEY = 'logic-playground:v1'

interface SavedCircuit {
  nodes: CircuitNodeType[]
  edges: Edge[]
}

function readStore(): Record<string, SavedCircuit> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}') ?? {}
  } catch {
    return {}
  }
}

export function listCircuits() {
  return Object.keys(readStore()).sort()
}

export function saveCircuit(name: string, nodes: CircuitNodeType[], edges: Edge[]) {
  const store = readStore()
  store[name] = {
    nodes: nodes.map(({ id, position, data }) => ({
      id,
      type: 'circuit',
      position,
      data: { kind: data.kind, label: data.label, value: data.value },
    })),
    edges: edges.map(({ id, source, sourceHandle, target, targetHandle }) => ({
      id,
      source,
      sourceHandle,
      target,
      targetHandle,
    })),
  }
  localStorage.setItem(KEY, JSON.stringify(store))
}

export function loadCircuit(name: string): SavedCircuit | null {
  const circuit = readStore()[name]
  return Array.isArray(circuit?.nodes) && Array.isArray(circuit?.edges) ? circuit : null
}