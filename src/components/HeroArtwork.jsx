import heroArtwork from '../assets/usb-guard-hero.jpg'

export function HeroArtwork() {
  return (
    <div className="hero-artwork-reveal usb-artwork-frame relative flex aspect-[1/1.02] w-full items-center justify-center overflow-hidden rounded-[18px]">
      <img
        src={heroArtwork}
        alt="Armored USB pendrive docked over a hexagonal security scanner with glowing holographic rings"
        className="h-full w-full object-cover object-center select-none"
        draggable="false"
      />

      {/* Subtle animated holographic radar shimmer over the central scan rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="animate-pulse-soft absolute top-[18%] h-[42%] w-[56%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(245,200,123,0.14)_0%,transparent_70%)] blur-md" />
        <svg
          className="animate-radar-slow absolute top-[12%] h-[44%] w-[64%] opacity-40"
          viewBox="0 0 240 160"
          fill="none"
        >
          <ellipse
            cx="120"
            cy="80"
            rx="102"
            ry="52"
            stroke="#f5ca82"
            strokeWidth="0.9"
            strokeDasharray="6 10"
          />
        </svg>
        <svg
          className="animate-radar-reverse absolute top-[16%] h-[36%] w-[52%] opacity-35"
          viewBox="0 0 200 130"
          fill="none"
        >
          <ellipse
            cx="100"
            cy="65"
            rx="80"
            ry="38"
            stroke="#eab983"
            strokeWidth="0.8"
            strokeDasharray="2 7"
          />
        </svg>
      </div>

      {/* Subtle inner vignette to match container depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[18px] shadow-[inset_0_0_40px_rgba(7,12,14,0.45)]"
      />
    </div>
  )
}
