import { useState } from 'react'
import { useReactFlow } from '@xyflow/react'
import { Cpu, FilePlus, Save } from 'lucide-react'
import { listCircuits, loadCircuit, saveCircuit } from '../../storage/circuitStorage'
import type { CircuitNodeType } from '../../types/circuit'

const button =
  'flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-950 px-3 py-1.5 text-sm text-slate-300 hover:border-cyan-500 hover:text-cyan-300'

export default function Toolbar() {
  const { getNodes, getEdges, setNodes, setEdges } = useReactFlow<CircuitNodeType>()
  const [names, setNames] = useState(listCircuits)

  function handleNew() {
    if (getNodes().length && !window.confirm('Clear the grid? Unsaved changes will be lost.')) return
    setNodes([])
    setEdges([])
  }

  function handleSave() {
    const name = window.prompt('Name this circuit:')?.trim()
    if (!name) return
    if (names.includes(name) && !window.confirm(`Replace "${name}"?`)) return

    try {
      saveCircuit(name, getNodes(), getEdges())
      setNames(listCircuits())
    } catch {
      window.alert('Could not save. Browser storage may be full or blocked.')
    }
  }

  function handleLoad(name: string) {
    const circuit = loadCircuit(name)
    if (!circuit) return
    setNodes(circuit.nodes)
    setEdges(circuit.edges)
  }

  return (
    <header className="flex items-center justify-between border-b border-slate-800 bg-slate-950 px-4 py-2">
      <div className="flex items-center gap-2">
        <Cpu className="h-5 w-5 text-cyan-400" />
        <h1 className="font-semibold">GateLab</h1>
      </div>

      <nav className="flex gap-2">
        <button type="button" onClick={handleNew} className={button}>
          <FilePlus className="h-4 w-4" />
          New
        </button>
        <button type="button" onClick={handleSave} className={button}>
          <Save className="h-4 w-4" />
          Save
        </button>
        <select value="" onChange={(event) => handleLoad(event.target.value)} className={button}>
          <option value="" disabled>
            Load circuit...
          </option>
          {names.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </nav>
    </header>
  )
}