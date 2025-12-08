import { describe, expect, it } from 'vitest';

import { v4, v7 } from './';
import { NIL } from './constants';
import { parse } from './lib/parse';
import { UUID } from './uuid';

describe('UUID class', () => {
  it('should construct from a valid UUID string', () => {
    const uuidStr = v4();
    const uuid = new UUID(uuidStr);
    expect(uuid.toString()).toBe(uuidStr);
  });

  it('should throw when constructing from an invalid UUID string', () => {
    expect(() => new UUID('not-a-uuid')).toThrow('Invalid UUID');
  });

  it('should construct from a valid byte array', () => {
    const uuidStr = v4();
    const bytes = parse(uuidStr);
    const uuid = new UUID(bytes);
    expect(uuid.toString()).toBe(uuidStr);
  });

  it('should throw when constructing from a byte array with invalid length', () => {
    const invalidBytes = new Uint8Array(15);
    expect(() => new UUID(invalidBytes)).toThrow('UUID byte array must be 16 bytes long');
  });

  it('should throw when constructing from a byte array that produces an invalid UUID', () => {
    const bytes = new Uint8Array(16).fill(0xff); // This will fail validation
    expect(() => new UUID(bytes)).toThrow('Stringified UUID is invalid');
  });

  it('should get the correct version', () => {
    const uuidStr = v4();
    const uuid = new UUID(uuidStr);
    expect(uuid.getVersion()).toBe(4);
  });

  it('should handle NIL uuid', () => {
    const uuid = new UUID(NIL);
    expect(uuid.getVersion()).toBe(0);
  });

  it('should get the timestamp for time-based UUIDs', () => {
    const uuidStr = v7();
    const uuid = new UUID(uuidStr);
    const timestamp = uuid.getTimestamp();
    expect(timestamp).toBeInstanceOf(Date);
    expect(timestamp!.getTime()).toBeCloseTo(Date.now(), -2);
  });

  it('should return null timestamp for non-time-based UUIDs', () => {
    const uuidStr = v4();
    const uuid = new UUID(uuidStr);
    expect(uuid.getTimestamp()).toBeNull();
  });

  it('should return bytes', () => {
    const uuidStr = v4();
    const bytes = parse(uuidStr);
    const uuid = new UUID(uuidStr);
    expect(uuid.toBytes()).toEqual(bytes);
    expect(uuid.toBytes()).not.toBe(uuid.toBytes());
  });

  it('should compare UUIDs for equality', () => {
    const uuidStr = v4();
    const uuid1 = new UUID(uuidStr);
    const uuid2 = new UUID(uuidStr);
    const uuid3 = new UUID(v4());

    expect(uuid1.equals(uuid2)).toBe(true);
    expect(uuid1.equals(uuidStr)).toBe(true);
    expect(uuid1.equals(uuid3)).toBe(false);
    expect(uuid1.equals('not-a-uuid')).toBe(false);
  });
});
