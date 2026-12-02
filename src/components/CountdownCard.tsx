import {useEffect, useState} from 'react';
import {PdfStationeryCard} from './PdfStationeryCard';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  reached: boolean;
}

interface CountdownCardProps {
  id?: string;
  kicker: string;
  title: string;
  subtitle?: string;
  targetIso: string;
  reachedLabel: string;
}

function computeTimeLeft(targetMs: number): TimeLeft {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return {days: 0, hours: 0, minutes: 0, seconds: 0, reached: true};
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    reached: false,
  };
}

export function CountdownCard({
  id,
  kicker,
  title,
  subtitle,
  targetIso,
  reachedLabel,
}: CountdownCardProps) {
  const targetMs = new Date(targetIso).getTime();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => computeTimeLeft(targetMs));

  useEffect(() => {
    setTimeLeft(computeTimeLeft(targetMs));
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(targetMs));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetMs]);

  const units = [
    {label: 'Days', value: timeLeft.days},
    {label: 'Hours', value: timeLeft.hours},
    {label: 'Minutes', value: timeLeft.minutes},
    {label: 'Seconds', value: timeLeft.seconds},
  ];

  return (
    <section id={id} className="mx-auto max-w-3xl scroll-mt-20">
      <PdfStationeryCard compact>
        <p className="text-[11px] sm:text-sm tracking-[0.2em] sm:tracking-[0.24em] uppercase text-[#e5c98b]/85">
          {kicker}
        </p>
        <h2 className="mt-2 font-script text-4xl sm:text-6xl lg:text-7xl gold-foil-text leading-tight px-2">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1.5 max-w-[260px] sm:max-w-md text-sm sm:text-base text-[#f3e2be]/85 tabular-nums">
            {subtitle}
          </p>
        )}

        {timeLeft.reached ? (
          <p className="mt-6 text-lg sm:text-xl italic text-[#e5c98b]">{reachedLabel}</p>
        ) : (
          <div className="mt-6 grid w-full max-w-[260px] sm:max-w-md grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
            {units.map((u) => (
              <div
                key={u.label}
                className="min-w-0 rounded-sm border border-[#e5c98b]/45 bg-[#230910]/85 px-2 py-3 text-center sm:py-4"
              >
                <p className="text-2xl sm:text-4xl font-semibold leading-none text-[#fbf3e2] tabular-nums">
                  {String(u.value).padStart(2, '0')}
                </p>
                <p className="mt-1.5 text-[10px] sm:text-xs tracking-[0.14em] uppercase text-[#e5c98b]/85">
                  {u.label}
                </p>
              </div>
            ))}
          </div>
        )}
      </PdfStationeryCard>
    </section>
  );
}
