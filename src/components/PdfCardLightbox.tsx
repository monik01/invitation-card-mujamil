import {useCallback, useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut} from 'lucide-react';
import {INVITATION_CARDS} from '../config/weddingConfig';

interface PdfCardLightboxProps {
  activeIndex: number | null;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

export function PdfCardLightbox({
  activeIndex,
  onChangeIndex,
  onClose,
}: PdfCardLightboxProps) {
  const [isZoomed, setIsZoomed] = useState(false);
  const total = INVITATION_CARDS.length;
  const isOpen = activeIndex !== null;
  const currentIndex = activeIndex ?? 0;
  const activeCard = INVITATION_CARDS[currentIndex] ?? INVITATION_CARDS[0];

  const handlePrev = useCallback(() => {
    onChangeIndex((currentIndex - 1 + total) % total);
    setIsZoomed(false);
  }, [currentIndex, onChangeIndex, total]);

  const handleNext = useCallback(() => {
    onChangeIndex((currentIndex + 1) % total);
    setIsZoomed(false);
  }, [currentIndex, onChangeIndex, total]);

  const handleClose = useCallback(() => {
    setIsZoomed(false);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleClose, handlePrev, handleNext]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeCard.title} enlarged invitation card`}
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.22}}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#140408]/95 backdrop-blur-md p-3 sm:p-6"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex w-full max-w-4xl items-center justify-between gap-4"
          >
            <div className="text-sm sm:text-base text-[#f3e2be] truncate">
              <span className="text-[#d4af63] tabular-nums mr-2">
                0{currentIndex + 1}/0{total}
              </span>
              <span>{activeCard.title}</span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsZoomed((z) => !z)}
                aria-label={isZoomed ? 'Reset zoom' : 'Zoom in on card'}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-sm border border-[#e5c98b]/40 bg-[#2d0f18] px-3 text-xs uppercase tracking-wider text-[#fbf3e2] hover:border-[#e5c98b] cursor-pointer"
              >
                {isZoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                <span className="hidden sm:inline">{isZoomed ? 'Fit' : 'Zoom'}</span>
              </button>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close enlarged view"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-[#e5c98b]/60 bg-[#3d1622] text-[#fbf3e2] hover:bg-[#571f30] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Enlarged HD Card */}
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative my-2 flex flex-1 w-full max-w-3xl items-center justify-center ${
              isZoomed ? 'overflow-auto' : 'overflow-hidden'
            }`}
          >
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous card in enlarged view"
              className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#e5c98b]/50 bg-[#2d0f18]/90 text-[#fbf3e2] hover:bg-[#4c1c2a] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.img
              key={activeCard.hdImageSrc}
              src={activeCard.hdImageSrc}
              alt={activeCard.alt}
              referrerPolicy="no-referrer"
              initial={{opacity: 0, scale: 0.96}}
              animate={{opacity: 1, scale: isZoomed ? 1.45 : 1}}
              transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
              onClick={() => setIsZoomed((z) => !z)}
              className={`rounded-sm shadow-[0_24px_80px_rgba(0,0,0,0.85)] ring-1 ring-[#e5c98b]/30 object-contain origin-center ${
                isZoomed
                  ? 'max-h-[82dvh] w-auto cursor-zoom-out'
                  : 'max-h-[80dvh] max-w-full aspect-[2/3] cursor-zoom-in'
              }`}
            />

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next card in enlarged view"
              className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#e5c98b]/50 bg-[#2d0f18]/90 text-[#fbf3e2] hover:bg-[#4c1c2a] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <p className="text-xs tracking-[0.14em] uppercase text-[#e5c98b]/70">
            Tap card to zoom · Tap outside or × to close
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
