import {useCallback, useEffect, useRef, useState} from 'react';
import {PdfStationeryCard} from './PdfStationeryCard';

export function ScratchCardSection() {
  const [revealed, setRevealed] = useState(false);
  const [percent, setPercent] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const scratchingRef = useRef(false);

  const drawFoil = useCallback(() => {
    const canvas = canvasRef.current;
    const box = boxRef.current;
    if (!canvas || !box || revealed) return;

    const {clientWidth: width, clientHeight: height} = box;
    if (!width || !height) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';

    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#E9CFA0');
    grad.addColorStop(0.5, '#C49A47');
    grad.addColorStop(1, '#DFC07D');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
    for (let i = 0; i < 28; i += 1) {
      ctx.fillRect((i * 37) % width, (i * 53) % height, 2, 2);
    }

    ctx.fillStyle = '#3d1622';
    ctx.textAlign = 'center';
    ctx.font = '600 15px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('SCRATCH TO REVEAL', width / 2, height / 2 - 6);
    ctx.font = 'italic 15px "Cormorant Garamond", Georgia, serif';
    ctx.fillStyle = 'rgba(61, 22, 34, 0.9)';
    ctx.fillText('Gently rub to uncover the day', width / 2, height / 2 + 18);
  }, [revealed]);

  useEffect(() => {
    const id = window.setTimeout(drawFoil, 100);
    window.addEventListener('resize', drawFoil);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener('resize', drawFoil);
    };
  }, [drawFoil]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const x = (clientX - rect.left) * dpr;
    const y = (clientY - rect.top) * dpr;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 24 * dpr, 0, Math.PI * 2);
    ctx.fill();

    try {
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let cleared = 0;
      for (let i = 3; i < data.length; i += 64) {
        if (data[i] === 0) cleared += 1;
      }
      const p = Math.round((cleared / (data.length / 4 / 16)) * 100);
      setPercent(p);
      if (p > 42) setRevealed(true);
    } catch {
      // Ignore pixel read failure
    }
  };

  return (
    <section id="scratch-card" className="mx-auto max-w-3xl scroll-mt-20">
      <PdfStationeryCard compact>
        <h2 className="font-script text-4xl sm:text-6xl lg:text-7xl gold-foil-text leading-tight">
          Scratch to Reveal
        </h2>

        <div className="flex flex-col items-center w-full min-w-0">
          <div
            ref={boxRef}
            className="relative mx-auto mt-5 h-[156px] sm:h-[178px] w-full max-w-[260px] sm:max-w-[320px] overflow-hidden rounded-sm border border-[#e5c98b]/70 bg-[#2b0e16] shadow-lg"
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center px-3 text-center">
              <p className="font-script text-3xl sm:text-[2.65rem] leading-none gold-foil-text">
                A Date With Destiny
              </p>
              <p className="mt-2 text-xl sm:text-[1.7rem] font-semibold text-[#fbf3e2] tabular-nums">
                23 December 2026
              </p>
              <p className="mt-1 text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[#e5c98b]/90">
                Nikah Ceremony
              </p>
            </div>

            {!revealed && (
              <canvas
                ref={canvasRef}
                aria-label="Scratch card. Rub to reveal the wedding date."
                className="absolute inset-0 touch-none cursor-pointer"
                onPointerDown={(e) => {
                  scratchingRef.current = true;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  scratchAt(e.clientX, e.clientY);
                }}
                onPointerMove={(e) => {
                  if (scratchingRef.current) scratchAt(e.clientX, e.clientY);
                }}
                onPointerUp={() => {
                  scratchingRef.current = false;
                }}
                onPointerCancel={() => {
                  scratchingRef.current = false;
                }}
              />
            )}
          </div>

          <p className="mt-4 text-sm sm:text-base text-[#f3e2be]/85 tabular-nums">
            {revealed
              ? 'The day is revealed — 23 December 2026.'
              : `Keep scratching — ${Math.max(0, 42 - percent)}% more to reveal`}
          </p>

          {!revealed && (
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="mt-2 min-h-[36px] cursor-pointer border-b border-[#e5c98b]/70 pb-0.5 text-sm sm:text-base italic text-[#e5c98b] hover:text-[#fbf3e2] transition-colors"
            >
              Reveal without scratching
            </button>
          )}
        </div>
      </PdfStationeryCard>
    </section>
  );
}
