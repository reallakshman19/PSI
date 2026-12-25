import { COLORS, LabState, Status } from './types';

function clamp(n: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, n));
}

export function logCycles(slider: number): number {
  return 2 + (slider / 100) * 5; // 10^2 to 10^7
}

export function cycleLabel(slider: number): string {
  return `10^${logCycles(slider).toFixed(1)}`;
}

export function allowableStressRangePercent(logN: number): number {
  // Qualitative base S-N screening curve only, not a project design curve.
  // Clamp so the curve never goes below 12 (floor) or above 92 (ceiling).
  return Math.max(12, Math.min(92, 92 - 11.5 * (logN - 2)));
}

export function fatigueDetailFactor(notchEnabled: boolean): number {
  // Qualitative stress-concentration penalty: weld toes/notches reduce fatigue margin versus a smooth detail.
  // Not an ASME B31J / project fatigue class and must not be used as a code design factor.
  return notchEnabled ? 0.82 : 1.0;
}

export function fatigueBoundaryPercent(logN: number, notchEnabled: boolean): number {
  return Math.max(10, Math.min(92, allowableStressRangePercent(logN) * fatigueDetailFactor(notchEnabled)));
}

export function fatigueDemandRatio(s: LabState): number {
  const boundary = fatigueBoundaryPercent(logCycles(s.fatigueCyclesSlider), s.notchEnabled);
  return s.fatigueStressRange / Math.max(boundary, 1);
}

export function fatigueSeverity(s: LabState): number {
  // Severity is driven by demand / SCF-adjusted screening limit.
  // Below about 65% of the limit, keep the indicator in low-demand range.
  return clamp((fatigueDemandRatio(s) - 0.65) / 0.55);
}

export function fatigueStatus(s: LabState): Status {
  const ratio = fatigueDemandRatio(s);
  if (ratio > 1) return { badge: 'Fatigue crack-growth watch', color: COLORS.red, title: 'High cyclic damage potential', copy: 'Repeated stress range exceeds the detail-adjusted S-N screening limit. Verify cyclic load source, weld/branch detail, cycle count, and project fatigue or vibration acceptance criteria.' };
  if (ratio > 0.82) return { badge: 'Fatigue-sensitive', color: COLORS.orange, title: 'Approaching fatigue initiation limit', copy: 'Repeated Δσ and cycles N govern fatigue life at weld toes, notches, small-bore branches, and welded attachments in metallic piping.' };
  return { badge: 'Low cyclic demand', color: COLORS.green, title: 'Below S-N screening limit', copy: 'The operating point lies below the detail-adjusted qualitative S-N curve. Full fatigue assessment requires code SIFs and project cycle counts.' };
}
