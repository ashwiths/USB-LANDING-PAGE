import { memo } from 'react'
import heroArtwork from '../assets/usb-guard-hero.jpg'

export const HeroArtwork = memo(function HeroArtwork() {
  return (
    <div className="hero-artwork-reveal usb-artwork-frame relative flex aspect-square max-h-[530px] w-full items-center justify-center overflow-hidden rounded-[18px]">
      <img
        src={heroArtwork}
        alt="Armored USB pendrive docked over a hexagonal security scanner with glowing holographic rings"
        width={1024}
        height={1024}
        decoding="async"
        className="h-full w-full object-cover object-center select-none"
        draggable="false"
      />
    </div>
  )
})
