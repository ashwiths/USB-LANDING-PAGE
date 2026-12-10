import { memo } from 'react'

const BADGES = [
  'Independent Utility',
  'Zero Third-Party Trackers',
  'Free & Local',
]

export const AboutSection = memo(function AboutSection() {
  return (
    <section
      id="about"
      className="usb-hero-shell scroll-mt-6 rounded-[22px] p-7 sm:p-10 lg:px-12 lg:py-11"
    >
      <div className="grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
        {/* Left Brand Story */}
        <div>
          <div className="text-[10.5px] font-semibold tracking-[0.18em] text-[#9ba5a0] uppercase">
            Conceived &amp; Engineered By
          </div>

          <a
            href="https://savee.space"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit AAA isolutions at savee.space"
            className="group mt-2.5 inline-flex items-baseline rounded-lg transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eab983]/60"
          >
            <h2 className="font-display text-[2rem] leading-none font-extrabold tracking-[-0.025em] text-[#f5f2eb] transition-colors group-hover:text-[#eab983] sm:text-[2.35rem]">
              AAA isolutions
            </h2>
            <span
              aria-hidden="true"
              className="ml-1.5 inline-block h-2 w-2 rounded-[2px] bg-[#eab983]"
            />
            <span
              aria-hidden="true"
              className="ml-1.5 text-sm font-medium text-[#8d9893] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#eab983]"
            >
              ↗
            </span>
          </a>

          <p className="mt-3.5 max-w-[465px] text-[13px] leading-[1.62] text-[#9ca7a2]">
            A modern digital engineering and product studio dedicated to crafting
            purposeful software, high-performance desktop experiences, and
            minimalist security utilities.
          </p>

          <div className="mt-5 flex flex-wrap gap-2.5">
            {BADGES.map((label) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#111c1e] px-3.5 py-1.5 text-[11.5px] font-medium text-[#cfd7d3]"
              >
                <svg
                  className="h-3 w-3 text-[#eab983]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 13l4 4L19 7" />
                </svg>
                <span>{label}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Right Philosophy Quote */}
        <div className="border-t border-white/8 pt-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
          <blockquote className="text-[1.12rem] leading-[1.48] font-semibold italic text-[#f0ece3] sm:text-[1.24rem]">
            &ldquo;Good design isn&rsquo;t about how much you can add, but how
            gracefully the tool gets out of your way.&rdquo;
          </blockquote>

          <div className="mt-4 flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.16em] text-[#8d9893] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e5b77e]" />
            <span>AAA isolutions Product Philosophy</span>
          </div>
        </div>
      </div>
    </section>
  )
})
