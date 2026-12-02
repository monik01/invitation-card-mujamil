import {useEffect, useState, type FormEvent} from 'react';
import {
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  Loader2,
  MessageCircle,
} from 'lucide-react';
import {BLESSING_CHIPS, BLESSING_INTEGRATIONS} from '../config/weddingConfig';
import {generateBlessingCardImage} from '../utils/generateBlessingCard';
import {GoldDivider} from './GoldDivider';
import {PdfStationeryCard} from './PdfStationeryCard';

export interface GuestBlessing {
  id: string;
  sender: string;
  blessings: string[];
  message?: string;
  createdAt: string;
}

const STORAGE_KEY = 'samira_mujammil_blessings_v1';

function loadSavedBlessings(): GuestBlessing[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function downloadWeddingCalendarIcs() {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Mujammil and Samira//Wedding Invitation//EN',
    'BEGIN:VEVENT',
    'UID:mujammil-samira-haldi@wedding2026',
    'DTSTAMP:20261201T120000Z',
    'DTSTART:20261222T103000Z',
    'DTEND:20261222T143000Z',
    'SUMMARY:Rasm-e-Haldi — Mujammil & Samira',
    'LOCATION:B-20/21, Siraj Park Society, Near Tran Kuwa, Bharuch',
    'DESCRIPTION:22 December 2026 — Pre-Wedding Celebration Rasm-e-Haldi.',
    'END:VEVENT',
    'BEGIN:VEVENT',
    'UID:mujammil-samira-nikah@wedding2026',
    'DTSTAMP:20261201T120000Z',
    'DTSTART:20261223T073000Z',
    'DTEND:20261223T113000Z',
    'SUMMARY:Nikah Ceremony — Mujammil & Samira',
    'LOCATION:Jumla Hall, Sansrod',
    'DESCRIPTION:23 December 2026 (13th Rajjab Hijri 1448) — After Namaz-E-Zohar, Jumla Hall, Sansrod.',
    'END:VEVENT',
    'BEGIN:VEVENT',
    'UID:mujammil-samira-walima@wedding2026',
    'DTSTAMP:20261201T120000Z',
    'DTSTART:20261224T053000Z',
    'DTEND:20261224T093000Z',
    'SUMMARY:Walima Ceremony — Mujammil & Samira',
    'LOCATION:Dalal Hall, Kanthariya',
    'DESCRIPTION:24 December 2026 (14th Rajjab Hijri 1448) at 11:00 AM — Dalal Hall, Kanthariya.',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([lines], {type: 'text/calendar;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Mujammil-Samira-Wedding-2026.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function buildWhatsAppPrefillMessage(
  senderName: string,
  selectedChips: string[],
  personalMessage: string,
): string {
  const from = senderName.trim() || 'Guest';
  const lines = [
    'Mujammil Weds Samira — Wedding Blessing',
    '',
    `From: ${from}`,
  ];

  if (selectedChips.length > 0) {
    lines.push('', `Blessings: ${selectedChips.join(', ')}`);
  }
  if (personalMessage.trim()) {
    lines.push('', `Message:\n"${personalMessage.trim()}"`);
  }
  lines.push('', 'May Allah bless Mujammil and Samira. Ameen.');
  return lines.join('\n');
}

export function BlessingsSection() {
  const [expanded, setExpanded] = useState(true);
  const [selectedChips, setSelectedChips] = useState<string[]>([]);
  const [guestName, setGuestName] = useState('');
  const [personalMessage, setPersonalMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'generating' | 'ready'>('idle');
  const [generatedCardDataUrl, setGeneratedCardDataUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [blessings, setBlessings] = useState<GuestBlessing[]>(() => loadSavedBlessings());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(blessings));
    } catch {
      // Ignore storage errors
    }
  }, [blessings]);

  const resetSubmissionNotice = () => {
    if (status === 'ready') {
      setStatus('idle');
      setGeneratedCardDataUrl(null);
    }
  };

  const toggleChip = (chip: string) => {
    if (status === 'generating') return;
    resetSubmissionNotice();
    setErrorMsg('');
    setSelectedChips((prev) =>
      prev.includes(chip) ? prev.filter((item) => item !== chip) : [...prev, chip],
    );
  };

  const handleDownloadCard = () => {
    if (!generatedCardDataUrl) return;
    const safeName = guestName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const link = document.createElement('a');
    link.href = generatedCardDataUrl;
    link.download = `Mujammil-Samira-Blessing-${safeName || 'Card'}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const whatsappShareUrl = `https://wa.me/${BLESSING_INTEGRATIONS.whatsappNumber}?text=${encodeURIComponent(
    buildWhatsAppPrefillMessage(guestName, selectedChips, personalMessage),
  )}`;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'generating') return;

    const trimmedName = guestName.trim();
    const trimmedMsg = personalMessage.trim();

    if (!trimmedName) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (!trimmedMsg && selectedChips.length === 0) {
      setErrorMsg('Please write a personal blessing or select at least one blessing above.');
      return;
    }

    setErrorMsg('');
    setStatus('generating');

    try {
      const cardDataUrl = await generateBlessingCardImage({
        guestName: trimmedName,
        selectedChips,
        personalMessage: trimmedMsg,
      });

      const newEntry: GuestBlessing = {
        id: `b-${Date.now()}`,
        sender: trimmedName,
        blessings: [...selectedChips],
        message: trimmedMsg || undefined,
        createdAt: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
      };

      if (BLESSING_INTEGRATIONS.webhookUrl) {
        fetch(BLESSING_INTEGRATIONS.webhookUrl, {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify(newEntry),
        }).catch(() => undefined);
      }

      setBlessings((prev) => [newEntry, ...prev]);
      setGeneratedCardDataUrl(cardDataUrl);
      setStatus('ready');
    } catch {
      setStatus('idle');
      setErrorMsg('Unable to generate your blessing card. Please try again.');
    }
  };

  return (
    <section id="blessings" aria-labelledby="blessings-heading" className="mx-auto max-w-3xl scroll-mt-20">
      <PdfStationeryCard>
        <p className="text-xs sm:text-sm tracking-[0.24em] uppercase text-[#e5c98b]/85">
          Final Invitation &amp; Duas
        </p>

        <h2
          id="blessings-heading"
          className="mt-3 font-script text-4xl sm:text-6xl md:text-7xl gold-foil-text leading-tight px-2"
          style={{textWrap: 'balance'}}
        >
          We can&apos;t wait to celebrate with you
        </h2>

        <p className="mt-3 max-w-[260px] sm:max-w-lg text-xs sm:text-base tracking-[0.14em] sm:tracking-[0.18em] uppercase leading-relaxed text-[#f3e2be]/85">
          With best compliments from
          <br />
          <span className="font-semibold text-[#fbf3e2]">
            All Mala &amp; Ranguni Family in India &amp; UK
          </span>
        </p>

        <GoldDivider className="w-full max-w-[220px] sm:max-w-sm my-5 sm:my-6" />

        {/* Interactive Share a Blessing Panel */}
        <div className="w-full max-w-lg rounded-sm border border-[#e5c98b]/40 bg-[#230910]/90 text-left">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="flex w-full cursor-pointer items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4 text-left"
          >
            <div>
              <span className="block text-[11px] sm:text-xs tracking-[0.18em] uppercase text-[#e5c98b]/80">
                Join Full Blessing
              </span>
              <span className="mt-0.5 block text-xl sm:text-3xl font-semibold text-[#fbf3e2]">
                Share a blessing
              </span>
            </div>
            <span className="text-[#e5c98b]" aria-hidden="true">
              {expanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
            </span>
          </button>

          {expanded && (
            <form
              name="wedding-blessings"
              method="POST"
              onSubmit={handleSubmit}
              noValidate
              className="border-t border-[#e5c98b]/25 px-4 sm:px-6 pt-4 pb-5 text-center"
            >
              <p className="text-base sm:text-lg text-[#f3e2be]/90">
                Choose prayers or write a personal blessing for Mujammil &amp; Samira.
              </p>

              {/* Preset Blessing Chips */}
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {BLESSING_CHIPS.map((chip) => {
                  const active = selectedChips.includes(chip);
                  return (
                    <button
                      key={chip}
                      type="button"
                      disabled={status === 'generating'}
                      onClick={() => toggleChip(chip)}
                      aria-pressed={active}
                      className={`cursor-pointer rounded-sm border px-3.5 py-1.5 text-sm transition-colors disabled:opacity-60 ${
                        active
                          ? 'border-[#e5c98b] bg-[#e5c98b] font-semibold text-[#2a0e16]'
                          : 'border-[#e5c98b]/40 bg-[#32101a] text-[#f3e2be] hover:border-[#e5c98b]'
                      }`}
                    >
                      {chip}
                    </button>
                  );
                })}
              </div>

              {/* Guest Name */}
              <div className="mt-5 text-left">
                <label
                  htmlFor="blessing-sender"
                  className="block text-xs tracking-[0.16em] uppercase text-[#e5c98b]/90"
                >
                  Guest Name
                </label>
                <input
                  id="blessing-sender"
                  name="name"
                  type="text"
                  required
                  maxLength={80}
                  disabled={status === 'generating'}
                  value={guestName}
                  onChange={(e) => {
                    resetSubmissionNotice();
                    setErrorMsg('');
                    setGuestName(e.target.value);
                  }}
                  placeholder="Your Name or Family Name"
                  className="mt-1.5 w-full min-h-[44px] rounded-sm border border-[#e5c98b]/40 bg-[#1c060c] px-4 py-2.5 text-base text-[#fbf3e2] placeholder:text-[#e5c98b]/45 focus:border-[#e5c98b] focus:outline-none disabled:opacity-60"
                />
              </div>

              {/* Personal Blessing / Message */}
              <div className="mt-4 text-left">
                <label
                  htmlFor="blessing-message"
                  className="block text-xs tracking-[0.16em] uppercase text-[#e5c98b]/90"
                >
                  Personal Blessing / Message
                </label>
                <textarea
                  id="blessing-message"
                  name="message"
                  rows={3}
                  maxLength={600}
                  disabled={status === 'generating'}
                  value={personalMessage}
                  onChange={(e) => {
                    resetSubmissionNotice();
                    setErrorMsg('');
                    setPersonalMessage(e.target.value);
                  }}
                  placeholder="Write your dua or personal wishes for the couple..."
                  className="mt-1.5 w-full rounded-sm border border-[#e5c98b]/40 bg-[#1c060c] px-4 py-2.5 text-base text-[#fbf3e2] placeholder:text-[#e5c98b]/45 focus:border-[#e5c98b] focus:outline-none leading-relaxed disabled:opacity-60"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="mt-3 text-sm italic text-[#fca5a5]">
                  {errorMsg}
                </p>
              )}

              {status !== 'ready' ? (
                <button
                  type="submit"
                  disabled={status === 'generating'}
                  className="mt-5 inline-flex w-full min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-sm border border-[#e5c98b]/80 bg-[#521e2d] py-3 text-sm sm:text-base font-semibold tracking-[0.18em] uppercase text-[#fbf3e2] transition-colors hover:bg-[#67273a] disabled:cursor-wait disabled:opacity-75"
                >
                  {status === 'generating' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-[#e5c98b]" aria-hidden="true" />
                      <span>Creating Blessing Card...</span>
                    </>
                  ) : (
                    <span>Create Blessing Card</span>
                  )}
                </button>
              ) : (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-5 space-y-4 rounded-sm border border-[#e5c98b]/50 bg-[#2d0f18] px-4 py-5 text-center"
                >
                  <div className="flex items-center justify-center gap-2 text-[#e5c98b]">
                    <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <p className="text-lg sm:text-xl font-semibold">
                      JazakAllah — Your blessing card is ready!
                    </p>
                  </div>

                  {generatedCardDataUrl && (
                    <div className="mx-auto w-[210px] sm:w-[250px] overflow-hidden rounded-sm border border-[#e5c98b]/45 shadow-[0_14px_34px_rgba(0,0,0,0.72)]">
                      <img
                        src={generatedCardDataUrl}
                        alt={`Completed wedding blessing card from ${guestName.trim() || 'Guest'}`}
                        className="h-auto w-full object-contain"
                      />
                    </div>
                  )}

                  <p className="text-xs sm:text-sm italic text-[#f3e2be]/85">
                    Download your card below, then tap Share on WhatsApp to attach and send it to
                    the family.
                  </p>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={handleDownloadCard}
                      className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-sm border border-[#e5c98b]/75 bg-[#3d1622] px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#fbf3e2] transition-colors hover:border-[#f8ebc8] hover:bg-[#521e2d] whitespace-nowrap"
                    >
                      <Download className="h-4 w-4 text-[#e5c98b]" aria-hidden="true" />
                      <span>Download Card</span>
                    </button>

                    <a
                      href={whatsappShareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#e5c98b] bg-[#e5c98b] px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#2a0e16] transition-colors hover:bg-[#f3ddb0] whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Share on WhatsApp</span>
                    </a>
                  </div>

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedChips([]);
                        setGuestName('');
                        setPersonalMessage('');
                        setStatus('idle');
                        setGeneratedCardDataUrl(null);
                        setErrorMsg('');
                      }}
                      className="cursor-pointer border-b border-[#e5c98b]/70 pb-0.5 text-sm italic text-[#e5c98b] hover:text-[#fbf3e2]"
                    >
                      Create another blessing card
                    </button>
                  </div>
                </div>
              )}

              {blessings.length > 0 && (
                <div className="mt-6 border-t border-[#e5c98b]/25 pt-4 text-left">
                  <p className="text-xs tracking-[0.16em] uppercase text-[#e5c98b]/85 tabular-nums mb-3 text-center">
                    {blessings.length} {blessings.length === 1 ? 'blessing' : 'blessings'} shared
                    with love
                  </p>
                  <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                    {blessings.map((entry) => (
                      <div
                        key={entry.id}
                        className="rounded-sm border border-[#e5c98b]/20 bg-[#1a060b]/80 px-4 py-3"
                      >
                        {entry.message && (
                          <p className="text-base italic text-[#fbf3e2]">“{entry.message}”</p>
                        )}
                        {entry.blessings.length > 0 && (
                          <p className="mt-1 text-xs tracking-wide text-[#e5c98b]/90">
                            {entry.blessings.join(' · ')}
                          </p>
                        )}
                        <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[#f3e2be]/65">
                          — {entry.sender} · {entry.createdAt}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-5 border-t border-[#e5c98b]/25 pt-4">
                <button
                  type="button"
                  onClick={downloadWeddingCalendarIcs}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-sm border border-[#e5c98b]/55 bg-[#32101a] px-5 py-2 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#fbf3e2] transition-colors hover:border-[#e5c98b] hover:bg-[#491926]"
                >
                  <Calendar className="h-4 w-4 text-[#e5c98b]" aria-hidden="true" />
                  <span>Save Wedding Dates (.ics)</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </PdfStationeryCard>
    </section>
  );
}
