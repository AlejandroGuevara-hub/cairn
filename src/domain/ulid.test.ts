import { describe, expect, it } from 'vitest';
import { createUlid, isValidUlid } from './ulid';

describe('ULID', () => {
  it('codifica timestamp y entropía con el alfabeto Crockford', () => {
    const zeros = () => new Uint8Array(10);
    expect(createUlid(0, zeros)).toBe('00000000000000000000000000');
    expect(createUlid(1, zeros)).toBe('00000000010000000000000000');
    expect(createUlid(0, () => new Uint8Array(10).fill(0xff))).toBe('0000000000ZZZZZZZZZZZZZZZZ');
  });

  it('genera identificadores válidos y únicos', () => {
    const ids = new Set<string>();
    for (let index = 0; index < 200; index += 1) {
      const id = createUlid();
      expect(isValidUlid(id)).toBe(true);
      ids.add(id);
    }
    expect(ids.size).toBe(200);
  });

  it('rechaza valores inválidos', () => {
    expect(isValidUlid('')).toBe(false);
    expect(isValidUlid('01ARZ3NDEKTSV4RRFFQ69G5FA')).toBe(false);
    expect(isValidUlid('01ARZ3NDEKTSV4RRFFQ69G5FAI')).toBe(false);
    expect(isValidUlid('01arz3ndektsv4rrffq69g5fav')).toBe(false);
  });

  it('rechaza timestamps fuera de rango', () => {
    expect(() => createUlid(-1)).toThrow(RangeError);
    expect(() => createUlid(2 ** 49)).toThrow(RangeError);
    expect(() => createUlid(1.5)).toThrow(RangeError);
  });
});
