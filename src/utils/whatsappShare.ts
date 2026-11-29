import {
  CivicPromise,
  EvidenceItem,
  GeopoliticalZone,
  LanguageCode,
  PromiseStatus,
  ZoneOfficialRecord
} from '../types';
import { UiDictionary } from '../data/translations';

export type ShareKind =
  | 'platform'
  | 'promise'
  | 'reminder'
  | 'evidence'
  | 'leaderboard'
  | 'naijarite';

export type WhatsAppAudience = 'group' | 'status' | 'direct';

export interface SharePayload {
  kind: ShareKind;
  badge: string;
  title: string;
  subtitle: string;
  body: string;
  statusLabel?: string;
  statusValue?: PromiseStatus;
  progressPct?: number;
  metricLabel?: string;
  metricValue?: string;
  footerCta: string;
  deepLinkParams: Record<string, string>;
}

export function buildShareDeepLink(params: Record<string, string>): string {
  if (typeof window === 'undefined') return 'https://polivaults.ng';
  const url = new URL(window.location.origin + window.location.pathname);
  Object.entries(params).forEach(([k, v]) => {
    if (v) url.searchParams.set(k, v);
  });
  url.searchParams.set('ref', 'whatsapp');
  return url.toString();
}

export function buildWhatsAppText(
  payload: SharePayload,
  audience: WhatsAppAudience,
  deepLink: string
): string {
  const statusBit = payload.statusLabel ? `\n*Status:* ${payload.statusLabel}` : '';
  const metricBit =
    payload.metricLabel && payload.metricValue
      ? `\n*${payload.metricLabel}:* ${payload.metricValue}`
      : '';

  if (audience === 'status') {
    return [
      `*${payload.badge}*`,
      `${payload.title}`,
      `${payload.body}`,
      statusBit ? statusBit.trim() : '',
      metricBit ? metricBit.trim() : '',
      '',
      `Tap to verify on PoliVaults (non-partisan, works on low data):`,
      deepLink
    ]
      .filter(Boolean)
      .join('\n');
  }

  if (audience === 'direct') {
    return [
      `Hello, check this verified record on *PoliVaults*:`,
      ``,
      `*${payload.title}*`,
      `${payload.subtitle}`,
      `${payload.body}`,
      statusBit,
      metricBit,
      ``,
      `${payload.footerCta}`,
      deepLink
    ]
      .filter((line) => line !== undefined)
      .join('\n')
      .replace(/\n{3,}/g, '\n\n');
  }

  // Default: WhatsApp Group / Community Chat
  return [
    `*${payload.badge} — PoliVaults*`,
    `*${payload.title}* (${payload.subtitle})`,
    ``,
    `${payload.body}`,
    statusBit,
    metricBit,
    ``,
    `${payload.footerCta}`,
    `Check it in English, Pidgin, Hausa, Igbo, or Yoruba, or add street proof:`,
    deepLink
  ]
    .filter((line) => line !== undefined)
    .join('\n')
    .replace(/\n{3,}/g, '\n\n');
}

