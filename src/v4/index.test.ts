import { describe, expect, it } from 'vitest';

import { v4 } from '.';

describe('v4()', () => {
  it('should generate a valid v4 UUID', () => {
    const uuid = v4();
    expect(uuid).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  });

  it('should generate a different UUID each time', () => {
    const uuid1 = v4();
    const uuid2 = v4();
    expect(uuid1).not.toBe(uuid2);
  });

  it('should generate a UUID with the correct version (4)', () => {
    const uuid = v4();
    const version = uuid.split('-')[2][0];
    expect(version).toBe('4');
  });

  it('should generate a UUID with the correct variant (8, 9, a, or b)', () => {
    const uuid = v4();
    const variant = uuid.split('-')[3][0];
    expect(['8', '9', 'a', 'b']).toContain(variant);
  });
});
