import {Volume2, VolumeX} from 'lucide-react';

interface TopNavProps {
  onReplayCover: () => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

export function TopNav({onReplayCover, isMusicPlaying, onToggleMusic}: TopNavProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#e5c98b]/25 bg-[#230910]/92 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 sm:gap-6 px-3 sm:px-6">
        <button
          type="button"
          onClick={onReplayCover}
          className="font-script text-xl sm:text-[1.7rem] leading-none gold-foil-text hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          title="Return to invitation cover"
        >
          Mujammil &amp; Samira
        </button>

        <nav
          aria-label="Invitation sections"
          className="hidden md:flex items-center gap-6 text-xs lg:text-sm tracking-[0.14em] uppercase text-[#e5c98b]/90"
        >
          <a
            href="#bismillah"
            className="py-1 border-b border-transparent hover:border-[#e5c98b]/75 hover:text-[#fbf3e2] transition-colors whitespace-nowrap shrink-0"
          >
            Invitation
          </a>
          <a
            href="#nikah-card"
            className="py-1 border-b border-transparent hover:border-[#e5c98b]/75 hover:text-[#fbf3e2] transition-colors whitespace-nowrap shrink-0"
          >
            Nikah
          </a>
          <a
            href="#walima-card"
            className="py-1 border-b border-transparent hover:border-[#e5c98b]/75 hover:text-[#fbf3e2] transition-colors whitespace-nowrap shrink-0"
          >
            Walima
          </a>
          <a
            href="#pre-wedding-card"
            className="py-1 border-b border-transparent hover:border-[#e5c98b]/75 hover:text-[#fbf3e2] transition-colors whitespace-nowrap shrink-0"
          >
            Pre-Wedding
          </a>
          <a
            href="#compliments-card"
            className="py-1 border-b border-transparent hover:border-[#e5c98b]/75 hover:text-[#fbf3e2] transition-colors whitespace-nowrap shrink-0"
          >
            Compliments
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={isMusicPlaying ? 'Mute background music' : 'Play background music'}
            aria-pressed={isMusicPlaying}
            title={isMusicPlaying ? 'Mute background music' : 'Play background music'}
            className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-sm border border-[#e5c98b]/50 bg-[#2e0f19] text-[#e5c98b] hover:border-[#f3e2be] hover:bg-[#491926] transition-colors cursor-pointer shrink-0"
          >
            {isMusicPlaying ? (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 opacity-75" aria-hidden="true" />
            )}
          </button>

          <a
            href="#blessings"
            className="inline-flex min-h-[38px] items-center justify-center rounded-sm border border-[#e5c98b]/65 bg-[#3d1622] px-3 sm:px-4 py-1.5 text-[11px] sm:text-sm font-medium tracking-[0.1em] sm:tracking-[0.12em] uppercase text-[#fbf3e2] hover:border-[#f3e2be] hover:bg-[#521e2d] transition-colors whitespace-nowrap shrink-0"
          >
            Share Blessing
          </a>
        </div>
      </div>
    </header>
  );
}
