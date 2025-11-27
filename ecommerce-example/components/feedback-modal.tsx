"use client"

import type React from "react"

import { useState } from "react"
import { X, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Product } from "@/lib/types"
import { cn } from "@/lib/utils"

interface FeedbackModalProps {
  product: Product
  isOpen: boolean
  onClose: () => void
}

export default function FeedbackModal({ product, isOpen, onClose }: FeedbackModalProps) {
  const [rating, setRating] = useState(0)
  const [feedback, setFeedback] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would send to a backend
    console.log("[v0] Feedback submitted:", { productId: product.id, rating, feedback })
    setSubmitted(true)
    setTimeout(() => {
      onClose()
      setRating(0)
      setFeedback("")
      setSubmitted(false)
    }, 2000)
  }

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-40 bg-black/50",
          isOpen ? "block" : "hidden"
        )}
        onClick={onClose}
      />
      <dialog
        className={cn(
          "fixed inset-0 z-50 flex items-center justify-center p-4 bg-transparent",
          isOpen ? "block" : "hidden"
        )}
        onClick={handleBackdropClick}
      >
        <div className="bg-card rounded-lg border border-border max-w-md w-full shadow-lg" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-bold text-foreground">Share Your Feedback</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-6 text-center">
            <p className="text-lg font-semibold text-foreground mb-2">Thank you!</p>
            <p className="text-muted-foreground">Your feedback has been received.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <p className="text-sm font-semibold text-foreground mb-2">Product: {product.name}</p>
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground block mb-2">Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="transition-transform hover:scale-110"
                  >
                    <Star className={`w-8 h-8 ${star <= rating ? "fill-accent text-accent" : "text-border"}`} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground block mb-2">Your Feedback</label>
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Tell us what you think about this product..."
                className="w-full p-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                rows={4}
              />
            </div>

            <div className="flex gap-2 pt-4">
              <Button type="button" variant="outline" onClick={onClose} className="flex-1 bg-transparent">
                Cancel
              </Button>
              <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90" disabled={!rating || !feedback}>
                Submit Feedback
              </Button>
            </div>
          </form>
        )}
        </div>
      </dialog>
    </>
  )
}
