export function GoldDivider({className = ''}: {className?: string}) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#e5c98b]/60" />
      <svg
        width="26"
        height="16"
        viewBox="0 0 26 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 text-[#e5c98b]"
      >
        <path
          d="M13 1C15 4.5 17 6 20 8C17 10 15 11.5 13 15C11 11.5 9 10 6 8C9 6 11 4.5 13 1Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="currentColor"
          fillOpacity="0.22"
        />
        <circle cx="2" cy="8" r="1.2" fill="currentColor" />
        <circle cx="24" cy="8" r="1.2" fill="currentColor" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#e5c98b]/60" />
    </div>
  );
}
