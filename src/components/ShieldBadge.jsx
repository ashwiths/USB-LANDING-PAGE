export function ShieldBadge({ className = '' }) {
  return (
    <div
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-[#111918] shadow-inner ${className}`}
    >
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
  )
}
