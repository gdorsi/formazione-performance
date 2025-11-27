"use client"

import { useState, useMemo, Fragment } from "react"
import useSWR from "swr"
import ProductCard from "@/components/product-card"
import AdCard from "@/components/ad-card"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { AdPositioningConfig } from "@/lib/models/ad-positioning.model"
import { getAdVisibilityClass } from "@/lib/models/ad-positioning.model"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function ProductsPage() {
  const [sortBy, setSortBy] = useState<"price-low" | "price-high" | "rating" | "newest">("newest")
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000])
  const [showFilters, setShowFilters] = useState(false)

  // Fetch products from API instead of fixture data
  const { data: apiProducts = [], isLoading } = useSWR("/api/products?limit=100", fetcher)
  
  // Fetch ad positioning config from API
  const { data: adConfig } = useSWR<AdPositioningConfig>("/api/ads/positioning", fetcher)

  const filtered = useMemo(() => {
    return apiProducts
      .filter((p: any) => p.price >= priceRange[0] && p.price <= priceRange[1])
      .sort((a: any, b: any) => {
        switch (sortBy) {
          case "price-low":
            return a.price - b.price
          case "price-high":
            return b.price - a.price
          case "rating":
            return b.rating - a.rating
          default:
            return b.id - a.id
        }
      })
  }, [sortBy, priceRange, apiProducts])

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">All Products</h1>
        <p className="text-muted-foreground">{filtered.length} products available</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className={`lg:block ${showFilters ? "block" : "hidden"} space-y-6`}>
          <div>
            <h3 className="font-semibold text-foreground mb-4">Filters</h3>
            <button
              onClick={() => setShowFilters(false)}
              className="text-sm text-muted-foreground hover:text-foreground lg:hidden mb-4"
            >
              Hide Filters
            </button>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4 flex items-center justify-between">
              Sort By
              <ChevronDown className="w-4 h-4" />
            </h4>
            <div className="space-y-2">
              {[
                { value: "newest" as const, label: "Newest" },
                { value: "price-low" as const, label: "Price: Low to High" },
                { value: "price-high" as const, label: "Price: High to Low" },
                { value: "rating" as const, label: "Highest Rated" },
              ].map((option) => (
                <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="sort"
                    value={option.value}
                    checked={sortBy === option.value}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    className="w-4 h-4"
                  />
                  <span className="text-sm text-muted-foreground hover:text-foreground">{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4 flex items-center justify-between">
              Price Range
              <ChevronDown className="w-4 h-4" />
            </h4>
            <div className="space-y-3">
              <div>
                <label className="text-sm text-muted-foreground">Min: ${priceRange[0]}</label>
                <input
                  type="range"
                  min="0"
                  max="1000"
                  value={priceRange[0]}
                  onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Max: ${priceRange[1]}</label>
                <input
                  type="range"
                  min="0"
                  max="1000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <Button onClick={() => setPriceRange([0, 1000])} variant="outline" className="w-full">
            Reset Filters
          </Button>
        </div>

        {/* Products Grid */}
        <div className="lg:col-span-3">
          <div className="lg:hidden mb-4">
            <Button onClick={() => setShowFilters(true)} variant="outline" className="w-full">
              Show Filters
            </Button>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(9)].map((_, i) => (
                <Skeleton key={i} className="h-64" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((product: any, index: number) => {
                // Calculate display index (1-based position in the grid)
                const displayIndex = index + 1
                
                // Get ad visibility class from API config
                const adClasses = adConfig 
                  ? getAdVisibilityClass(displayIndex, adConfig)
                  : "hidden"

                return (
                  <Fragment key={product.id}>
                    {/* Show ad before product at specified positions */}
                    {adClasses !== "hidden" && (
                      <div className={adClasses}>
                        <AdCard />
                      </div>
                    )}
                    <ProductCard product={product} />
                  </Fragment>
                )
              })}
            </div>
          )}

          {!isLoading && filtered.length === 0 && (
            <div className="col-span-3 text-center py-12">
              <p className="text-lg text-muted-foreground">No products found matching your filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
