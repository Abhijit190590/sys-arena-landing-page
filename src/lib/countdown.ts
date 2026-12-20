/** "2d 4h", "5h 20m", "12m 05s" until a moment, or null once it has passed. */
export function formatCountdown(ms: number): string | null {
  if (ms <= 0) return null;
  const s = Math.floor(ms / 1000);
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (d > 0) return `${d}d ${h}h`;
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m ${String(sec).padStart(2, "0")}s`;
}

/** How often the countdown text changes: every second in the last hour, otherwise every minute. */
export function tickInterval(ms: number): number {
  return ms <= 3600_000 ? 1000 : 60_000;
}
