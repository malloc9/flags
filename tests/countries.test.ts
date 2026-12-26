import { existsSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { COUNTRIES } from '../src/countries';

const count = (c: string) => COUNTRIES.filter((x) => x.continent === c).length;

describe('country data', () => {
  test('has 197 countries with unique codes and names', () => {
    expect(COUNTRIES).toHaveLength(197);
    expect(new Set(COUNTRIES.map((c) => c.code)).size).toBe(197);
    expect(new Set(COUNTRIES.map((c) => c.name)).size).toBe(197);
  });

  test('splits the countries between continents as agreed', () => {
    expect({
      africa: count('africa'),
      asia: count('asia'),
      europe: count('europe'),
      northAmerica: count('northAmerica'),
      southAmerica: count('southAmerica'),
      oceania: count('oceania'),
    }).toEqual({ africa: 54, asia: 49, europe: 45, northAmerica: 23, southAmerica: 12, oceania: 14 });
  });

  test.each([
    ['ru', 'europe'], ['xk', 'europe'], ['va', 'europe'],
    ['tr', 'asia'], ['cy', 'asia'], ['ge', 'asia'], ['am', 'asia'], ['az', 'asia'],
    ['tw', 'asia'], ['ps', 'asia'],
  ])('%s belongs to %s', (code, continent) => {
    expect(COUNTRIES.find((c) => c.code === code)?.continent).toBe(continent);
  });

  test('every country has a name and a flag file', () => {
    const broken = COUNTRIES.filter(
      (c) => !c.name.trim() || !existsSync(new URL(`../public/flags/${c.code}.svg`, import.meta.url)),
    );
    expect(broken).toEqual([]);
  });
});
