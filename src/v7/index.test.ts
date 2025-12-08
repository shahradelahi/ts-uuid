import delay from '@se-oss/delay';
import { describe, expect, it } from 'vitest';

import { v7 } from '.';

describe('v7()', () => {
  it('should generate a valid v7 UUID', () => {
    const uuid = v7();
    expect(uuid).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  });

  it('should generate a different UUID each time', () => {
    const uuid1 = v7();
    const uuid2 = v7();
    expect(uuid1).not.toBe(uuid2);
  });

  it('should generate a UUID with the correct version (7)', () => {
    const uuid = v7();
    const version = uuid.split('-')[2][0];
    expect(version).toBe('7');
  });

  it('should generate a UUID with the correct variant (8, 9, a, or b)', () => {
    const uuid = v7();
    const variant = uuid.split('-')[3][0];
    expect(['8', '9', 'a', 'b']).toContain(variant);
  });

  it('should generate UUIDs in chronological order', async () => {
    const uuid1 = v7();
    await delay(1);
    const uuid2 = v7();
    expect(uuid1 < uuid2).toBe(true);
  });
});
