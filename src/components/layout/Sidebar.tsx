import type { DragEvent } from 'react'
import type { ComponentKind } from '../../types/circuit'

const groups: { title: string; items: ComponentKind[] }[] = [
  { title: 'Inputs & Outputs', items: ['INPUT', 'OUTPUT'] },
  { title: 'Logic Gates', items: ['AND', 'OR', 'NOT', 'XOR'] },
]

function onDragStart(event: DragEvent, kind: ComponentKind) {
  event.dataTransfer.setData('application/circuit', kind)
  event.dataTransfer.effectAllowed = 'move'
}

export default function Sidebar() {
  return (
    <aside className="w-52 shrink-0 overflow-y-auto border-r border-slate-800 bg-slate-900 p-3">
      {groups.map((group) => (
        <section key={group.title} className="mb-5">
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            {group.title}
          </h2>
          <div className="grid gap-2">
            {group.items.map((item) => (
              <div
                key={item}
                draggable
                onDragStart={(event) => onDragStart(event, item)}
                className="cursor-grab rounded-md border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-slate-300 hover:border-cyan-500"
              >
                {item}
              </div>
            ))}
          </div>
        </section>
      ))}
    </aside>
  )
}