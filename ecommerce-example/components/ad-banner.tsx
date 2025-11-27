export default function AdBanner() {
  return (
    <div className="w-full bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-6 my-8 text-center">
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">Advertisement</p>
        <h3 className="text-lg font-semibold text-foreground">Discover Premium Collections</h3>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          Explore our exclusive range of handpicked products with premium quality and exceptional value. Get 20% off
          your first purchase!
        </p>
        <button className="mt-3 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-semibold text-sm">
          Shop Now
        </button>
      </div>
    </div>
  )
}
