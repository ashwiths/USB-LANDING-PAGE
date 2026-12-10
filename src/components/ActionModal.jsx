export function ActionModal({ modal, onClose }) {
  if (!modal) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 px-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="usb-hero-shell w-full max-w-md rounded-2xl p-6 text-[#f3efe7]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#eab983]/25 bg-[#eab983]/10 px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-[#eab983] uppercase">
              {modal.badge}
            </span>
            <h2 id="modal-title" className="mt-2.5 text-lg font-bold text-[#f5f2eb]">
              {modal.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="cursor-pointer rounded-lg border border-white/10 bg-white/5 p-1.5 text-[#aeb7b2] transition hover:text-white"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <p className="mt-3 text-[13.5px] leading-relaxed text-[#b4bdb8]">
          {modal.description}
        </p>

        {modal.items && (
          <ul className="mt-4 space-y-2.5">
            {modal.items.map((item, idx) => (
              <li
                key={item.title}
                className="usb-feature-pill flex items-start gap-3 rounded-xl px-3.5 py-2.5"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#eab983]/15 text-[11px] font-bold text-[#eab983]">
                  {idx + 1}
                </span>
                <div>
                  <div className="text-[12.5px] font-semibold text-[#eef1ef]">
                    {item.title}
                  </div>
                  <div className="text-[11.5px] text-[#8d9893]">
                    {item.detail}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl bg-[#eab983] px-4 py-2 text-[12.5px] font-semibold text-[#171614] transition hover:bg-[#f1c491]"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  )
}
