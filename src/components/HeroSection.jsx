import { memo } from 'react'
import { HeroArtwork } from './HeroArtwork'

const FEATURE_PILLS = [
  {
    title: 'Defender Auto-Scan',
    subtitle: 'Checks drives on plug-in',
  },
  {
    title: 'AES-256 Vault',
    subtitle: 'PIN-locked VeraCrypt file',
  },
  {
    title: '100% Local',
    subtitle: 'C: protected · no cloud',
  },
]

export const HeroSection = memo(function HeroSection({
  onOpenWorkspace,
  onHowItWorks,
}) {
  return (
    <section
      id="home"
      className="usb-hero-shell relative z-10 rounded-[22px] p-5 sm:p-6"
    >
      <div className="grid items-stretch gap-7 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">
        {/* Left Column */}
        <div className="flex flex-col justify-between pt-2 pb-1 sm:px-2 lg:pt-7 lg:pr-2 lg:pb-2 lg:pl-5">
          <div>
            {/* Eyebrow badge */}
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#222926] px-3.5 py-1.5 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e6b87f]" />
              <span className="text-[10.5px] font-semibold tracking-[0.14em] text-[#cfd5d1] uppercase">
                Windows USB Security Utility
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="hero-stagger font-display mt-5 text-[1.95rem] leading-[1.09] font-extrabold tracking-[-0.025em] text-[#f5f2eb] sm:text-[2.35rem] lg:text-[2.45rem] xl:text-[2.68rem]">
              Scan Every USB Drive. Lock
              <br className="hidden sm:inline" /> Private Files Safely.
            </h1>

            {/* Subtitle */}
            <p className="hero-stagger mt-5 max-w-[530px] text-[14px] leading-[1.62] text-[#b4bdb8] sm:text-[15px]">
              When you plug in a USB pendrive, USB Guard asks permission to run
              a real Windows Defender virus scan first, warns you if any malware
              is detected, and unlocks your PIN-protected VeraCrypt vault.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-stagger mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenWorkspace}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl bg-[#eab983] px-6 py-3 text-[13.5px] font-semibold text-[#171614] shadow-[0_8px_24px_rgba(234,185,131,0.2)] transition hover:bg-[#f1c491] active:scale-[0.99]"
              >
                <span>Open USB Workspace</span>
                <svg
                  className="h-3.5 w-3.5 text-[#171614]/80"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              <button
                type="button"
                onClick={onHowItWorks}
                className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-white/12 bg-[#122125] px-6 py-3 text-[13.5px] font-semibold text-[#edf2f1] transition hover:border-white/25 hover:bg-[#172b30] active:scale-[0.99]"
              >
                How It Works
              </button>
            </div>
          </div>

          {/* Bottom 3 Feature Mini-Cards */}
          <div className="hero-stagger mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:mt-12">
            {FEATURE_PILLS.map((item) => (
              <div
                key={item.title}
                className="usb-feature-pill rounded-xl px-4 py-3.5 transition-colors hover:border-[#eab983]/30"
              >
                <div className="text-[13px] font-semibold leading-snug text-[#eef1ef]">
                  {item.title}
                </div>
                <div className="mt-0.5 text-[11.5px] leading-snug text-[#8d9893]">
                  {item.subtitle}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column Artwork */}
        <div className="flex items-center justify-center">
          <HeroArtwork />
        </div>
      </div>
    </section>
  )
})
