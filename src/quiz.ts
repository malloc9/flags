import { COUNTRIES, type Continent, type Country } from './countries';

export type Region = 'world' | Continent;
export const REGIONS: Region[] = [
  'world', 'africa', 'asia', 'europe', 'northAmerica', 'southAmerica', 'oceania',
];

export interface Question {
  answer: Country;
  options: Country[];
}

type Random = () => number;

const ROUND_LENGTHS = [10, 20, 30];
const WRONG_OPTIONS = 3;

function shuffle<T>(items: readonly T[], random: Random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j]!, result[i]!];
  }
  return result;
}

export function poolFor(region: Region): Country[] {
  return region === 'world' ? COUNTRIES : COUNTRIES.filter((c) => c.continent === region);
}

/** Lengths that fit the pool. Those that don't are replaced by one "all of them" length. */
export function lengthOptions(poolSize: number): number[] {
  const fitting = ROUND_LENGTHS.filter((length) => length <= poolSize);
  return fitting.length === ROUND_LENGTHS.length ? fitting : [...new Set([...fitting, poolSize])];
}

export function resolveLength(preferred: number, options: number[]): number {
  return options.find((length) => length >= preferred) ?? options.at(-1)!;
}

/** Wrong options share the answer's continent, which keeps lookalikes such as Chad and Romania apart. */
export function buildQuestions(flags: Country[], random: Random = Math.random): Question[] {
  return shuffle(flags, random).map((answer) => {
    const others = poolFor(answer.continent).filter((c) => c !== answer);
    const wrong = shuffle(others, random).slice(0, WRONG_OPTIONS);
    return { answer, options: shuffle([answer, ...wrong], random) };
  });
}

export function createRound(region: Region, length: number, random: Random = Math.random): Question[] {
  return buildQuestions(shuffle(poolFor(region), random).slice(0, length), random);
}

export function percent(correct: number, total: number): number {
  return Math.round((correct / total) * 100);
}
