import { memo } from 'react'

const STEPS = [
  {
    number: '01',
    title: 'Launch with Administrator Rights',
    description: (
      <>
        Open the compiled{' '}
        <span className="font-mono text-[#e5b982]">usb-guard.exe</span> (which
        prompts UAC automatically) or click{' '}
        <span className="font-medium text-[#e5b982]">
          Relaunch as Administrator
        </span>{' '}
        in dev mode. Ensure VeraCrypt is installed so the header reads{' '}
        <span className="font-medium text-[#e5b982]">VeraCrypt Ready</span>.
      </>
    ),
  },
  {
    number: '02',
    title: 'Insert USB & Confirm Virus Scan',
    description: (
      <>
        Plug in your pendrive and choose{' '}
        <span className="font-medium text-[#e5b982]">Yes, Scan USB Now</span>{' '}
        when prompted. If clean, you advance straight to your vault; if a virus
        is found, infected paths are shown with quarantine controls.
      </>
    ),
  },
  {
    number: '03',
    title: 'Create Encrypted Vault with PIN',
    description: (
      <>
        In <span className="font-medium text-[#e5b982]">Create Vault</span>,
        choose your USB drive, container size (keep under 4G on FAT32 drives),
        filesystem, and a 6–64 character PIN, then click{' '}
        <span className="font-medium text-[#e5b982]">
          Create Encrypted Vault
        </span>
        .
      </>
    ),
  },
  {
    number: '04',
    title: 'Unlock to Access, Lock Before Unplugging',
    description: (
      <>
        Switch to <span className="font-medium text-[#e5b982]">Unlock</span>,
        select an unused drive letter (e.g.,{' '}
        <span className="font-mono text-[#e5b982]">Z:</span>), and enter your
        PIN to mount your private drive. When finished, open{' '}
        <span className="font-medium text-[#e5b982]">Lock</span> and click{' '}
        <span className="font-medium text-[#e5b982]">Lock &amp; Dismount</span>.
      </>
    ),
  },
]

export const HowToUseSection = memo(function HowToUseSection() {
  return (
    <section
      id="how-to-use"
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
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H12v17H4.5A2.5 2.5 0 0 0 2 22V5.5z" />
              <path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H12v17h7.5a2.5 2.5 0 0 1 2.5 2V5.5z" />
            </svg>
            <span>Quick Guide</span>
          </div>
          <h2 className="font-display mt-1.5 text-[1.6rem] font-bold tracking-[-0.02em] text-[#f5f2eb] sm:text-[1.85rem]">
            How to Use USB Guard
          </h2>
        </div>

        <p className="max-w-[390px] text-[12.5px] leading-[1.6] text-[#98a49f] sm:text-[13px]">
          Follow these four steps to scan any inserted USB drive for malware and
          lock your files inside a PIN-protected VeraCrypt vault.
        </p>
      </div>

      {/* 4 Numbered Steps Grid */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {STEPS.map((step) => (
          <article
            key={step.number}
            className="flex items-start gap-4 rounded-2xl border border-white/8 bg-[#0f1c1f] p-5 transition-colors duration-200 hover:border-[#d9ab73]/40 hover:bg-[#112024] sm:p-6"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#8e6d47]/45 bg-[#27221c] font-mono text-[12px] font-bold text-[#eab983]">
              {step.number}
            </div>

            <div>
              <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-[#f3efe7]">
                {step.title}
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-[1.62] text-[#95a29d]">
                {step.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
})
