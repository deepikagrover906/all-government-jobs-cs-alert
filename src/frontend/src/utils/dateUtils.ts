/**
 * Convert nanosecond bigint timestamp to DD-MM-YYYY string
 */
export function formatDate(nanoseconds: bigint): string {
  const ms = Number(nanoseconds / 1_000_000n);
  const date = new Date(ms);
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yyyy = date.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

/**
 * Check if a nanosecond bigint timestamp is within the last N days
 */
export function isWithinDays(nanoseconds: bigint, days: number): boolean {
  const ms = Number(nanoseconds / 1_000_000n);
  const date = new Date(ms);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  return diff <= days * 24 * 60 * 60 * 1000;
}
