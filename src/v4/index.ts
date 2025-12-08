import { unsafeStringify } from '@/lib/stringify';
import { V4Options } from '@/typings';
import { randomBytes } from '@/utils';

/**
 * Generates a v4 (random) UUID.
 *
 * @param options Optional settings for the UUID generation.
 * @returns A new v4 UUID string.
 *
 * @example
 * ```ts
 * import { v4 } from '@se-oss/uuid';
 *
 * const uuid = v4(); // -> '1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed'
 * ```
 */
export function v4(options?: V4Options) {
  const rnds = options?.random ?? randomBytes(new Uint8Array(16));
  rnds[6] = (rnds[6] & 0x0f) | 0x40;
  rnds[8] = (rnds[8] & 0x3f) | 0x80;
  return unsafeStringify(rnds);
}
