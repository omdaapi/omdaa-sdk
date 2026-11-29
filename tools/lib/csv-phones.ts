/** Parse CSV or plain one-number-per-line files into E.164-ish digit strings. */
export function parsePhoneCsv(content: string): string[] {
  const lines = content.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const phones: string[] = [];
  for (const line of lines) {
    const first = line.split(/[,;\t]/)[0]?.trim().replace(/[^\d+]/g, '') ?? '';
    const digits = first.startsWith('+') ? first.slice(1) : first;
    if (/^\d{10,15}$/.test(digits)) phones.push(digits);
  }
  return [...new Set(phones)];
}

export function estimateBulkDuration(recipientCount: number, delayMs: number): {
  delayMs: number;
  totalSeconds: number;
  human: string;
} {
  const totalSeconds = Math.ceil((recipientCount * Math.max(delayMs, 0)) / 1000);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  const human =
    mins > 0 ? `~${mins}m ${secs}s at ${delayMs}ms between sends` : `~${secs}s at ${delayMs}ms between sends`;
  return { delayMs, totalSeconds, human };
}