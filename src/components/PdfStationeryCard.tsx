import type {ReactNode} from 'react';

interface PdfStationeryCardProps {
  id?: string;
  compact?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * Reusable card container styled in the exact PDF aesthetic:
 * - Deep burgundy velvet texture
 * - Authentic soft pink roses and golden leaves extracted from the PDF in all four corners
 * - Golden side floral branches along the vertical edges
 * - Ornamental antique-gold double rectangular border
 */
export function PdfStationeryCard({
  id,
  compact = false,
  className = '',
  children,
}: PdfStationeryCardProps) {
  return (
    <article
      id={id}
      className={`relative w-full max-w-full overflow-hidden rounded-sm velvet-surface shadow-[0_24px_64px_rgba(0,0,0,0.65)] ring-1 ring-[#e5c98b]/30 ${
        compact ? 'px-7 py-11 sm:px-14 sm:py-14' : 'px-7 py-14 sm:px-16 sm:py-20'
      } ${className}`}
    >
      {/* Side vertical gold leaf & floral branches from PDF */}
      <img
        src="/cards/side-left.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 h-[68%] w-7 sm:w-16 md:w-20 object-cover object-left opacity-85 select-none"
      />
      <img
        src="/cards/side-right.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 h-[68%] w-7 sm:w-16 md:w-20 object-cover object-right opacity-85 select-none"
      />

      {/* Four PDF corner pink rose & gold-leaf bouquets */}
      <img
        src="/cards/corner-tl.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-24 sm:w-40 md:w-48 h-auto select-none"
      />
      <img
        src="/cards/corner-tr.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-24 sm:w-40 md:w-48 h-auto select-none"
      />
      <img
        src="/cards/corner-bl.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-24 sm:w-40 md:w-48 h-auto select-none"
      />
      <img
        src="/cards/corner-br.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-24 sm:w-40 md:w-48 h-auto select-none"
      />

      {/* Ornamental antique-gold double rectangular border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 sm:inset-5 border border-[#d4af63]/55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[17px] sm:inset-[26px] border border-[#d4af63]/30"
      />

      {/* Inner radial dark-burgundy legibility veil so champagne-gold text stays razor crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 70% at 50% 50%, rgba(45, 15, 24, 0.74) 38%, rgba(45, 15, 24, 0.2) 86%, transparent 100%)',
        }}
      />

      <div className="relative z-10 mx-auto flex w-full min-w-0 flex-col items-center text-center">
        {children}
      </div>
    </article>
  );
}
