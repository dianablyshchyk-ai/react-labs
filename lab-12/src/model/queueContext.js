import { createContext } from 'react'

export const QueueContext = createContext(null)
export const QueueDispatchContext = createContext(null)

/** { queue, canUndo, canRedo } з найближчого QueueProvider. */
export function useQueue() {
  throw new Error('Not implemented: useQueue')
}

/** dispatch ред'юсера черги з найближчого QueueProvider. */
export function useQueueDispatch() {
  throw new Error('Not implemented: useQueueDispatch')
}