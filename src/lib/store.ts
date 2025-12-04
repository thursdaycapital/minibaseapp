const globalAny = globalThis as unknown as { woodfishStore?: Map<string, number> };

const store: Map<string, number> =
  globalAny.woodfishStore ?? (globalAny.woodfishStore = new Map<string, number>());

export const DAILY_LIMIT = 101;

const today = () => new Date().toISOString().slice(0, 10);

const keyFor = (fid: number, date = today()) => `${fid}-${date}`;

export function incrementFor(fid: number) {
  const k = keyFor(fid);
  const current = store.get(k) ?? 0;
  const next = Math.min(current + 1, DAILY_LIMIT);
  store.set(k, next);

  return {
    count: next,
    remaining: Math.max(DAILY_LIMIT - next, 0),
    limitReached: next >= DAILY_LIMIT,
  };
}

export function getCount(fid: number) {
  return store.get(keyFor(fid)) ?? 0;
}

export function leaderboard(date = today()) {
  const rows: { fid: number; count: number }[] = [];

  for (const [key, count] of store.entries()) {
    const [fidStr, d] = key.split("-");
    if (d === date) {
      rows.push({ fid: Number(fidStr), count });
    }
  }

  rows.sort((a, b) => b.count - a.count);
  return rows;
}
