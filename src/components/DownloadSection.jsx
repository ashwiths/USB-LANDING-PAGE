import { memo, useEffect, useState } from 'react'

const EXE_PATH = '/downloads/usb-guard.exe'
const EXE_FILENAME = 'usb-guard.exe'
const EXE_SIZE = '6.29 MB'
const EXE_VERSION = 'v0.1.0'
const EXE_SHA256 =
  '3ff6fcc6336531de53c49f59477c7c850aa4d9f001ed68d9aa3e4c476fe608d8'

const SPECS = [
  { label: 'File Size', value: EXE_SIZE },
  { label: 'Platform', value: 'Windows 10 / 11 (x64)' },
  { label: 'Runtime', value: 'Static VC++ Binary' },
]

const CHECKLIST = [
  {
    title: 'Windows Defender Active',
    detail: (
      <>
        Runs local scans via{' '}
        <span className="font-mono text-[#e5b982]">MpCmdRun.exe</span> before
        unlocking any container.
      </>
    ),
  },
  {
    title: 'VeraCrypt Installed',
    detail: (
      <>
        Required for creating and mounting{' '}
        <span className="font-mono text-[#e5b982]">USBGuardVault.hc</span>{' '}
        AES-256 vaults.
      </>
    ),
  },
  {
    title: 'UAC Administrator Elevation',
    detail:
      'Grants safe Win32 USB volume access while keeping C: strictly protected.',
  },
]

export const DownloadSection = memo(function DownloadSection({
  onDownloadStarted,
}) {
  const [copiedHash, setCopiedHash] = useState(false)

  useEffect(() => {
    if (!copiedHash) return
    const timer = setTimeout(() => setCopiedHash(false), 2000)
    return () => clearTimeout(timer)
  }, [copiedHash])

  const handleCopySha = async () => {
    try {
      await navigator.clipboard.writeText(EXE_SHA256)
      setCopiedHash(true)
    } catch {
      setCopiedHash(false)
    }
  }

  return (
    <section
      id="download"
      className="usb-hero-shell scroll-mt-6 rounded-[22px] p-6 sm:p-8 lg:p-10"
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
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3v12m0 0l-4.5-4.5M12 15l4.5-4.5" />
              <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
            </svg>
            <span>Windows Desktop Release</span>
          </div>
          <h2 className="font-display mt-1.5 text-[1.6rem] font-bold tracking-[-0.02em] text-[#f5f2eb] sm:text-[1.85rem]">
            Download USB Guard (.exe)
          </h2>
        </div>

        <p className="max-w-[410px] text-[12.5px] leading-[1.6] text-[#98a49f] sm:text-[13px]">
          Grab the standalone compiled release binary built with Tauri v2 and
          Rust—no installer bloat, no cloud account, and zero telemetry.
        </p>
      </div>

      {/* Main Download Grid */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-[1.18fr_0.82fr]">
        {/* Primary Executable Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#d9ab73]/28 bg-[#0f1c1f] p-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#8e6d47]/55 bg-[#27221c] text-[#eab983]">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.85"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 2.5L4.5 5.6V11.3C4.5 16.2 7.7 20.6 12 22C16.3 20.6 19.5 16.2 19.5 11.3V5.6L12 2.5Z" />
                    <path d="M12 8v6m0 0l-2.5-2.5M12 14l2.5-2.5" />
                  </svg>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[16px] font-bold text-[#f5f2eb]">
                      {EXE_FILENAME}
                    </span>
                    <span className="rounded-full border border-[#eab983]/35 bg-[#eab983]/12 px-2.5 py-0.5 text-[10.5px] font-semibold tracking-wide text-[#eab983]">
                      {EXE_VERSION} · Release
                    </span>
                  </div>
                  <p className="mt-0.5 text-[12px] text-[#95a29d]">
                    Portable Windows executable &middot; Direct local launch
                  </p>
                </div>
              </div>
            </div>

            {/* Specs Row */}
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl border border-white/8 bg-[#0b1518] px-3.5 py-2.5"
                >
                  <div className="text-[10.5px] font-semibold tracking-[0.12em] text-[#7f8c87] uppercase">
                    {spec.label}
                  </div>
                  <div className="mt-0.5 text-[12.5px] font-semibold text-[#eef1ef]">
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Primary Download CTA & Checksum Copy */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={EXE_PATH}
                download={EXE_FILENAME}
                onClick={onDownloadStarted}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl bg-[#eab983] px-6 py-3 text-[13.5px] font-semibold text-[#171614] shadow-[0_8px_22px_rgba(234,185,131,0.2)] transition hover:bg-[#f1c491] active:scale-[0.99]"
              >
                <svg
                  className="h-4 w-4 text-[#171614]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 4v11m0 0l-4-4m4 4l4-4" />
                  <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
                </svg>
                <span>
                  Download {EXE_FILENAME} ({EXE_SIZE})
                </span>
              </a>

              <button
                type="button"
                onClick={handleCopySha}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/12 bg-[#122125] px-4 py-3 text-[12.5px] font-semibold text-[#e6ecea] transition hover:border-[#d9ab73]/45 hover:bg-[#172b30]"
              >
                <span>{copiedHash ? 'SHA-256 Copied ✓' : 'Copy SHA-256'}</span>
              </button>
            </div>
          </div>

          {/* SHA-256 Verification Bar */}
          <div className="mt-5 flex flex-col gap-1 rounded-xl border border-white/8 bg-[#0b1417] px-3.5 py-2.5 sm:flex-row sm:items-center sm:gap-2.5">
            <span className="shrink-0 text-[10.5px] font-semibold tracking-[0.14em] text-[#d9ab73] uppercase">
              SHA-256
            </span>
            <code className="font-mono text-[11px] break-all text-[#9fb0aa]">
              {EXE_SHA256}
            </code>
          </div>
        </div>

        {/* Right Column Requirements Checklist */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/8 bg-[#0f1c1f] p-6">
          <div>
            <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-[#f3efe7]">
              Before You Run {EXE_FILENAME}
            </h3>

            <ul className="mt-4 space-y-3.5">
              {CHECKLIST.map((item, idx) => (
                <li
                  key={item.title}
                  className="flex items-start gap-3 rounded-xl border border-white/6 bg-[#0c1619] p-3.5"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[#8e6d47]/45 bg-[#27221c] font-mono text-[10.5px] font-bold text-[#eab983]">
                    {idx + 1}
                  </span>
                  <div>
                    <div className="text-[12.5px] font-semibold text-[#eef1ef]">
                      {item.title}
                    </div>
                    <p className="mt-0.5 text-[11.5px] leading-[1.55] text-[#8f9b96]">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 flex items-center gap-2 border-t border-white/7 pt-3.5 text-[11px] font-medium text-[#8fa09a]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#eab983]" />
            <span>Verified local build &middot; Ready for Windows 10 &amp; 11</span>
          </div>
        </div>
      </div>
    </section>
  )
})
