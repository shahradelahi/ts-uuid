import { describe, expect, it } from 'vitest';

import { NS } from '@/constants';

import { v5 } from '.';

describe('v5()', () => {
  const namespace = NS.DNS;

  it('should generate a valid v5 UUID', async () => {
    const uuid = await v5('hello', namespace);
    expect(uuid).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-5[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  });

  it('should generate the same UUID for the same name and namespace', async () => {
    const uuid1 = await v5('hello', namespace);
    const uuid2 = await v5('hello', namespace);
    expect(uuid1).toBe(uuid2);
  });

  it('should generate a different UUID for a different name', async () => {
    const uuid1 = await v5('hello', namespace);
    const uuid2 = await v5('world', namespace);
    expect(uuid1).not.toBe(uuid2);
  });

  it('should generate a different UUID for a different namespace', async () => {
    const uuid1 = await v5('hello', namespace);
    const uuid2 = await v5('hello', NS.URL);
    expect(uuid1).not.toBe(uuid2);
  });

  it('should generate a UUID with the correct version (5)', async () => {
    const uuid = await v5('hello', namespace);
    const version = uuid.split('-')[2][0];
    expect(version).toBe('5');
  });

  it('should generate a UUID with the correct variant (8, 9, a, or b)', async () => {
    const uuid = await v5('hello', namespace);
    const variant = uuid.split('-')[3][0];
    expect(['8', '9', 'a', 'b']).toContain(variant);
  });
});
