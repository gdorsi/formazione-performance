"use client"

import { Star, ChevronLeft, ChevronRight } from "lucide-react"
import { useState, useMemo } from "react"
import type { Review } from "@/lib/types"
import { Button } from "@/components/ui/button"

const REVIEWS_PER_PAGE = 5

export default function ReviewsSection({ reviews = [] }: { reviews?: Review[] }) {
  const [sortBy, setSortBy] = useState<"helpful" | "recent" | "rating-high" | "rating-low">("helpful")
  const [currentPage, setCurrentPage] = useState(1)

  const sortedReviews = useMemo(() => {
    return [...reviews].sort((a, b) => {
      switch (sortBy) {
        case "helpful":
          return b.helpful - a.helpful
        case "recent":
          return new Date(b.date).getTime() - new Date(a.date).getTime()
        case "rating-high":
          return b.rating - a.rating
        case "rating-low":
          return a.rating - b.rating
        default:
          return 0
      }
    })
  }, [reviews, sortBy])

  const totalPages = Math.ceil(sortedReviews.length / REVIEWS_PER_PAGE)
  const startIndex = (currentPage - 1) * REVIEWS_PER_PAGE
  const endIndex = startIndex + REVIEWS_PER_PAGE
  const paginatedReviews = sortedReviews.slice(startIndex, endIndex)

  // Reset to page 1 when sort changes
  const handleSortChange = (option: typeof sortBy) => {
    setSortBy(option)
    setCurrentPage(1)
  }

  const averageRating =
    reviews.length > 0 ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1) : 0
  const ratingDistribution = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: reviews.filter((r) => Math.floor(r.rating) === rating).length,
    percentage: (reviews.filter((r) => Math.floor(r.rating) === rating).length / reviews.length) * 100,
  }))

  return (
    <div className="mt-12 pt-12 border-t border-border">
      <h2 className="text-2xl font-bold text-foreground mb-8">Customer Reviews</h2>

      {reviews.length === 0 ? (
        <p className="text-muted-foreground py-8 text-center">No reviews yet. Be the first to review this product!</p>
      ) : (
        <div className="space-y-8">
          {/* Rating Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-6 bg-secondary/30 rounded-lg">
            <div>
              <div className="text-5xl font-bold text-foreground mb-2">{averageRating}</div>
              <div className="flex gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < Math.floor(Number(averageRating)) ? "fill-accent text-accent" : "text-border"}`}
                  />
                ))}
              </div>
              <p className="text-sm text-muted-foreground">Based on {reviews.length} reviews</p>
            </div>

            {/* Rating Distribution */}
            <div className="md:col-span-2 space-y-2">
              {ratingDistribution.map(({ rating, count, percentage }) => (
                <div key={rating} className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground w-8">{rating}★</span>
                  <div className="flex-1 h-2 bg-border rounded-full overflow-hidden">
                    <div className="h-full bg-accent transition-all" style={{ width: `${percentage}%` }} />
                  </div>
                  <span className="text-sm text-muted-foreground w-8 text-right">{count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sort Controls */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {(["helpful", "recent", "rating-high", "rating-low"] as const).map((option) => (
              <Button
                key={option}
                variant={sortBy === option ? "default" : "outline"}
                size="sm"
                onClick={() => handleSortChange(option)}
                className="whitespace-nowrap"
              >
                {option === "helpful" && "Most Helpful"}
                {option === "recent" && "Most Recent"}
                {option === "rating-high" && "Highest Rated"}
                {option === "rating-low" && "Lowest Rated"}
              </Button>
            ))}
          </div>

          {/* Reviews List */}
          <div className="space-y-4">
            {paginatedReviews.map((review) => (
              <div key={review.id} className="p-4 border border-border rounded-lg hover:border-primary/50 transition">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-foreground">{review.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      by {review.author} {review.verified && <span className="text-accent ml-1">✓ Verified</span>}
                    </p>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < Math.floor(review.rating) ? "fill-accent text-accent" : "text-border"}`}
                      />
                    ))}
                  </div>
                </div>

                <p className="text-sm text-foreground mb-3">{review.content}</p>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{new Date(review.date).toLocaleDateString()}</span>
                  <div className="flex gap-3">
                    <span>{review.helpful} people found this helpful</span>
                    <Button variant="ghost" size="sm" className="h-auto p-0 text-xs">
                      Helpful
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-6 border-t border-border">
              <div className="text-sm text-muted-foreground">
                Showing {startIndex + 1}-{Math.min(endIndex, sortedReviews.length)} of {sortedReviews.length} reviews
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </Button>
                <div className="flex items-center gap-1">
                  {[...Array(totalPages)].map((_, i) => {
                    const page = i + 1
                    // Show first page, last page, current page, and pages around current
                    if (
                      page === 1 ||
                      page === totalPages ||
                      (page >= currentPage - 1 && page <= currentPage + 1)
                    ) {
                      return (
                        <Button
                          key={page}
                          variant={currentPage === page ? "default" : "outline"}
                          size="sm"
                          onClick={() => setCurrentPage(page)}
                          className="min-w-[2.5rem]"
                        >
                          {page}
                        </Button>
                      )
                    } else if (page === currentPage - 2 || page === currentPage + 2) {
                      return (
                        <span key={page} className="px-2 text-muted-foreground">
                          ...
                        </span>
                      )
                    }
                    return null
                  })}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
