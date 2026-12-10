export function ScrollDownPill({ onClick }) {
  return (
    <div className="hero-stagger relative z-20 flex justify-center">
      <button
        type="button"
        onClick={onClick}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-[#19211f] px-4 py-1.5 text-[11.5px] font-medium text-[#cfd7d3] shadow-[0_8px_20px_rgba(0,0,0,0.4)] transition hover:border-[#eab983]/45 hover:text-[#f5f2eb]"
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
        <span>Scroll down to USB Drives &amp; VeraCrypt Vault Manager</span>
      </button>
    </div>
  )
}
