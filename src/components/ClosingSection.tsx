import {motion} from 'motion/react';
import {ArrowUp} from 'lucide-react';

interface ClosingSectionProps {
  onReplayCover: () => void;
}

export function ClosingSection({onReplayCover}: ClosingSectionProps) {
  return (
    <footer className="relative border-t border-[#e5c98b]/25 bg-[#1e080e] py-16 sm:py-24 px-4 sm:px-6 overflow-hidden">
      <motion.div
        initial={{opacity: 0, y: 20}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: false, amount: 0.35}}
        transition={{duration: 1.0, ease: [0.16, 1, 0.3, 1]}}
        className="mx-auto flex max-w-md flex-col items-center text-center"
      >
        {/* Authentic PDF Floral Frame for Closing Screen — Logo Only */}
        <div className="relative flex w-full max-w-[340px] sm:max-w-[390px] aspect-[2/3] items-center justify-center overflow-hidden rounded-sm shadow-[0_24px_70px_rgba(0,0,0,0.72)] ring-1 ring-[#e5c98b]/30">
          <img
            src="/cards/floral-frame.webp"
            alt="Burgundy and gold floral invitation closing frame"
            loading="lazy"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover select-none"
          />

          <img
            src="/assets/aistudio/image_32ddafef.png"
            alt="Mujammil and Samira MS monogram"
            loading="lazy"
            referrerPolicy="no-referrer"
            className="relative z-10 w-[132px] sm:w-[158px] h-auto select-none mix-blend-screen [filter:contrast(1.15)_invert(1)_sepia(0.85)_saturate(2.4)_hue-rotate(-6deg)_brightness(0.95)]"
          />
        </div>

        {/* Quiet Footer Actions & Attribution */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-5 text-xs tracking-[0.14em] uppercase text-[#e5c98b]/75">
          <a
            href="#bismillah"
            className="inline-flex items-center gap-1.5 hover:text-[#fbf3e2] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Top</span>
          </a>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={onReplayCover}
            className="hover:text-[#fbf3e2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Replay Cover
          </button>
        </div>

        <p className="mt-4 text-xs tracking-[0.12em] text-[#f3e2be]/55">
          Mala &amp; Ranguni Families · December 2026 · Bharuch
        </p>
      </motion.div>
    </footer>
  );
}
