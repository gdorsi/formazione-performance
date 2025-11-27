"use client"

import Image from "next/image"
import useSWR from "swr"
import { Star, ShoppingCart, Heart, Truck, RotateCcw, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { notFound } from "next/navigation"
import { useState } from "react"
import { useCart } from "@/hooks/use-cart"
import { useFavorites } from "@/hooks/use-favorites"
import FeedbackModal from "@/components/feedback-modal"
import AdBanner from "@/components/ad-banner"
import ReviewsSection from "@/components/reviews-section"
import ImageGallery from "@/components/image-gallery"
import { Skeleton } from "@/components/ui/skeleton"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function ProductDetailPage({ productId }: { productId: string }) {
  // Fetch product from API instead of fixture data
  const { data: product, isLoading, error } = useSWR(`/api/products/${productId}`, fetcher)
  const { addItem } = useCart()
  const { isFavorite, toggleFavorite } = useFavorites()
  const [quantity, setQuantity] = useState(1)
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false)
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false)

  const { data: allProducts = [] } = useSWR("/api/products?limit=100", fetcher)

  if (error || (product === null && !isLoading)) {
    notFound()
  }

  if (isLoading) {
    return (
      <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <Skeleton className="h-96" />
          <div className="space-y-4">
            <Skeleton className="h-12 w-64" />
            <Skeleton className="h-8 w-32" />
            <Skeleton className="h-20" />
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    notFound()
  }

  const relatedProducts = allProducts.filter((p: any) => p.id !== product.id).slice(0, 4)

  const handleAddToCart = () => {
    addItem(product.id, quantity)
  }

  const handleToggleFavorite = () => {
    toggleFavorite(product.id)
  }

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        {/* Product Image Gallery */}
        <ImageGallery
          images={product.images || (product.imageUrl ? [product.imageUrl] : ["/placeholder.svg"])}
          productName={product.name}
        />

        {/* Product Details */}
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">{product.name}</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-border"}`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                {product.rating.toFixed(1)} ({product.reviews} reviews)
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-4xl font-bold text-primary">${product.price.toFixed(2)}</div>
            {product.originalPrice > product.price && (
              <div className="text-lg text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</div>
            )}
          </div>

          <div className="space-y-2">
            <div className="relative">
              <p
                className={`text-lg text-muted-foreground leading-relaxed transition-all duration-300 overflow-hidden ${
                  isDescriptionExpanded ? "max-h-none" : "max-h-32"
                }`}
              >
                {product.description}
              </p>
              {!isDescriptionExpanded && (
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent pointer-events-none" />
              )}
            </div>
            <button
              onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
              className="text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
            >
              {isDescriptionExpanded ? "Show less" : "Show more"}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 p-4 bg-secondary/30 rounded-lg">
            <div className="space-y-2 text-sm">
              <p className="text-muted-foreground">Brand</p>
              <p className="font-semibold text-foreground">{product.brand}</p>
            </div>
            <div className="space-y-2 text-sm">
              <p className="text-muted-foreground">Material</p>
              <p className="font-semibold text-foreground">{product.material}</p>
            </div>
            <div className="space-y-2 text-sm">
              <p className="text-muted-foreground">Color</p>
              <p className="font-semibold text-foreground">{product.color}</p>
            </div>
            <div className="space-y-2 text-sm">
              <p className="text-muted-foreground">Weight</p>
              <p className="font-semibold text-foreground">{product.weight} kg</p>
            </div>
            <div className="space-y-2 text-sm">
              <p className="text-muted-foreground">Dimensions</p>
              <p className="font-semibold text-foreground">
                {product.dimensionWidth}x{product.dimensionHeight}x{product.dimensionDepth} cm
              </p>
            </div>
            <div className="space-y-2 text-sm">
              <p className="text-muted-foreground">Warranty</p>
              <p className="font-semibold text-foreground">{product.warranty} months</p>
            </div>
            <div className="space-y-2 text-sm">
              <p className="text-muted-foreground">Origin</p>
              <p className="font-semibold text-foreground">{product.origin}</p>
            </div>
            <div className="space-y-2 text-sm">
              <p className="text-muted-foreground">Year</p>
              <p className="font-semibold text-foreground">{product.productionYear}</p>
            </div>
          </div>

          {/* Quantity and Actions */}
          <div className="space-y-4 pt-6 border-t border-border">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground">Quantity</label>
              <div className="flex items-center gap-4 w-32 bg-secondary/30 rounded-lg p-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="text-foreground hover:text-primary font-semibold"
                >
                  −
                </button>
                <span className="flex-1 text-center font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="text-foreground hover:text-primary font-semibold"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button size="lg" className="flex-1 bg-primary hover:bg-primary/90" onClick={handleAddToCart}>
              <ShoppingCart className="w-5 h-5 mr-2" />
              Add to Cart
            </Button>
            <Button size="lg" variant="outline" onClick={handleToggleFavorite}>
              <Heart className={`w-5 h-5 ${isFavorite(product.id) ? "fill-destructive text-destructive" : ""}`} />
            </Button>
          </div>

          <Button size="sm" variant="outline" className="w-full bg-transparent" onClick={() => setIsFeedbackOpen(true)}>
            Share Feedback
          </Button>

          {/* Trust Indicators */}
          <div className="space-y-3 pt-6 border-t border-border">
            <div className="flex items-start gap-3">
              <Truck className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-semibold text-foreground">Free Shipping</p>
                <p className="text-muted-foreground">Delivery in {product.shippingTime} days</p>
              </div>
            </div>
            {product.returnable && (
              <div className="flex items-start gap-3">
                <RotateCcw className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-semibold text-foreground">Easy Returns</p>
                  <p className="text-muted-foreground">30-day return policy</p>
                </div>
              </div>
            )}
            {product.exchange && (
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-semibold text-foreground">Exchange Available</p>
                  <p className="text-muted-foreground">Exchange for better option</p>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3 pt-6 border-t border-border">
            <div className="flex justify-between">
              <span className="text-muted-foreground">SKU:</span>
              <span className="text-foreground font-mono">{product.sku}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Category:</span>
              <span className="text-foreground">{product.category}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Stock:</span>
              <span className={product.stock > 0 ? "text-accent" : "text-destructive"}>
                {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
              </span>
            </div>
          </div>
        </div>
      </div>

      <AdBanner />

      {/* Related Products */}
      <div className="border-t border-border pt-12">
        <h2 className="text-2xl font-bold text-foreground mb-8">Related Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((p: any) => (
            <div
              key={p.id}
              className="group cursor-pointer rounded-lg border border-border bg-card hover:border-primary/50 transition-all p-4"
            >
              <div className="relative w-full h-40 bg-secondary/30 rounded mb-4 overflow-hidden">
                <Image
                  src={p.imageUrl || "/placeholder.svg"}
                  alt={p.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="font-semibold text-foreground truncate mb-1 group-hover:text-primary">{p.name}</h3>
              <p className="text-lg font-bold text-primary">${p.price.toFixed(2)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews Section */}
      <ReviewsSection reviews={product.productReviews} />

      <FeedbackModal product={product} isOpen={isFeedbackOpen} onClose={() => setIsFeedbackOpen(false)} />
    </div>
  )
}
