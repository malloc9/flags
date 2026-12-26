import { REGIONS, type Region } from './quiz';

export interface Settings {
  region: Region;
  length: number;
}

type Backend = Pick<Storage, 'getItem' | 'setItem'>;

const KEY = 'zaszlokviz';

function read(backend: Backend): { settings: Settings; best: Record<string, number> } {
  let saved: any = null;
  try {
    saved = JSON.parse(backend.getItem(KEY) ?? 'null');
  } catch {
    // Blocked or damaged storage: start from the defaults.
  }
  const region = saved?.settings?.region;
  const length = saved?.settings?.length;
  return {
    settings: {
      region: REGIONS.includes(region) ? region : 'world',
      length: Number.isInteger(length) && length > 0 ? length : 10,
    },
    best: saved?.best && typeof saved.best === 'object' ? saved.best : {},
  };
}

export function createStore(backend: Backend) {
  const data = read(backend);

  function save() {
    try {
      backend.setItem(KEY, JSON.stringify(data));
    } catch {
      // Storage is blocked or full: keep working from memory for this session.
    }
  }

  const best = (region: Region, length: number): number | null => data.best[`${region}:${length}`] ?? null;

  return {
    settings: (): Settings => ({ ...data.settings }),
    saveSettings(settings: Settings) {
      data.settings = { ...settings };
      save();
    },
    best,
    /** Saves the score if it beats the previous best, and says whether it did. */
    recordScore(region: Region, length: number, score: number): boolean {
      if (score <= (best(region, length) ?? 0)) return false;
      data.best[`${region}:${length}`] = score;
      save();
      return true;
    },
  };
}

export type Store = ReturnType<typeof createStore>;
