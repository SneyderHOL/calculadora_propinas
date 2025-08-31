import { useState } from "react"
import type { OrderItemType } from "../types"

export default function useOrder () {
  const [order, setOrder] = useState<OrderItemType[]>([])

  const addItem = () => {
    console.log("Agregando item")
  }

  return {
    addItem
  }
}