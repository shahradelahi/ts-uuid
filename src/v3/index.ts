import { md5 } from '@se-oss/md5';

import { stringify } from '@/lib/stringify';

/**
 * Generates a v3 (name-based, MD5) UUID.
 *
 * @param name The name to base the UUID on.
 * @param namespace The namespace UUID.
 * @returns A new v3 UUID string.
 *
 * @example
 * ```ts
 * import { v3, NS } from '@se-oss/uuid';
 *
 * const uuid = await v3('hello.world', NS.DNS); // -> '9f3784ab-23b0-3373-b262-01b3d68a27d3'
 * ```
 */
export async function v3(name: string, namespace: string): Promise<string> {
  const textEncoder = new TextEncoder();
  const data = textEncoder.encode(namespace + name);
  const hash = md5(data);
  const hashBytes = Array.from(hash);
  hashBytes[6] = (hashBytes[6] & 0x0f) | 0x30;
  hashBytes[8] = (hashBytes[8] & 0x3f) | 0x80;
  return stringify(hashBytes);
}
