"use client"
import useSWR from "swr"

export interface CartItem {
  id: number
  productId: number
  quantity: number
  addedAt: number
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function useCart() {
  const { data: items = [], mutate } = useSWR<CartItem[]>("/api/cart", fetcher, {
    revalidateOnFocus: false,
  })

  const addItem = async (productId: number, quantity = 1) => {
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity }),
      })
      if (res.ok) {
        mutate()
      }
    } catch (error) {
      console.error("[v0] Error adding to cart:", error)
    }
  }

  const removeItem = async (productId: number) => {
    try {
      const res = await fetch(`/api/cart/${productId}`, { method: "DELETE" })
      if (res.ok) {
        mutate()
      }
    } catch (error) {
      console.error("[v0] Error removing from cart:", error)
    }
  }

  const updateQuantity = async (productId: number, quantity: number) => {
    try {
      const res = await fetch(`/api/cart/${productId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity }),
      })
      if (res.ok) {
        mutate()
      }
    } catch (error) {
      console.error("[v0] Error updating cart:", error)
    }
  }

  const clearCart = async () => {
    try {
      for (const item of items) {
        await fetch(`/api/cart/${item.productId}`, { method: "DELETE" })
      }
      mutate()
    } catch (error) {
      console.error("[v0] Error clearing cart:", error)
    }
  }

  return {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    isHydrated: true,
  }
}
