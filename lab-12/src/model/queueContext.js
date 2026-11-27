import { createContext, use } from 'react'

export const QueueContext = createContext(null)
export const QueueDispatchContext = createContext(null)

/** { queue, canUndo, canRedo } з найближчого QueueProvider. */
export function useQueue() {
  const value = use(QueueContext)
  if (!value) {
    throw new Error('useQueue must be used within a QueueProvider')
  }
  return value
}

/** dispatch ред'юсера черги з найближчого QueueProvider. */
export function useQueueDispatch() {
  const dispatch = use(QueueDispatchContext)
  if (!dispatch) {
    throw new Error('useQueueDispatch must be used within a QueueProvider')
  }
  return dispatch
}
