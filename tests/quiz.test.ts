import { describe, expect, test } from 'vitest';
import { COUNTRIES } from '../src/countries';
import { REGIONS, buildQuestions, createRound, lengthOptions, percent, poolFor, resolveLength } from '../src/quiz';

/** Small seeded generator so failures are reproducible. */
function seeded(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
}

describe('round lengths', () => {
  test.each([
    ['world', [10, 20, 30]], ['africa', [10, 20, 30]], ['asia', [10, 20, 30]], ['europe', [10, 20, 30]],
    ['northAmerica', [10, 20, 23]], ['southAmerica', [10, 12]], ['oceania', [10, 14]],
  ] as const)('%s offers %j', (region, expected) => {
    expect(lengthOptions(poolFor(region).length)).toEqual(expected);
  });

  test('a preferred length that does not fit becomes the closest available one', () => {
    expect(resolveLength(20, [10, 20, 30])).toBe(20);
    expect(resolveLength(30, [10, 12])).toBe(12);
    expect(resolveLength(12, [10, 20, 30])).toBe(20);
  });
});

describe('rounds', () => {
  for (const region of REGIONS) {
    test(`${region}: never repeats a flag and offers 4 valid options`, () => {
      const pool = poolFor(region);
      for (const length of lengthOptions(pool.length)) {
        for (let seed = 0; seed < 50; seed++) {
          const round = createRound(region, length, seeded(seed));
          expect(round).toHaveLength(length);
          expect(new Set(round.map((q) => q.answer.code)).size).toBe(length);
          const invalid = round.filter((q) =>
            !pool.includes(q.answer)
            || q.options.length !== 4
            || new Set(q.options.map((o) => o.code)).size !== 4
            || !q.options.includes(q.answer)
            || q.options.some((o) => o.continent !== q.answer.continent));
          expect(invalid).toEqual([]);
        }
      }
    });
  }

  test('the correct answer appears in every position', () => {
    const round = createRound('world', 30, seeded(1));
    expect(new Set(round.map((q) => q.options.indexOf(q.answer)))).toEqual(new Set([0, 1, 2, 3]));
  });

  test('a practice round of one missed flag still has 4 options', () => {
    const brazil = COUNTRIES.find((c) => c.code === 'br')!;
    const [q, ...rest] = buildQuestions([brazil], seeded(3));
    expect(rest).toEqual([]);
    expect(q!.answer).toBe(brazil);
    expect(q!.options).toHaveLength(4);
  });
});

test('percent rounds to a whole number', () => {
  expect(percent(17, 20)).toBe(85);
  expect(percent(8, 12)).toBe(67);
  expect(percent(0, 10)).toBe(0);
  expect(percent(10, 10)).toBe(100);
});
