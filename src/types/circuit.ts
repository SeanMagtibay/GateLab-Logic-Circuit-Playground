import type { Node } from '@xyflow/react'
import type { Bit } from '../engine/evaluate'

export type ComponentKind = 'INPUT' | 'OUTPUT' | 'AND' | 'OR' | 'NOT' | 'XOR'

export type CircuitNodeType = Node<
  { kind: ComponentKind; label?: string; value?: Bit; signal?: Bit },
  'circuit'
>