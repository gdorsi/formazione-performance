import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export default function HeroSection() {
  const heroImage = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1600&h=900&fit=crop"

  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground leading-tight text-balance">
                Experience Premium Quality
              </h1>
              <p className="text-lg text-muted-foreground text-balance">
                Discover our curated collection of premium products designed for modern living. Handpicked excellence,
                delivered to you.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/products">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Shop Now
                </Button>
              </Link>
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </div>
          </div>
          <div className="relative w-full h-96 rounded-lg overflow-hidden">
            <Image
              src={heroImage || "/placeholder.svg"}
              alt="Featured Collection"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
