import { useEffect, useState, type DragEvent } from 'react'
import {
  ReactFlow,
  Background,
  Controls,
  Panel,
  addEdge,
  useEdgesState,
  useNodesState,
  useReactFlow,
  type Connection,
  type Edge,
} from '@xyflow/react'
import CircuitNode from '../nodes/CircuitNode'
import { evaluate, type Signals } from '../../engine/evaluate'
import type { CircuitNodeType, ComponentKind } from '../../types/circuit'

const nodeTypes = { circuit: CircuitNode }

export default function CircuitCanvas() {
  const [nodes, setNodes, onNodesChange] = useNodesState<CircuitNodeType>([])
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([])
  const [result, setResult] = useState<{ signals: Signals; stable: boolean }>({
    signals: {},
    stable: true,
  })
  const { screenToFlowPosition } = useReactFlow()

  // Changes only when the logic changes, not when you just move a gate
  const circuit = JSON.stringify({
    parts: nodes.map((n) => ({ id: n.id, kind: n.data.kind, value: n.data.value })),
    wires: edges.map((e) => ({ source: e.source, target: e.target, pin: e.targetHandle })),
  })

  useEffect(() => {
    const { parts, wires } = JSON.parse(circuit)
    setResult((previous) => evaluate(parts, wires, previous.signals))
  }, [circuit])

  const liveNodes = nodes.map((n) => ({
    ...n,
    data: { ...n.data, signal: result.signals[n.id] ?? 0 },
  }))

  const liveEdges = edges.map((e) => {
    const on = result.signals[e.source] === 1
    return {
      ...e,
      animated: on,
      style: { stroke: on ? '#34d399' : '#64748b', strokeWidth: 2 },
    }
  })

  function onConnect(connection: Connection) {
    setEdges((current) => addEdge(connection, current))
  }

  // One wire per input pin, and no wiring a part to itself
  function isValidConnection(connection: Connection | Edge) {
    const taken = edges.some(
      (edge) =>
        edge.target === connection.target &&
        edge.targetHandle === connection.targetHandle,
    )
    return !taken && connection.source !== connection.target
  }

  function onDragOver(event: DragEvent) {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }

  function onDrop(event: DragEvent) {
    event.preventDefault()
    const kind = event.dataTransfer.getData('application/circuit') as ComponentKind
    if (!kind) return

    const position = screenToFlowPosition({ x: event.clientX, y: event.clientY })

    setNodes((current) => [
      ...current,
      { id: crypto.randomUUID(), type: 'circuit', position, data: { kind } },
    ])
  }

  return (
    <ReactFlow
      nodes={liveNodes}
      edges={liveEdges}
      nodeTypes={nodeTypes}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onConnect={onConnect}
      isValidConnection={isValidConnection}
      defaultEdgeOptions={{ type: 'smoothstep' }}
      onDragOver={onDragOver}
      onDrop={onDrop}
      forceColorMode="dark"
    >
      <Background />
      <Controls />
      {!result.stable && (
        <Panel position="top-center">
          <p className="rounded bg-amber-500 px-3 py-1 text-sm text-slate-950">
            Unstable circuit: the signals keep changing
          </p>
        </Panel>
      )}
    </ReactFlow>
  )
}