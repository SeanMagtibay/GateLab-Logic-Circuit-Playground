import { useNodes, useReactFlow } from '@xyflow/react'
import { Trash2 } from 'lucide-react'
import type { CircuitNodeType } from '../../types/circuit'

export default function PropertiesPanel() {
  const nodes = useNodes<CircuitNodeType>()
  const { updateNodeData, deleteElements } = useReactFlow()
  const node = nodes.find((n) => n.selected)

  return (
    <aside className="w-64 shrink-0 overflow-y-auto border-l border-slate-800 bg-slate-900 p-3">
      <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Properties
      </h2>

      {!node ? (
        <p className="text-sm text-slate-400">Select a component to see its details.</p>
      ) : (
        <div className="space-y-3 text-sm">
          <p>
            <span className="text-slate-400">Type: </span>
            <span className="font-mono">{node.data.kind}</span>
          </p>

          <label className="block">
            <span className="text-slate-400">Label</span>
            <input
              value={node.data.label ?? ''}
              placeholder={node.data.kind}
              maxLength={10}
              onChange={(event) => updateNodeData(node.id, { label: event.target.value })}
              className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 outline-none focus:border-cyan-500"
            />
          </label>

          <p>
            <span className="text-slate-400">Current value: </span>
            <span className="font-mono">{node.data.signal ?? 0}</span>
          </p>

          <button
            type="button"
            onClick={() => deleteElements({ nodes: [node] })}
            className="flex w-full items-center justify-center gap-2 rounded-md border border-red-800 py-1.5 text-red-300 hover:bg-red-950"
          >
            <Trash2 className="h-4 w-4" />
            Delete component
          </button>
        </div>
      )}
    </aside>
  )
}