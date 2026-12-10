import { memo } from 'react'

export const BackgroundDecor = memo(function BackgroundDecor() {
  return (
    <div
      aria-hidden="true"
      className="usb-page-bg pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Left side geometric cyber-circuit border art */}
      <svg
        className="absolute top-0 left-0 h-full w-[160px] opacity-40 max-[1380px]:opacity-25 max-md:hidden"
        viewBox="0 0 160 900"
        fill="none"
        preserveAspectRatio="xMinYMid slice"
        shapeRendering="optimizeSpeed"
      >
        <path d="M18 40 V860" stroke="#9f7748" strokeOpacity="0.28" strokeWidth="1" />
        <path d="M36 90 V810" stroke="#a0b4af" strokeOpacity="0.14" strokeWidth="1" />
        <path
          d="M0 320 L58 378 L58 522 L0 580"
          stroke="#d9a568"
          strokeOpacity="0.34"
          strokeWidth="1.2"
        />
        <path
          d="M0 356 L42 398 L42 502 L0 544"
          stroke="#dcaf73"
          strokeOpacity="0.24"
          strokeWidth="1"
        />
        <path
          d="M0 240 L26 266 V310 M0 660 L26 634 V590"
          stroke="#8ca5a0"
          strokeOpacity="0.2"
          strokeWidth="1"
        />
        <circle cx="58" cy="450" r="3" fill="#dca96b" fillOpacity="0.5" />
        <circle cx="26" cy="310" r="2.2" fill="#9fb5b0" fillOpacity="0.4" />
        <circle cx="26" cy="590" r="2.2" fill="#9fb5b0" fillOpacity="0.4" />
      </svg>

      {/* Right side geometric cyber-circuit border art */}
      <svg
        className="absolute top-0 right-0 h-full w-[160px] opacity-40 max-[1380px]:opacity-25 max-md:hidden"
        viewBox="0 0 160 900"
        fill="none"
        preserveAspectRatio="xMaxYMid slice"
        shapeRendering="optimizeSpeed"
      >
        <path d="M142 40 V860" stroke="#9f7748" strokeOpacity="0.28" strokeWidth="1" />
        <path d="M124 90 V810" stroke="#a0b4af" strokeOpacity="0.14" strokeWidth="1" />
        <path
          d="M160 320 L102 378 L102 522 L160 580"
          stroke="#d9a568"
          strokeOpacity="0.34"
          strokeWidth="1.2"
        />
        <path
          d="M160 356 L118 398 L118 502 L160 544"
          stroke="#dcaf73"
          strokeOpacity="0.24"
          strokeWidth="1"
        />
        <path
          d="M160 240 L134 266 V310 M160 660 L134 634 V590"
          stroke="#8ca5a0"
          strokeOpacity="0.2"
          strokeWidth="1"
        />
        <circle cx="102" cy="450" r="3" fill="#dca96b" fillOpacity="0.5" />
        <circle cx="134" cy="310" r="2.2" fill="#9fb5b0" fillOpacity="0.4" />
        <circle cx="134" cy="590" r="2.2" fill="#9fb5b0" fillOpacity="0.4" />
      </svg>
    </div>
  )
})
