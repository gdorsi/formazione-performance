"use client"

import type React from "react"

import Link from "next/link"
import Image from "next/image"
import { Star, ShoppingCart, Heart, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/use-cart"
import { useFavorites } from "@/hooks/use-favorites"
import type { Product } from "@/lib/types"
import { useState } from "react"
import FeedbackModal from "@/components/feedback-modal"

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()
  const { isFavorite, toggleFavorite } = useFavorites()
  const [isCartAdded, setIsCartAdded] = useState(false)
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem(product.id, 1)
    setIsCartAdded(true)
    setTimeout(() => setIsCartAdded(false), 2000)
  }

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    toggleFavorite(product.id)
  }

  const handleFeedbackClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsFeedbackOpen(true)
  }

  return (
    <Link href={`/products/${product.id}`}>
      <div className="group cursor-pointer h-full flex flex-col rounded-lg border border-border bg-card hover:border-primary/50 transition-all duration-300 overflow-hidden">
        {/* Image Container */}
        <div className="relative w-full h-48 bg-secondary/30 overflow-hidden">
          <Image
            src={product.imageUrl || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute top-2 left-2 flex gap-1">
            {Boolean(product.bestseller) && (
              <span className="bg-accent text-background text-xs font-bold px-2 py-1 rounded">Bestseller</span>
            )}
            {Boolean(product.eco_friendly) && (
              <span className="bg-green-600 text-white text-xs font-bold px-2 py-1 rounded">Eco</span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-4 flex flex-col">
          <h3 className="font-semibold text-foreground truncate mb-1 group-hover:text-primary transition">
            {product.name}
          </h3>

          <div className="text-xs text-muted-foreground mb-2 space-y-0.5">
            <p>{product.brand}</p>
            <p>
              {product.material} • {product.color}
            </p>
            {product.warranty > 0 && <p>{product.warranty} month warranty</p>}
          </div>

          <p className="text-sm text-muted-foreground line-clamp-2 mb-3 flex-1">{product.description}</p>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-border"}`}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">({product.reviews})</span>
          </div>

          {/* Price and Actions */}
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="text-lg font-bold text-primary">${product.price.toFixed(2)}</div>
              {product.originalPrice > product.price && (
                <div className="text-xs text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</div>
              )}
            </div>
            <div className="flex gap-1">
              <Button
                size="sm"
                variant="ghost"
                className="ml-2"
                onClick={handleToggleFavorite}
                title={isFavorite(product.id) ? "Remove from favorites" : "Add to favorites"}
              >
                <Heart className={`w-4 h-4 ${isFavorite(product.id) ? "fill-destructive text-destructive" : ""}`} />
              </Button>
              <Button size="sm" variant="ghost" onClick={handleFeedbackClick} title="Share feedback">
                <MessageSquare className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="ghost" onClick={handleAddToCart} title="Add to cart">
                <ShoppingCart className={`w-4 h-4 ${isCartAdded ? "text-accent" : ""}`} />
              </Button>
            </div>
          </div>
        </div>
      </div>
      <FeedbackModal product={product} isOpen={isFeedbackOpen} onClose={() => setIsFeedbackOpen(false)} />
    </Link>
  )
}
