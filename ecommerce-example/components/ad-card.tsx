"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

export default function AdCard() {
  const [imageUrl, setImageUrl] = useState<string>("/placeholder.svg")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Fetch a random image from Unsplash
    // Using Unsplash Source API (deprecated but still works) for simplicity
    // Alternative: could use Unsplash API with client ID if available
    const randomSeed = Math.floor(Math.random() * 1000000)
    const unsplashUrl = `https://cover.sli.dev/?random=${randomSeed}`
    
    setImageUrl(unsplashUrl)
    setIsLoading(false)
  }, [])

  return (
    <div className="group cursor-pointer h-full flex flex-col rounded-lg border border-border bg-card hover:border-primary/50 transition-all duration-300 overflow-hidden">
      {/* Image Container */}
      <div className="relative w-full h-48 bg-secondary/30 overflow-hidden">
        {isLoading ? (
          <div className="w-full h-full bg-secondary/50 animate-pulse" />
        ) : (
          <Image
            src={imageUrl}
            alt="Advertisement"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            unoptimized={imageUrl.startsWith("https://source.unsplash.com")}
          />
        )}
        <div className="absolute top-2 left-2">
          <span className="bg-accent text-background text-xs font-bold px-2 py-1 rounded">Ad</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 flex flex-col">
        <h3 className="font-semibold text-foreground truncate mb-1 group-hover:text-primary transition">
          Special Offer
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3 flex-1">
          Discover amazing deals and exclusive offers just for you!
        </p>
        <div className="mt-auto">
          <button className="w-full px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-semibold text-sm">
            Learn More
          </button>
        </div>
      </div>
    </div>
  )
}

