const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'workspace', label: 'Workspace' },
  { id: 'features', label: 'Features' },
  { id: 'how-to-use', label: 'How to Use' },
  { id: 'about', label: 'About' },
]

export function Navbar({ activeNav, onNavSelect, onActionClick, isScanning }) {
  return (
    <header className="nav-reveal usb-nav-shell relative z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-2.5 sm:px-5">
      {/* Left Brand */}
      <a
        href="#home"
        onClick={(e) => {
          e.preventDefault()
          onNavSelect('home')
        }}
        className="group flex items-center gap-3 focus:outline-none"
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-[#111918] shadow-inner transition-colors group-hover:border-[#eab983]/45">
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 2.5L4.5 5.6V11.3C4.5 16.2 7.7 20.6 12 22C16.3 20.6 19.5 16.2 19.5 11.3V5.6L12 2.5Z"
              fill="#1a2422"
              stroke="#d9aa73"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M12 6.8V11.2M10.2 11.2H13.8V14.8C13.8 15.6 13 16.3 12 16.3C11 16.3 10.2 15.6 10.2 14.8V11.2Z"
              stroke="#eab983"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="leading-tight">
          <div className="text-[14.5px] font-bold tracking-[-0.015em] text-[#f3efe7]">
            USB Guard
          </div>
          <div className="text-[11px] font-medium text-[#8b9691]">
            Defender &amp; VeraCrypt
          </div>
        </div>
      </a>

      {/* Center Nav Links */}
      <nav
        aria-label="Primary"
        className="order-3 flex w-full items-center justify-center gap-5 border-t border-white/6 pt-2 lg:order-2 lg:w-auto lg:border-t-0 lg:pt-0 xl:gap-7"
      >
        {NAV_LINKS.map((item) => {
          const active = activeNav === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavSelect(item.id)}
              className={`cursor-pointer whitespace-nowrap text-[12.5px] font-medium transition-colors sm:text-[13px] ${
                active
                  ? 'text-[#eab983]'
                  : 'text-[#aeb7b2] hover:text-[#f3efe7]'
              }`}
            >
              {item.label}
            </button>
          )
        })}
      </nav>

      {/* Right Utility & Action Pills */}
      <div className="order-2 flex flex-wrap items-center justify-end gap-2 lg:order-3">
        <button
          type="button"
          onClick={() => onActionClick('veracrypt')}
          className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#2d4e4e]/75 bg-[#122021] px-3 py-1.5 text-[12px] font-medium text-[#dfe8e6] transition hover:border-[#497878] hover:bg-[#162728]"
        >
          <svg
            className="h-3.5 w-3.5 text-[#90b5b2]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
          </svg>
          <span>VeraCrypt Ready</span>
        </button>

        <button
          type="button"
          onClick={() => onActionClick('admin')}
          className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#f2c999]/60 bg-[#eab983] px-3 py-1.5 text-[12px] font-semibold text-[#171614] shadow-[0_4px_14px_rgba(234,185,131,0.2)] transition hover:bg-[#f1c491]"
        >
          <svg
            className="h-3.5 w-3.5 text-[#171614]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3l7 3v5.5c0 4.5-3 8.5-7 9.5-4-1-7-5-7-9.5V6l7-3z" />
            <path d="M12 8.5v4" />
            <circle cx="12" cy="15.5" r="0.7" fill="currentColor" stroke="none" />
          </svg>
          <span>Relaunch as Admin</span>
        </button>

        <button
          type="button"
          onClick={() => onActionClick('scanner')}
          className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#8e6a45]/60 bg-[#3a2c20] px-3 py-1.5 text-[12px] font-medium text-[#edd4b6] transition hover:border-[#b7895a] hover:bg-[#463526]"
        >
          <svg
            className="h-3.5 w-3.5 text-[#e4b680]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2" />
            <circle cx="12" cy="12" r="2.7" />
          </svg>
          <span>Virus Scanner</span>
        </button>

        <button
          type="button"
          onClick={() => onActionClick('scan-drives')}
          className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#2f535d]/70 bg-[#122227] px-3 py-1.5 text-[12px] font-semibold text-[#edf3f3] transition hover:border-[#4b7c8a] hover:bg-[#172b31]"
        >
          <svg
            className={`h-3.5 w-3.5 text-[#a4c7cf] ${isScanning ? 'animate-spin' : ''}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 12a9 9 0 0 0-15.4-6.3L3 8" />
            <path d="M3 3v5h5" />
            <path d="M3 12a9 9 0 0 0 15.4 6.3L21 16" />
            <path d="M16 16h5v5" />
          </svg>
          <span>{isScanning ? 'Scanning...' : 'Scan Drives'}</span>
        </button>
      </div>
    </header>
  )
}