export function buildWhatsAppHref(message: string): string {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

export function buildPlatformSharePayload(
  totalPromises: number,
  totalVerified: number,
  totalReminding: number,
  t: UiDictionary
): SharePayload {
  return {
    kind: 'platform',
    badge: t.landing.knowEyebrow.toUpperCase(),
    title: 'PoliVaults Nigeria',
    subtitle: `${t.tierLabels.Federal} · ${t.tierLabels.State} · ${t.tierLabels.LGA}`,
    body: `${t.landing.knowSubcopyPrefix} ${totalPromises} ${t.landing.promisesWord}, ${totalVerified} ${t.verifiedRecords}, ${totalReminding.toLocaleString()} ${t.citizensReminding}.`,
    metricLabel: t.promisesTracked,
    metricValue: `${totalPromises} · ${totalVerified} ${t.verifiedRecords}`,
    footerCta: t.landing.enterCodeBtn,
    deepLinkParams: { view: 'home' }
  };
}

export function buildPromiseSharePayload(
  promise: CivicPromise,
  language: LanguageCode,
  t: UiDictionary,
  mode: 'promise' | 'reminder' = 'promise'
): SharePayload {
  const copy = promise.translations[language];
  const pct = Math.min(
    100,
    Math.max(0, Math.round((promise.kpiCurrent / Math.max(1, promise.kpiTarget)) * 100))
  );

  if (mode === 'reminder') {
    return {
      kind: 'reminder',
      badge: t.reminderModalTitle.toUpperCase(),
      title: `${promise.officialName} — ${promise.office}`,
      subtitle: `${t.tierLabels[promise.tier]} · ${promise.state} (${promise.lgaOrZone})`,
      body: `"${copy.summary}" (${t.deadline}: ${promise.targetDeadline}). ${promise.remindingCount.toLocaleString()} ${t.citizensReminding}.`,
      statusLabel: t.statusLabels[promise.status],
      statusValue: promise.status,
      progressPct: pct,
      metricLabel: t.kpiProgress,
      metricValue: `${pct}% (${copy.kpiLabel})`,
      footerCta: t.remindOfficial,
      deepLinkParams: { view: 'ledger', promise: promise.id, state: promise.state }
    };
  }

  return {
    kind: 'promise',
    badge: `${t.tierLabels[promise.tier].toUpperCase()} · ${t.sectorLabels[promise.sector].toUpperCase()}`,
    title: `${promise.officialName} — ${promise.office}`,
    subtitle: `${promise.state} · ${promise.lgaOrZone} · ${t.sectorLabels[promise.sector]}`,
    body: `${copy.summary} (${promise.budgetCitation})`,
    statusLabel: t.statusLabels[promise.status],
    statusValue: promise.status,
    progressPct: pct,
    metricLabel: t.kpiProgress,
    metricValue: `${pct}% (${copy.kpiLabel})`,
    footerCta: t.viewDetails,
    deepLinkParams: { view: 'ledger', promise: promise.id, state: promise.state }
  };
}

export function buildEvidenceSharePayload(
  promise: CivicPromise,
  evidence: EvidenceItem,
  language: LanguageCode,
  t: UiDictionary
): SharePayload {
  const copy = promise.translations[language];
  return {
    kind: 'evidence',
    badge: t.verifiedEvidenceTitle.toUpperCase(),
    title: `${promise.officialName} (${promise.state})`,
    subtitle: `${t.observationLabels[evidence.observationType]} · ${t.evidenceLabels[evidence.evidenceType]} · ${evidence.coordinates}`,
    body: `"${copy.summary}": "${evidence.description}"`,
    metricLabel: t.verifiedRecords,
    metricValue: evidence.capturedAt,
    footerCta: t.submitEvidence,
    deepLinkParams: { view: 'ledger', promise: promise.id, state: promise.state }
  };
}

export function buildLeaderboardSharePayload(
  zone: GeopoliticalZone | 'All 6 Zones',
  leader: ZoneOfficialRecord,
  t: UiDictionary
): SharePayload {
  const zoneLabel = zone === 'All 6 Zones' ? t.allZones : t.zoneLabels[zone];
  const leaderZoneLabel = t.zoneLabels[leader.zone];
  return {
    kind: 'leaderboard',
    badge: `${t.leaderboardTab.toUpperCase()} · ${zoneLabel.toUpperCase()}`,
    title: `${leader.officialName} — #1 ${leaderZoneLabel}`,
    subtitle: `${leader.office} · ${t.tierLabels[leader.tier]} · ${leader.stateLabel}`,
    body: `${leaderZoneLabel}: ${leader.promisesKept}/${leader.promisesLogged} ${t.leaderboardUi.keptWord} (${leader.deliveryRatePct}%) · ${leader.verifiedSubmissions} ${t.leaderboardUi.verifiedRecordsWord}.`,
    progressPct: leader.deliveryRatePct,
    metricLabel: t.leaderboardUi.deliveryRate,
    metricValue: `${leader.deliveryRatePct}% (${leader.citizenResponses.toLocaleString()} ${t.leaderboardUi.citizensWord})`,
    footerCta: t.leaderboardTitle,
    deepLinkParams: { view: 'leaderboard', zone: leader.zone }
  };
}

export function buildNaijaRiteSharePayload(
  question: string,
  answerSnippet: string,
  selectedState: string,
  t: UiDictionary
): SharePayload {
  const cleanAnswer = answerSnippet
    .replace(/#{1,3}\s+/g, '')
    .replace(/\*\*/g, '')
    .replace(/\n+/g, ' ')
    .trim();
  const truncated = cleanAnswer.length > 220 ? `${cleanAnswer.slice(0, 217)}...` : cleanAnswer;

  return {
    kind: 'naijarite',
    badge: t.naijariteTitle.toUpperCase(),
    title: question.length > 90 ? `${question.slice(0, 87)}...` : question,
    subtitle: `${t.stateFilterLabel}: ${selectedState} · ${t.verifiedRecords}`,
    body: truncated,
    metricLabel: t.vaultTab,
    metricValue: t.verifiedRecords,
    footerCta: t.askNaijaRiteFloating,
    deepLinkParams: { view: 'assistant' }
  };
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  if (lines.length === maxLines && words.join(' ').length > lines.join(' ').length) {
    lines[maxLines - 1] = `${lines[maxLines - 1].replace(/[.,;:\s]+$/, '')}...`;
  }
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function renderShareCardDataUrl(
  payload: SharePayload,
  aspect: 'square' | 'status'
): string {
  if (typeof document === 'undefined') return '';

  const width = 1080;
  const height = aspect === 'status' ? 1920 : 1080;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Deep Slate Institutional Background (Non-partisan)
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, '#0F172A');
  grad.addColorStop(1, '#0B1120');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Top Civic Teal Accent Bar
  ctx.fillStyle = '#0D9488';
  ctx.fillRect(0, 0, width, 18);

  const pad = 72;
  const innerW = width - pad * 2;
  let y = aspect === 'status' ? 140 : 88;

  // Brand Header
  ctx.fillStyle = '#14B8A6';
  ctx.font = '700 28px Montserrat, system-ui, sans-serif';
  ctx.fillText('POLIVAULTS  ·  NON-PARTISAN CIVIC VAULT', pad, y);

  y += aspect === 'status' ? 76 : 56;

  // Activity Badge Pill
  ctx.font = '700 24px Montserrat, system-ui, sans-serif';
  const badgeText = payload.badge.toUpperCase();
  const badgeW = Math.min(innerW, ctx.measureText(badgeText).width + 44);
  drawRoundedRect(ctx, pad, y - 34, badgeW, 50, 12);
  ctx.fillStyle = '#134E4A';
  ctx.fill();
  ctx.strokeStyle = '#14B8A6';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#5EEAD4';
  ctx.fillText(badgeText, pad + 22, y);

  y += aspect === 'status' ? 92 : 76;

  // Title
  ctx.fillStyle = '#F8FAFC';
  ctx.font = aspect === 'status' ? '700 54px Sora, system-ui, sans-serif' : '700 44px Sora, system-ui, sans-serif';
  const titleLines = wrapLines(ctx, payload.title, innerW, 2);
  for (const line of titleLines) {
    ctx.fillText(line, pad, y);
    y += aspect === 'status' ? 68 : 56;
  }

  // Subtitle
  ctx.fillStyle = '#94A3B8';
  ctx.font = '600 28px Montserrat, system-ui, sans-serif';
  const subLines = wrapLines(ctx, payload.subtitle, innerW, 2);
  for (const line of subLines) {
    ctx.fillText(line, pad, y);
    y += 40;
  }

  y += aspect === 'status' ? 56 : 28;

  // Main Content Card Box
  const boxHeight = aspect === 'status' ? 580 : 350;
  drawRoundedRect(ctx, pad, y, innerW, boxHeight, 28);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  ctx.stroke();

  let boxY = y + 66;
  const boxPad = pad + 44;
  const boxInnerW = innerW - 88;

  // Optional Status Tag inside box
  if (payload.statusLabel) {
    ctx.font = '700 24px Sora, system-ui, sans-serif';
    const stText = `STATUS: ${payload.statusLabel.toUpperCase()}`;
    const stW = Math.min(boxInnerW, ctx.measureText(stText).width + 36);
    drawRoundedRect(ctx, boxPad, boxY - 32, stW, 46, 10);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    ctx.fillStyle = '#2DD4BF';
    ctx.fillText(stText, boxPad + 18, boxY);
    boxY += 60;
  }

  // Body Text inside box
  ctx.fillStyle = '#E2E8F0';
  ctx.font = aspect === 'status' ? '500 36px Montserrat, system-ui, sans-serif' : '500 30px Montserrat, system-ui, sans-serif';
  const bodyLines = wrapLines(ctx, payload.body, boxInnerW, aspect === 'status' ? 7 : 4);
  for (const line of bodyLines) {
    ctx.fillText(line, boxPad, boxY);
    boxY += aspect === 'status' ? 50 : 42;
  }

  // Optional Progress Bar at bottom of box
  if (typeof payload.progressPct === 'number') {
    const barY = y + boxHeight - 66;
    ctx.fillStyle = '#0F172A';
    drawRoundedRect(ctx, boxPad, barY, boxInnerW, 20, 10);
    ctx.fill();

    const fillW = Math.max(18, Math.round((boxInnerW * Math.min(100, Math.max(0, payload.progressPct))) / 100));
    ctx.fillStyle = '#14B8A6';
    drawRoundedRect(ctx, boxPad, barY, fillW, 20, 10);
    ctx.fill();

    ctx.fillStyle = '#CBD5E1';
    ctx.font = '700 24px Sora, system-ui, sans-serif';
    ctx.fillText(
      `${payload.metricLabel ?? 'Progress'}: ${payload.metricValue ?? `${payload.progressPct}%`}`,
      boxPad,
      barY - 16
    );
  } else if (payload.metricLabel && payload.metricValue) {
    const metricY = y + boxHeight - 40;
    ctx.fillStyle = '#5EEAD4';
    ctx.font = '700 26px Sora, system-ui, sans-serif';
    ctx.fillText(`${payload.metricLabel}: ${payload.metricValue}`, boxPad, metricY);
  }

  // Footer Loop CTA Band
  const footerY = height - (aspect === 'status' ? 280 : 190);
  drawRoundedRect(ctx, pad, footerY, innerW, aspect === 'status' ? 190 : 128, 22);
  ctx.fillStyle = '#0D9488';
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = aspect === 'status' ? '700 32px Sora, system-ui, sans-serif' : '700 26px Sora, system-ui, sans-serif';
  const ctaLines = wrapLines(ctx, payload.footerCta, innerW - 64, 2);
  let ctaY = footerY + (aspect === 'status' ? 62 : 48);
  for (const line of ctaLines) {
    ctx.fillText(line, pad + 32, ctaY);
    ctaY += 38;
  }

  ctx.fillStyle = '#CCFBF1';
  ctx.font = '600 22px Montserrat, system-ui, sans-serif';
  ctx.fillText(
    'Verified Records · 5 Languages · Category Filters · Zero Party Bias',
    pad + 32,
    footerY + (aspect === 'status' ? 152 : 102)
  );

  return canvas.toDataURL('image/png');
}

export async function dataUrlToPngFile(dataUrl: string, filename: string): Promise<File | null> {
  try {
    const res = await fetch(dataUrl);
    const blob = await res.blob();
    return new File([blob], filename, { type: 'image/png' });
  } catch {
    return null;
  }
}
