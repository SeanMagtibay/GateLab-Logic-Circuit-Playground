import { Handle, Position, useReactFlow, type NodeProps } from '@xyflow/react'
import type { CircuitNodeType } from '../../types/circuit'

const pin = 'h-3! w-3! bg-cyan-400!'

export default function CircuitNode({ id, data, selected }: NodeProps<CircuitNodeType>) {
  const { kind, value = 0, signal = 0 } = data
  const { updateNodeData } = useReactFlow()
  const inputs = kind === 'INPUT' ? [] : kind === 'NOT' || kind === 'OUTPUT' ? ['a'] : ['a', 'b']
  const border = selected ? 'border-cyan-400' : signal ? 'border-emerald-500' : 'border-slate-600'
  const badge = signal ? 'bg-emerald-500 text-slate-950' : 'bg-slate-700 text-slate-300'

  return (
    <div
      className={`flex h-16 w-24 flex-col items-center justify-center gap-1 rounded-lg border-2 bg-slate-900 font-mono text-sm font-semibold text-slate-100 ${border}`}
    >
      {inputs.map((pinId, index) => (
        <Handle
          key={pinId}
          id={pinId}
          type="target"
          position={Position.Left}
          className={pin}
          style={{ top: `${((index + 1) * 100) / (inputs.length + 1)}%` }}
        />
      ))}

        <span className="max-w-20 truncate">{data.label || kind}</span>

      {kind === 'INPUT' ? (
        <button
          type="button"
          onClick={() => updateNodeData(id, { value: value ? 0 : 1 })}
          className={`nodrag w-10 cursor-pointer rounded ${
            value ? 'bg-emerald-500 text-slate-950' : 'bg-slate-700 text-slate-300'
          }`}
        >
          {value}
        </button>
      ) : (
        <span className={`w-10 rounded text-center ${badge}`}>{signal}</span>
      )}

      {kind !== 'OUTPUT' && (
        <Handle id="out" type="source" position={Position.Right} className={pin} />
      )}
    </div>
  )
}