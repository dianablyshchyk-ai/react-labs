import { useState } from 'react'
import { createStore } from 'zustand'
import { loadOrders } from '../data/orders.js'
import { QueueStoreContext } from './queueContext.js'
import { createInitialState, queueReducer } from './queueReducer.js'
import { createHistory, withUndo } from './withUndo.js'

const undoableQueue = withUndo(queueReducer)

function createQueueStore() {
  return createStore((set) => ({
    history: createHistory(createInitialState(loadOrders())),
    dispatch: (action) =>
      set((state) => ({ history: undoableQueue(state.history, action) })),
  }))
}

export default function QueueProvider({ children }) {
  const [store] = useState(createQueueStore)

  return <QueueStoreContext value={store}>{children}</QueueStoreContext>
}
