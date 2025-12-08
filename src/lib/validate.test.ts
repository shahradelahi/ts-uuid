import { describe, expect, it } from 'vitest';

import { v1 } from '@/v1';
import { v3 } from '@/v3';
import { v4 } from '@/v4';
import { v5 } from '@/v5';
import { v6 } from '@/v6';
import { v7 } from '@/v7';

import { validate } from './validate';

describe('validate()', () => {
  it('should return true for a valid v1 UUID', () => {
    const uuid = v1();
    expect(validate(uuid)).toBe(true);
  });

  it('should return true for a valid v3 UUID', async () => {
    const uuid = await v3('hello', '1b671a64-40d5-491e-99b0-da01ff1f3341');
    expect(validate(uuid)).toBe(true);
  });

  it('should return true for a valid v4 UUID', () => {
    const uuid = v4();
    expect(validate(uuid)).toBe(true);
  });

  it('should return true for a valid v5 UUID', async () => {
    const uuid = await v5('hello', '1b671a64-40d5-491e-99b0-da01ff1f3341');
    expect(validate(uuid)).toBe(true);
  });

  it('should return true for a valid v6 UUID', () => {
    const uuid = v6();
    expect(validate(uuid)).toBe(true);
  });

  it('should return true for a valid v7 UUID', () => {
    const uuid = v7();
    expect(validate(uuid)).toBe(true);
  });

  it('should return false for an invalid UUID', () => {
    expect(validate('not-a-uuid')).toBe(false);
  });

  it('should return false for a UUID with incorrect version', () => {
    const uuid = 'ffffffff-ffff-9fff-ffff-ffffffffffff';
    expect(validate(uuid)).toBe(false);
  });

  it('should return false for a UUID with incorrect variant', () => {
    const uuid = 'ffffffff-ffff-4fff-cfff-ffffffffffff';
    expect(validate(uuid)).toBe(false);
  });

  it('should return true for the nil UUID', () => {
    expect(validate('00000000-0000-0000-0000-000000000000')).toBe(true);
  });
});
