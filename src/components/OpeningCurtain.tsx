import {motion, AnimatePresence} from 'motion/react';
import {GoldenParticles} from './GoldenParticles';

interface OpeningCurtainProps {
  isOpen: boolean;
  onOpen: () => void;
}

export function OpeningCurtain({isOpen, onOpen}: OpeningCurtainProps) {
  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.section
          key="opening-curtain"
          initial={{opacity: 1}}
          exit={{
            opacity: 0,
            scale: 1.025,
            transition: {duration: 0.9, ease: [0.22, 1, 0.36, 1]},
          }}
          aria-label="Wedding invitation cover"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#270c14] px-3 py-4 sm:px-6 sm:py-6"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 45%, rgba(92, 32, 48, 0.45) 0%, rgba(30, 8, 15, 0.94) 85%), url("/cards/burgundy-texture.webp")',
            backgroundSize: 'cover, cover',
            backgroundPosition: 'center, center',
          }}
        >
          <GoldenParticles density={26} />

          <motion.div
            initial={{opacity: 0, y: 18, scale: 0.97}}
            animate={{opacity: 1, y: 0, scale: 1}}
            transition={{duration: 1.0, ease: [0.16, 1, 0.3, 1]}}
            className="relative z-20 flex flex-col items-center justify-center max-w-full"
          >
            {/* Actual PDF Card 3 Cover (SM crest, With the Blessings of Allah, Walima Invitation, Mujammil Weds Samira) */}
            <button
              type="button"
              onClick={onOpen}
              aria-label="Open wedding invitation"
              className="group relative block max-h-[76dvh] w-auto max-w-[90vw] aspect-[2/3] overflow-hidden rounded-sm shadow-[0_28px_80px_rgba(0,0,0,0.8)] ring-1 ring-[#e5c98b]/40 cursor-pointer focus-visible:outline-none"
            >
              <img
                src="/cards/card-3.webp"
                alt="With the Blessings of Allah — Walima Invitation — Mujammil Weds Samira"
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain select-none transition-transform duration-500 group-hover:scale-[1.015]"
              />
            </button>

            <motion.div
              initial={{opacity: 0, y: 8}}
              animate={{opacity: 1, y: 0}}
              transition={{delay: 0.45, duration: 0.75}}
              className="mt-4 sm:mt-5"
            >
              <button
                type="button"
                onClick={onOpen}
                className="group relative inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-sm border border-[#e5c98b]/75 bg-[#3b131e]/95 px-7 py-2.5 text-xs sm:text-base font-medium tracking-[0.16em] uppercase text-[#fbf3e2] shadow-[0_10px_28px_rgba(0,0,0,0.55)] transition-all duration-200 hover:border-[#f8ebc8] hover:bg-[#4e1a28] hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Tap to Open</span>
                <span
                  aria-hidden="true"
                  className="text-[#e5c98b] transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </button>
            </motion.div>
          </motion.div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
