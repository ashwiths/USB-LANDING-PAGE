import { memo } from 'react'
import { ShieldBadge } from './ShieldBadge'

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'workspace', label: 'Workspace' },
  { id: 'features', label: 'Features' },
  { id: 'how-to-use', label: 'How to Use' },
  { id: 'about', label: 'About' },
]

export const Footer = memo(function Footer({ onNavSelect, onBackToTop }) {
  return (
    <footer className="relative z-10 mt-10 w-full border-t border-white/8 bg-[#0b100f]">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6 lg:px-8">
        {/* Main Footer Row */}
        <div className="flex flex-col justify-between gap-6 py-8 md:flex-row md:items-center">
          {/* Left Brand */}
          <div className="flex items-center gap-3.5">
            <ShieldBadge />
            <div className="leading-snug">
              <div className="text-[14px] font-bold text-[#f3efe7]">
                USB Guard
              </div>
              <div className="text-[12px] text-[#8d9893]">
                A minimalist, privacy-first USB security utility engineered by{' '}
                <a
                  href="https://savee.space"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#eab983] transition-colors hover:text-[#f5cfa1] hover:underline"
                >
                  AAA isolutions.
                </a>
              </div>
            </div>
          </div>

          {/* Center Nav + LOCAL-ONLY */}
          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px]"
          >
            {FOOTER_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavSelect(item.id)}
                className="cursor-pointer text-[#b2bbb6] transition-colors hover:text-[#f5f2eb]"
              >
                {item.label}
              </button>
            ))}
            <span aria-hidden="true" className="text-[#4a5450]">
              /
            </span>
            <span className="text-[11px] font-semibold tracking-[0.14em] text-[#7f8a85] uppercase">
              Local-Only
            </span>
          </nav>

          {/* Right Back to Top Pill */}
          <div>
            <button
              type="button"
              onClick={onBackToTop}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-[#171f1d] px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-[#d4dcd8] uppercase transition hover:border-[#eab983]/45 hover:text-[#f5f2eb]"
            >
              <span>Back to Top</span>
              <span aria-hidden="true">↑</span>
            </button>
          </div>
        </div>

        {/* Bottom Copyright Hairline Row */}
        <div className="flex flex-col justify-between gap-2 border-t border-white/6 py-5 text-[10.5px] tracking-[0.14em] text-[#6d7873] uppercase sm:flex-row sm:items-center">
          <div>
            &copy; 2026 USB GUARD. CONCEIVED &amp; POWERED BY{' '}
            <a
              href="https://savee.space"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#abb5b0] transition-colors hover:text-[#eab983]"
            >
              AAA isolutions
            </a>
            .
          </div>
          <div>AES + SHA-512 &middot; WINDOWS DEFENDER &middot; ZERO TELEMETRY</div>
        </div>
      </div>
    </footer>
  )
})
