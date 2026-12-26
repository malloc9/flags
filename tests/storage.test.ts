import { beforeEach, describe, expect, test } from 'vitest';
import { createStore } from '../src/storage';

function memory(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
  };
}

describe('store', () => {
  let backend = memory();
  beforeEach(() => { backend = memory(); });

  test('defaults to the whole world and 10 flags', () => {
    expect(createStore(backend).settings()).toEqual({ region: 'world', length: 10 });
  });

  test('remembers settings between sessions', () => {
    createStore(backend).saveSettings({ region: 'asia', length: 30 });
    expect(createStore(backend).settings()).toEqual({ region: 'asia', length: 30 });
  });

  test('keeps a separate best score for each region and length', () => {
    createStore(backend).recordScore('asia', 10, 80);
    const store = createStore(backend);
    expect(store.best('asia', 10)).toBe(80);
    expect(store.best('asia', 20)).toBeNull();
    expect(store.best('europe', 10)).toBeNull();
  });

  test('only a higher score is a new record', () => {
    const store = createStore(backend);
    expect(store.recordScore('world', 10, 0)).toBe(false);
    expect(store.recordScore('world', 10, 70)).toBe(true);
    expect(store.recordScore('world', 10, 70)).toBe(false);
    expect(store.recordScore('world', 10, 60)).toBe(false);
    expect(store.best('world', 10)).toBe(70);
  });

  test('ignores damaged or unknown saved data', () => {
    expect(createStore(memory({ 'zaszlokviz': '{oops' })).settings().region).toBe('world');
    const odd = memory({ 'zaszlokviz': '{"settings":{"region":"mars","length":"x"},"best":null}' });
    expect(createStore(odd).settings()).toEqual({ region: 'world', length: 10 });
    expect(createStore(odd).best('world', 10)).toBeNull();
  });

  test('works when storage is blocked', () => {
    const blocked = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } };
    const store = createStore(blocked);
    expect(store.recordScore('world', 10, 50)).toBe(true);
    expect(store.best('world', 10)).toBe(50);
  });
});
