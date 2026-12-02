import {useEffect, useRef, useState} from 'react';
import {MotionConfig, motion} from 'motion/react';
import {INVITATION_CARDS} from './config/weddingConfig';
import {OpeningCurtain} from './components/OpeningCurtain';
import {TopNav} from './components/TopNav';
import {BismillahHeroSection} from './components/BismillahHeroSection';
import {PrintedPdfCard} from './components/PrintedPdfCard';
import {ScratchCardSection} from './components/ScratchCardSection';
import {CountdownCard} from './components/CountdownCard';
import {BlessingsSection} from './components/BlessingsSection';
import {ClosingSection} from './components/ClosingSection';
import {PdfCardLightbox} from './components/PdfCardLightbox';

const BACKGROUND_MUSIC_SRC =
  '/assets/aistudio/WhatsApp_Video_2026-12-03_at_1.31.28_AM_f51e796f.mp3';

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Lock body scroll while the opening invitation cover is active
  useEffect(() => {
    if (!isOpened) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpened]);

  const startMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.5;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setIsMusicPlaying(false);
      });
    }
  };

  const handleToggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      startMusic();
    } else {
      audio.pause();
    }
  };

  const handleOpenInvitation = () => {
    setIsOpened(true);
    startMusic();
    window.scrollTo({top: 0, behavior: 'instant' as ScrollBehavior});
  };

  const handleReplayCover = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
    setIsOpened(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen text-[#f5ebd6]">
        <audio
          ref={audioRef}
          src={BACKGROUND_MUSIC_SRC}
          loop
          preload="auto"
          onPlay={() => setIsMusicPlaying(true)}
          onPause={() => setIsMusicPlaying(false)}
        />

        <OpeningCurtain isOpen={isOpened} onOpen={handleOpenInvitation} />

        <div
          aria-hidden={!isOpened}
          className={`transition-opacity duration-700 ${
            isOpened ? 'opacity-100' : 'opacity-0 pointer-events-none select-none'
          }`}
        >
          <TopNav
            onReplayCover={handleReplayCover}
            isMusicPlaying={isMusicPlaying}
            onToggleMusic={handleToggleMusic}
          />

          <main className="mx-auto w-full max-w-6xl space-y-10 px-3 py-8 sm:space-y-16 sm:px-8 sm:py-14">
            {/* Cards 1 & 2: Bismillah & A Blessed Beginning */}
            <motion.div
              initial={false}
              animate={isOpened ? {opacity: 1, y: 0} : {opacity: 0, y: 12}}
              transition={{duration: 0.75, ease: [0.16, 1, 0.3, 1]}}
            >
              <BismillahHeroSection />
            </motion.div>

            {/* Card 3: Nikah Ceremony (PDF Card 6) */}
            <PrintedPdfCard
              id="nikah-card"
              card={INVITATION_CARDS[5]}
              cardIndex={5}
              onEnlarge={setLightboxIndex}
              eager
            />

            {/* Card 4: Scratch Card */}
            <ScratchCardSection />

            {/* Card 5: Nikah Countdown */}
            <CountdownCard
              id="nikah-countdown"
              kicker="Until We Say"
              title="Qubool Hai"
              subtitle="Nikah Ceremony · 23 December 2026"
              targetIso="2026-12-23T13:00:00+05:30"
              reachedLabel="The Nikah Ceremony has begun — Mubarak!"
            />

            {/* Card 6: Walima Invitation (PDF Card 5) */}
            <PrintedPdfCard
              id="walima-card"
              card={INVITATION_CARDS[4]}
              cardIndex={4}
              onEnlarge={setLightboxIndex}
            />

            {/* Card 7: Walima Countdown */}
            <CountdownCard
              id="walima-countdown"
              kicker="In Sha Allah · 14th Rajjab Hijri 1448"
              title="Walima Countdown"
              subtitle="24 December 2026 · 11:00 AM · Dalal Hall, Kanthariya"
              targetIso="2026-12-24T11:00:00+05:30"
              reachedLabel="The Walima Ceremony has begun — Mubarak!"
            />

            {/* Card 8: Pre-Wedding Celebration / Rasm-e-Haldi (PDF Card 1) */}
            <PrintedPdfCard
              id="pre-wedding-card"
              card={INVITATION_CARDS[0]}
              cardIndex={0}
              onEnlarge={setLightboxIndex}
            />

            {/* Card 9: Best Compliments (PDF Card 4) */}
            <PrintedPdfCard
              id="compliments-card"
              card={INVITATION_CARDS[3]}
              cardIndex={3}
              onEnlarge={setLightboxIndex}
            />

            {/* Card 10: Blessing */}
            <BlessingsSection />
          </main>

          <ClosingSection onReplayCover={handleReplayCover} />

          <PdfCardLightbox
            activeIndex={lightboxIndex}
            onChangeIndex={setLightboxIndex}
            onClose={() => setLightboxIndex(null)}
          />
        </div>
      </div>
    </MotionConfig>
  );
}
