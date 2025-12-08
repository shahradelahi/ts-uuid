import { describe, expect, it } from 'vitest';

import { v1 } from '@/v1';
import { v6 } from '@/v6';
import { v7 } from '@/v7';

import { getTimestamp } from './utils';

describe('getTimestamp()', () => {
  it('should extract timestamp from a v1 UUID', () => {
    const now = new Date();
    const uuid = v1({
      msecs: now.getTime(),
    });
    const timestamp = getTimestamp(uuid);
    expect(timestamp?.getTime()).toBeCloseTo(now.getTime(), -1);
  });

  it('should extract timestamp from a v6 UUID', () => {
    const now = new Date();
    const uuid = v6({
      msecs: now.getTime(),
    });
    const timestamp = getTimestamp(uuid);
    expect(timestamp?.getTime()).toBeCloseTo(now.getTime(), -1);
  });

  it('should extract timestamp from a v7 UUID', () => {
    const now = new Date();
    const uuid = v7();
    const timestamp = getTimestamp(uuid);
    expect(timestamp?.getTime()).toBeCloseTo(now.getTime(), -1);
  });

  it('should return null for other UUID versions', () => {
    const v4uuid = '1b671a64-40d5-491e-99b0-da01ff1f3341';
    expect(getTimestamp(v4uuid)).toBeNull();
  });

  it('should throw an error for invalid UUID', () => {
    expect(() => getTimestamp('not-a-uuid')).toThrow('Invalid UUID');
  });
});
