interface MonogramCrestProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function MonogramCrest({size = 'md', className = ''}: MonogramCrestProps) {
  const dimensions =
    size === 'sm' ? 'w-14 h-14' : size === 'lg' ? 'w-28 h-28 sm:w-32 sm:h-32' : 'w-20 h-20 sm:w-24 sm:h-24';

  return (
    <div
      className={`relative inline-flex items-center justify-center ${dimensions} ${className}`}
      aria-label="M and S wedding monogram"
    >
      <svg
        viewBox="0 0 160 160"
        className="w-full h-full drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="champagneGold" x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#FAF0D7" />
            <stop offset="35%" stopColor="#E5C98B" />
            <stop offset="68%" stopColor="#C19444" />
            <stop offset="100%" stopColor="#F4E2B6" />
          </linearGradient>
        </defs>

        {/* Outer scalloped floral-inspired ring */}
        <circle
          cx="80"
          cy="80"
          r="70"
          stroke="url(#champagneGold)"
          strokeWidth="1.4"
          strokeDasharray="3 4"
          opacity="0.85"
        />
        <circle
          cx="80"
          cy="80"
          r="62"
          stroke="url(#champagneGold)"
          strokeWidth="1.5"
        />
        <circle
          cx="80"
          cy="80"
          r="56"
          stroke="url(#champagneGold)"
          strokeWidth="0.75"
          opacity="0.75"
        />

        {/* Cardinal gold leaf finials */}
        <path
          d="M80 6 C83 14, 86 17, 80 22 C74 17, 77 14, 80 6 Z"
          fill="url(#champagneGold)"
        />
        <path
          d="M80 154 C83 146, 86 143, 80 138 C74 143, 77 146, 80 154 Z"
          fill="url(#champagneGold)"
        />
        <path
          d="M6 80 C14 77, 17 74, 22 80 C17 86, 14 83, 6 80 Z"
          fill="url(#champagneGold)"
        />
        <path
          d="M154 80 C146 77, 143 74, 138 80 C143 86, 146 83, 154 80 Z"
          fill="url(#champagneGold)"
        />

        {/* Corner leaf flourishes */}
        {[45, 135, 225, 315].map((angle) => (
          <g key={angle} transform={`rotate(${angle} 80 80)`}>
            <path
              d="M80 12 C82 17, 82 20, 80 23 C78 20, 78 17, 80 12 Z"
              fill="url(#champagneGold)"
              opacity="0.9"
            />
          </g>
        ))}

        {/* Intertwined M and S Calligraphy */}
        <text
          x="67"
          y="99"
          textAnchor="middle"
          fill="url(#champagneGold)"
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: '56px',
            fontWeight: 600,
            fontStyle: 'italic',
          }}
        >
          M
        </text>
        <text
          x="100"
          y="102"
          textAnchor="middle"
          fill="url(#champagneGold)"
          style={{
            fontFamily: '"Great Vibes", "Cormorant Garamond", Georgia, serif',
            fontSize: '54px',
            fontWeight: 400,
          }}
        >
          S
        </text>
      </svg>
    </div>
  );
}
