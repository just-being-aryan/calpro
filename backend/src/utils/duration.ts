const UNIT_MS: Record<string, number> = {
  s: 1000,
  m: 60_000,
  h: 3_600_000,
  d: 86_400_000,
  w: 604_800_000,
};

export function parseDurationToMs(input: string): number {
  const match = /^(\d+)(s|m|h|d|w)$/.exec(input.trim());

  if (!match) {
    throw new Error(`Unsupported duration format: "${input}"`);
  }

  const amount = Number(match[1]);
  const unitMs = UNIT_MS[match[2] ?? ''];

  if (unitMs === undefined) {
    throw new Error(`Unsupported duration format: "${input}"`);
  }

  return amount * unitMs;
}
