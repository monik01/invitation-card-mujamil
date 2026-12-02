import {GoldDivider} from './GoldDivider';
import {PdfStationeryCard} from './PdfStationeryCard';

export function BismillahHeroSection() {
  return (
    <div className="space-y-10 sm:space-y-16">
      {/* Section 1: Bismillah & Couple Announcement (No top logo on 1st card) */}
      <section id="bismillah" className="mx-auto max-w-3xl scroll-mt-20">
        <PdfStationeryCard>
          <p
            className="font-arabic text-2xl sm:text-3xl md:text-4xl leading-[1.9] text-[#e5c98b] drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]"
            dir="rtl"
          >
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>

          <p className="mt-2 max-w-[260px] sm:max-w-md font-serif-editorial text-sm sm:text-lg md:text-xl italic text-[#f3e2be]/90 leading-relaxed">
            “In the name of Allah, the Most Gracious,
            <br />
            the Most Merciful”
          </p>

          <p className="mt-6 max-w-[250px] sm:max-w-md text-[11px] sm:text-sm tracking-[0.16em] sm:tracking-[0.22em] uppercase text-[#e5c98b]/85 leading-relaxed">
            We request the honour of your presence at the Nikah &amp; Walima of
          </p>

          <h1 className="mt-4 font-script text-5xl sm:text-7xl md:text-8xl gold-foil-text leading-[1.12] px-2">
            Mujammil
          </h1>
          <p className="mt-1 max-w-[260px] sm:max-w-md text-sm sm:text-lg text-[#f3e2be]/85">
            Son of{' '}
            <span className="font-semibold text-[#fbf3e2]">Mr &amp; Mrs Mustak Valli Mala</span>
          </p>

          <span className="my-2 font-script text-3xl sm:text-5xl text-[#e5c98b]">&amp;</span>

          <p className="font-script text-5xl sm:text-7xl md:text-8xl gold-foil-text leading-[1.12] px-2">
            Samira
          </p>
          <p className="mt-1 max-w-[260px] sm:max-w-md text-sm sm:text-lg text-[#f3e2be]/85">
            Daughter of{' '}
            <span className="font-semibold text-[#fbf3e2]">
              Mr. Altafhusain Ismail Ranguni
            </span>
          </p>

          <GoldDivider className="mt-6 w-full max-w-[220px] sm:max-w-xs" />
        </PdfStationeryCard>
      </section>

      {/* Section 2: A Blessed Beginning */}
      <section aria-labelledby="blessed-beginning-heading" className="mx-auto max-w-3xl">
        <PdfStationeryCard compact>
          <h2
            id="blessed-beginning-heading"
            className="font-script text-4xl sm:text-6xl lg:text-7xl gold-foil-text leading-tight px-2"
            style={{textWrap: 'balance'}}
          >
            A Blessed Beginning
          </h2>
          <p className="mt-4 max-w-[260px] sm:max-w-lg text-base sm:text-xl leading-relaxed text-[#f3e2be]/90">
            With hearts full of gratitude, we invite you to share in celebrations written with
            love, faith and family. Your presence and duas will make our beginning truly blessed.
          </p>
          <GoldDivider className="mt-5 w-full max-w-[220px] sm:max-w-xs" />
        </PdfStationeryCard>
      </section>
    </div>
  );
}
