"use client"
import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function useFavorites() {
  const { data: favorites = [], mutate } = useSWR<number[]>("/api/favorites", fetcher, {
    revalidateOnFocus: false,
  })

  const addFavorite = async (productId: number) => {
    try {
      const res = await fetch("/api/favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId }),
      })
      if (res.ok) {
        mutate()
      }
    } catch (error) {
      console.error("[v0] Error adding favorite:", error)
    }
  }

  const removeFavorite = async (productId: number) => {
    try {
      const res = await fetch(`/api/favorites/${productId}`, { method: "DELETE" })
      if (res.ok) {
        mutate()
      }
    } catch (error) {
      console.error("[v0] Error removing favorite:", error)
    }
  }

  const toggleFavorite = async (productId: number) => {
    if (isFavorite(productId)) {
      await removeFavorite(productId)
    } else {
      await addFavorite(productId)
    }
  }

  const isFavorite = (productId: number) => {
    return favorites.includes(productId)
  }

  return {
    favorites,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite,
    isHydrated: true,
  }
}
