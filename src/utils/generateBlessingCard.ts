export interface BlessingCardInput {
  guestName: string;
  selectedChips: string[];
  personalMessage: string;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load card frame artwork'));
    img.src = src;
  });
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const paragraphs = text.split(/\r?\n/);
  const lines: string[] = [];

  for (const para of paragraphs) {
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      if (lines.length > 0 && lines.length < maxLines) lines.push('');
      continue;
    }

    let current = '';
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) {
          lines.push(current);
          if (lines.length >= maxLines) return lines;
        }
        // Break overly long single tokens safely
        if (ctx.measureText(word).width > maxWidth) {
          let chunk = '';
          for (const ch of word) {
            if (ctx.measureText(chunk + ch).width > maxWidth) {
              lines.push(chunk);
              if (lines.length >= maxLines) return lines;
              chunk = ch;
            } else {
              chunk += ch;
            }
          }
          current = chunk;
        } else {
          current = word;
        }
      }
    }

    if (current && lines.length < maxLines) {
      lines.push(current);
    }
    if (lines.length >= maxLines) return lines;
  }

  return lines;
}

function drawGoldDivider(ctx: CanvasRenderingContext2D, centerX: number, y: number, halfWidth: number) {
  const grad = ctx.createLinearGradient(centerX - halfWidth, y, centerX + halfWidth, y);
  grad.addColorStop(0, 'rgba(229, 201, 139, 0)');
  grad.addColorStop(0.25, 'rgba(229, 201, 139, 0.75)');
  grad.addColorStop(0.5, '#f5e4bc');
  grad.addColorStop(0.75, 'rgba(229, 201, 139, 0.75)');
  grad.addColorStop(1, 'rgba(229, 201, 139, 0)');

  ctx.save();
  ctx.strokeStyle = grad;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(centerX - halfWidth, y);
  ctx.lineTo(centerX + halfWidth, y);
  ctx.stroke();

  // Center antique gold diamond
  ctx.fillStyle = '#e5c98b';
  ctx.translate(centerX, y);
  ctx.rotate(Math.PI / 4);
  ctx.fillRect(-5, -5, 10, 10);
  ctx.restore();
}

export async function generateBlessingCardImage(input: BlessingCardInput): Promise<string> {
  if (document.fonts?.ready) {
    await Promise.race([
      document.fonts.ready,
      new Promise<void>((resolve) => window.setTimeout(resolve, 2500)),
    ]);
  }

  const width = 1100;
  const height = 1650;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Unable to initialize canvas context');
  }

  // Fallback deep burgundy fill before drawing the PDF floral frame
  ctx.fillStyle = '#33111b';
  ctx.fillRect(0, 0, width, height);

  try {
    const frameImg = await loadImage('/cards/floral-frame.webp');
    ctx.drawImage(frameImg, 0, 0, width, height);
  } catch {
    // Draw fallback antique gold double border if image loading fails
    ctx.strokeStyle = '#d4af63';
    ctx.lineWidth = 4;
    ctx.strokeRect(80, 120, width - 160, height - 240);
    ctx.lineWidth = 1.5;
    ctx.strokeRect(94, 134, width - 188, height - 268);
  }

  const centerX = width / 2;
  const safeMaxWidth = 570;

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Kicker
  ctx.font = '600 22px "Cormorant Garamond", Georgia, serif';
  ctx.fillStyle = 'rgba(229, 201, 139, 0.9)';
  ctx.fillText('WITH BLESSINGS & DUAS', centerX, 372);

  // Couple Calligraphy Heading with gold foil gradient
  const titleGrad = ctx.createLinearGradient(0, 415, 0, 515);
  titleGrad.addColorStop(0, '#fbf3e2');
  titleGrad.addColorStop(0.5, '#e5c98b');
  titleGrad.addColorStop(1, '#c49a47');

  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 2;
  ctx.font = '400 72px "Great Vibes", Georgia, cursive';
  ctx.fillStyle = titleGrad;
  ctx.fillText('Mujammil Weds Samira', centerX, 462);
  ctx.restore();

  drawGoldDivider(ctx, centerX, 535, 195);

  // Guest Attribution
  ctx.font = 'italic 400 30px "Cormorant Garamond", Georgia, serif';
  ctx.fillStyle = '#e5c98b';
  ctx.fillText('Warm Blessings From', centerX, 600);

  ctx.font = '600 44px "Cormorant Garamond", Georgia, serif';
  ctx.fillStyle = '#fbf3e2';
  const nameLines = wrapTextLines(ctx, input.guestName.trim() || 'A Well-Wisher', safeMaxWidth, 2);
  let cursorY = 656;
  for (const line of nameLines) {
    ctx.fillText(line, centerX, cursorY);
    cursorY += 50;
  }

  // Selected Blessing Chips
  if (input.selectedChips.length > 0) {
    cursorY += 18;
    ctx.font = '600 25px "Cormorant Garamond", Georgia, serif';
    ctx.fillStyle = '#e5c98b';
    const chipSummary = input.selectedChips.join('  ·  ');
    const chipLines = wrapTextLines(ctx, chipSummary, safeMaxWidth, 3);
    for (const line of chipLines) {
      ctx.fillText(line, centerX, cursorY);
      cursorY += 36;
    }
  }

  // Personal Blessing Message Box
  const trimmedMsg = input.personalMessage.trim();
  if (trimmedMsg) {
    cursorY += 24;
    const msgFontSize = trimmedMsg.length > 220 ? 27 : trimmedMsg.length > 120 ? 31 : 35;
    ctx.font = `italic 500 ${msgFontSize}px "Cormorant Garamond", Georgia, serif`;
    const msgLines = wrapTextLines(ctx, `“${trimmedMsg}”`, safeMaxWidth - 48, 7);
    const lineHeight = msgFontSize + 12;
    const boxHeight = Math.max(120, msgLines.length * lineHeight + 56);
    const boxTop = Math.min(cursorY, 1215 - boxHeight);

    ctx.save();
    ctx.fillStyle = 'rgba(30, 8, 14, 0.72)';
    ctx.strokeStyle = 'rgba(229, 201, 139, 0.48)';
    ctx.lineWidth = 1.5;
    ctx.fillRect(centerX - 285, boxTop, 570, boxHeight);
    ctx.strokeRect(centerX - 285, boxTop, 570, boxHeight);
    ctx.restore();

    ctx.fillStyle = '#fbf3e2';
    let msgY = boxTop + boxHeight / 2 - ((msgLines.length - 1) * lineHeight) / 2;
    for (const line of msgLines) {
      ctx.fillText(line, centerX, msgY);
      msgY += lineHeight;
    }
  } else {
    ctx.font = 'italic 400 32px "Cormorant Garamond", Georgia, serif';
    ctx.fillStyle = '#f3e2be';
    ctx.fillText('“May Allah bless your union with eternal joy & barakah.”', centerX, Math.max(cursorY + 60, 860));
  }

  // Footer Ornament & Dates
  drawGoldDivider(ctx, centerX, 1256, 175);
  ctx.font = '600 22px "Cormorant Garamond", Georgia, serif';
  ctx.fillStyle = 'rgba(229, 201, 139, 0.9)';
  ctx.fillText('22 · 23 · 24 DECEMBER 2026', centerX, 1304);

  return canvas.toDataURL('image/jpeg', 0.92);
}
