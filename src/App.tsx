import { ReactFlowProvider } from '@xyflow/react'
import Toolbar from './components/layout/Toolbar'
import Sidebar from './components/layout/Sidebar'
import PropertiesPanel from './components/layout/PropertiesPanel'
import BottomPanel from './components/layout/BottomPanel'
import CircuitCanvas from './components/canvas/CircuitCanvas'

export default function App() {
  return (
    <ReactFlowProvider>
      <div className="flex h-screen flex-col overflow-hidden bg-slate-950 text-slate-100">
        <Toolbar />
        <div className="flex min-h-0 flex-1">
          <Sidebar />
          <main className="min-w-0 flex-1">
            <CircuitCanvas />
          </main>
          <PropertiesPanel />
        </div>
        <BottomPanel />
      </div>
    </ReactFlowProvider>
  )
}