import {useState} from 'react';
import {motion} from 'motion/react';
import {Expand} from 'lucide-react';
import type {InvitationCardItem} from '../config/weddingConfig';

interface PrintedPdfCardProps {
  id: string;
  card: InvitationCardItem;
  onEnlarge: (cardIndex: number) => void;
  cardIndex: number;
  eager?: boolean;
}

export function PrintedPdfCard({
  id,
  card,
  onEnlarge,
  cardIndex,
  eager = false,
}: PrintedPdfCardProps) {
  const [failed, setFailed] = useState(false);

  return (
    <motion.section
      id={id}
      aria-label={card.title}
      initial={{opacity: 0, y: 20}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.1}}
      transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
      className="mx-auto flex max-w-3xl flex-col items-center scroll-mt-20"
    >
      <div className="relative w-full max-w-[340px] sm:max-w-[420px] aspect-[2/3] overflow-hidden rounded-sm shadow-[0_24px_64px_rgba(0,0,0,0.75)] ring-1 ring-[#e5c98b]/40 bg-[#2d0f18]">
        <button
          type="button"
          onClick={() => onEnlarge(cardIndex)}
          aria-label={`Enlarge ${card.title} invitation card`}
          className="group relative block h-full w-full cursor-zoom-in focus-visible:outline-none"
        >
          {failed ? (
            <div className="flex h-full w-full flex-col items-center justify-center bg-[#3a141f] p-6 text-center border border-[#e5c98b]/40">
              <p className="text-xs tracking-[0.2em] uppercase text-[#e5c98b]">{card.pdfLabel}</p>
              <h3 className="mt-3 font-script text-4xl text-[#fbf3e2]">{card.title}</h3>
              <p className="mt-2 text-sm text-[#f3e2be]/85">{card.subtitle}</p>
            </div>
          ) : (
            <img
              src={card.imageSrc}
              alt={card.alt}
              loading={eager ? 'eager' : 'lazy'}
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
              className="h-full w-full object-contain"
            />
          )}

          <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-sm border border-[#e5c98b]/50 bg-[#250b12]/85 px-2.5 py-1.5 text-xs tracking-wider uppercase text-[#fbf3e2] opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
            <Expand className="h-3.5 w-3.5 text-[#e5c98b]" />
            <span>Enlarge</span>
          </span>
        </button>
      </div>
    </motion.section>
  );
}
