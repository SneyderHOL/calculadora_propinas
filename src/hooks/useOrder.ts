import { useState } from "react"
import type { MenuItemType, OrderItemType } from "../types"

export default function useOrder () {
  const [order, setOrder] = useState<OrderItemType[]>([])

  const addItem = (item: MenuItemType) => {
    const existedItem = order.find(orderItem => orderItem.id === item.id)
    if (existedItem) {
      const updatedOrder = order.map(orderItem => orderItem.id === item.id ?
        {...orderItem, quantity: orderItem.quantity + 1} :
        orderItem
      )
      setOrder(updatedOrder)
    } else {
      const newItem = {...item, quantity: 1}
      setOrder([...order, newItem])
    }
  }
  console.log(order)

  return {
    addItem
  }
}