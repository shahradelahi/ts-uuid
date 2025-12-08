import { sha1 } from '@/lib/crypto';
import { stringify } from '@/lib/stringify';

/**
 * Generates a v5 (name-based, SHA-1) UUID.
 *
 * @param name The name to base the UUID on.
 * @param namespace The namespace UUID.
 * @returns A new v5 UUID string.
 *
 * @example
 * ```ts
 * import { v5, NS } from '@se-oss/uuid';
 *
 * const uuid = await v5('hello.world', NS.DNS); // -> '016f2f48-6366-5527-a36c-217e573a0a52'
 * ```
 */
export async function v5(name: string, namespace: string): Promise<string> {
  const textEncoder = new TextEncoder();
  const data = textEncoder.encode(namespace + name);
  const hash = await sha1(data);
  const hashBytes = Array.from(new Uint8Array(hash));
  hashBytes[6] = (hashBytes[6] & 0x0f) | 0x50;
  hashBytes[8] = (hashBytes[8] & 0x3f) | 0x80;
  return stringify(hashBytes);
}
