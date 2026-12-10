import { memo } from 'react'

const FEATURES = [
  {
    id: 'scanner',
    title: 'Prompted USB Virus Scanner',
    icon: (
      <svg
        className="h-4.5 w-4.5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2" />
        <circle cx="11.5" cy="11.5" r="3" />
        <path d="M14 14l2.5 2.5" />
      </svg>
    ),
    description: (
      <>
        Detects newly inserted pendrives, asks your confirmation to run a real
        Windows Defender (<span className="font-mono text-[#e5b982]">MpCmdRun.exe</span>)
        scan, and takes you cleanly to your vault once clear.
      </>
    ),
  },
  {
    id: 'alerts',
    title: 'Threat Type & Path Alerts',
    icon: (
      <svg
        className="h-4.5 w-4.5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3l7 3v5.5c0 4.5-3 8.5-7 9.5-4-1-7-5-7-9.5V6l7-3z" />
        <path d="M12 8.5v5M9.8 9.8l4.4 2.4M14.2 9.8l-4.4 2.4" />
      </svg>
    ),
    description:
      'Classifies detected Trojans, Worms, Spyware, and suspicious scripts/autoruns, surfaces affected file paths in an instant alert banner, and supports one-click re-scans.',
  },
  {
    id: 'veracrypt',
    title: 'VeraCrypt Encrypted Vaults',
    icon: (
      <svg
        className="h-4.5 w-4.5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v3" />
        <path d="M3 7v10a2 2 0 0 0 2 2h6" />
        <rect x="14" y="13" width="7" height="6" rx="1.2" />
        <path d="M15.8 13v-1.3a1.7 1.7 0 0 1 3.4 0V13" />
      </svg>
    ),
    description: (
      <>
        Creates PIN-protected{' '}
        <span className="font-mono text-[#e5b982]">USBGuardVault.hc</span>{' '}
        containers using AES encryption and SHA-512 hashing with NTFS, FAT, or
        ExFAT formatting.
      </>
    ),
  },
  {
    id: 'unlock',
    title: 'PIN Unlock & Safe Dismount',
    icon: (
      <svg
        className="h-4.5 w-4.5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="5" y="11" width="14" height="9" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      </svg>
    ),
    description:
      'Mounts your encrypted USB container to any free drive letter using your PIN, and safely locks/dismounts the volume with automatic forced-dismount fallback if busy.',
  },
  {
    id: 'uac',
    title: 'UAC Elevation & C: Guardrail',
    icon: (
      <svg
        className="h-4.5 w-4.5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3l7 3v5.5c0 4.5-3 8.5-7 9.5-4-1-7-5-7-9.5V6l7-3z" />
        <path d="M9.5 12l1.8 1.8 3.5-3.6" />
      </svg>
    ),
    description:
      'Requests Windows Administrator privileges cleanly via UAC and strictly blocks any operation targeting the primary Windows system drive (C:) or read-only volumes.',
  },
  {
    id: 'rust',
    title: 'Native Rust & Zero Telemetry',
    icon: (
      <svg
        className="h-4.5 w-4.5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="7" y="7" width="10" height="10" rx="1.5" />
        <rect x="10" y="10" width="4" height="4" rx="0.5" />
        <path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4" />
      </svg>
    ),
    description:
      'Built with Tauri v2, Rust Win32 SetupAPI, and WMI queries. Your PINs are redacted from error output and never leave your machine.',
  },
]

export const FeaturesSection = memo(function FeaturesSection({ onJumpToSection }) {
  return (
    <section id="features" className="scroll-mt-6 pt-8">
      {/* Centered quick-jump pills matching Page 2 header */}
      <div className="mb-7 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => onJumpToSection('features-card')}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-[#1a2220] px-4 py-1.5 text-[12px] font-medium text-[#d4dbd7] shadow-[0_6px_16px_rgba(0,0,0,0.3)] transition-colors hover:border-[#eab983]/45 hover:text-[#f5f2eb]"
        >
          <svg
            className="h-3.5 w-3.5 text-[#b6c0bb]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
          <span>Explore Features</span>
        </button>

        <button
          type="button"
          onClick={() => onJumpToSection('how-to-use')}
          className="inline-flex cursor-pointer items-center rounded-full border border-white/12 bg-[#1a2220] px-4 py-1.5 text-[12px] font-medium text-[#d4dbd7] shadow-[0_6px_16px_rgba(0,0,0,0.3)] transition-colors hover:border-[#eab983]/45 hover:text-[#f5f2eb]"
        >
          How to Use
        </button>

        <button
          type="button"
          onClick={() => onJumpToSection('about')}
          className="inline-flex cursor-pointer items-center rounded-full border border-white/12 bg-[#1a2220] px-4 py-1.5 text-[12px] font-medium text-[#d4dbd7] shadow-[0_6px_16px_rgba(0,0,0,0.3)] transition-colors hover:border-[#eab983]/45 hover:text-[#f5f2eb]"
        >
          AAA isolutions
        </button>
      </div>

      {/* Main Features Container */}
      <div
        id="features-card"
        className="usb-hero-shell rounded-[22px] p-6 sm:p-8 lg:p-10"
      >
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/7 pb-6 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.16em] text-[#d9ab73] uppercase">
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3z" />
                <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z" />
              </svg>
              <span>Capabilities</span>
            </div>
            <h2 className="font-display mt-1.5 text-[1.6rem] font-bold tracking-[-0.02em] text-[#f5f2eb] sm:text-[1.85rem]">
              Features Built Into USB Guard
            </h2>
          </div>

          <p className="max-w-[400px] text-[12.5px] leading-[1.6] text-[#98a49f] sm:text-[13px]">
            Engineered for Windows 10 &amp; 11 (Home and Pro) combining real-time
            Defender threat scanning with portable VeraCrypt vault encryption.
          </p>
        </div>

        {/* 6 Feature Cards Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <article
              key={feature.id}
              className="group rounded-2xl border border-white/8 bg-[#0f1c1f] p-6 transition-colors duration-200 hover:border-[#d9ab73]/45 hover:bg-[#112024]"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#8e6d47]/45 bg-[#27221c] text-[#eab983] transition-colors group-hover:border-[#d9ab73]/70">
                {feature.icon}
              </div>

              <h3 className="mt-5 text-[14.5px] font-semibold tracking-[-0.01em] text-[#f3efe7]">
                {feature.title}
              </h3>

              <p className="mt-2 text-[12.5px] leading-[1.6] text-[#95a29d]">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
})
