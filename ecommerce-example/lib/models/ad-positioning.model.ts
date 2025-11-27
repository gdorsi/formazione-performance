export interface AdPosition {
  position: number
  breakpoint: "mobile" | "tablet" | "desktop" | "tablet-desktop"
  visibilityClass: string
}

export interface AdPositioningConfig {
  positions: AdPosition[]
}

// Ad positioning configuration
// Mobile: positions 2, 4, 6
// Tablet: positions 3, 9, 12
// Desktop: positions 9, 15, 21
export async function getAdPositioningConfig(): Promise<AdPositioningConfig> {

// Simulate a slow database query
await new Promise((resolve) => setTimeout(resolve, 500))
    
  return {
    positions: [
      // Mobile only: show on mobile, hide on tablet+
      { position: 1, breakpoint: "mobile", visibilityClass: "block sm:hidden" },
      { position: 4, breakpoint: "mobile", visibilityClass: "block sm:hidden" },
      { position: 6, breakpoint: "mobile", visibilityClass: "block sm:hidden" },
      // Tablet only: hide on mobile, show on tablet, hide on desktop
      { position: 3, breakpoint: "tablet", visibilityClass: "hidden sm:block lg:hidden" },
      { position: 12, breakpoint: "tablet", visibilityClass: "hidden sm:block lg:hidden" },
      // Position 9: show on tablet and desktop (not mobile)
      { position: 1, breakpoint: "tablet-desktop", visibilityClass: "hidden sm:block" },
      // Desktop only: hide on mobile/tablet, show on desktop
      { position: 4, breakpoint: "desktop", visibilityClass: "hidden lg:block" },
      { position: 9, breakpoint: "desktop", visibilityClass: "hidden lg:block" },
    ],
  }
}

export function getAdVisibilityClass(position: number, config: AdPositioningConfig): string {
  const adPosition = config.positions.find((ap) => ap.position === position)
  return adPosition?.visibilityClass || "hidden"
}

