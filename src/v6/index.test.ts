import { describe, expect, it } from 'vitest';

import { v6 } from '.';

describe('v6()', () => {
  it('should generate a valid v6 UUID', () => {
    const uuid = v6();
    expect(uuid).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-6[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  });

  it('should generate a different UUID each time', () => {
    const uuid1 = v6();
    const uuid2 = v6();
    expect(uuid1).not.toBe(uuid2);
  });

  it('should generate a UUID with the correct version (6)', () => {
    const uuid = v6();
    const version = uuid.split('-')[2][0];
    expect(version).toBe('6');
  });

  it('should generate a UUID with the correct variant (8, 9, a, or b)', () => {
    const uuid = v6();
    const variant = uuid.split('-')[3][0];
    expect(['8', '9', 'a', 'b']).toContain(variant);
  });

  it('should generate UUIDs in chronological order', () => {
    const uuid1 = v6();
    const uuid2 = v6();
    expect(uuid1 < uuid2).toBe(true);
  });
});
