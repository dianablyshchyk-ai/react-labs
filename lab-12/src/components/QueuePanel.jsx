import { useState } from 'react'
import HistoryButtons from './HistoryButtons.jsx'
import OrderBoard from './OrderBoard.jsx'
import OrderDetails from './OrderDetails.jsx'

export default function QueuePanel() {
  const [openedId, setOpenedId] = useState(null)

  return (
    <main className="queue">
      <HistoryButtons />
      <OrderDetails orderId={openedId} onClose={() => setOpenedId(null)} />
      <OrderBoard onOpen={(order) => setOpenedId(order.id)} />
    </main>
  )
}
