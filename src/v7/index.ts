import { stringify } from '@/lib/stringify';
import { randomBytes } from '@/utils';

let lastMsecs = 0;
let counter = 0;

/**
 * Generates a v7 (Unix Epoch time-based) UUID.
 *
 * @returns A new v7 UUID string.
 *
 * @example
 * ```ts
 * import { v7 } from '@se-oss/uuid';
 *
 * const uuid = v7(); // -> '018f9e2c-0a8c-7b2a-8b0f-9e8e2d2b1c6d'
 * ```
 */
export function v7() {
  const bytes = randomBytes(new Uint8Array(16));
  const msecs = Date.now();

  if (msecs < lastMsecs) {
    counter = 0;
  }

  if (msecs === lastMsecs) {
    counter++;
  } else {
    counter = 0;
  }

  lastMsecs = msecs;

  bytes[0] = (msecs / 0x10000000000) & 0xff;
  bytes[1] = (msecs / 0x100000000) & 0xff;
  bytes[2] = (msecs / 0x1000000) & 0xff;
  bytes[3] = (msecs / 0x10000) & 0xff;
  bytes[4] = (msecs / 0x100) & 0xff;
  bytes[5] = msecs & 0xff;

  bytes[6] = (bytes[6] & 0x0f) | 0x70;
  bytes[6] = (bytes[6] & 0xf0) | ((counter >> 8) & 0x0f);
  bytes[7] = counter & 0xff;

  bytes[8] = (bytes[8] & 0x3f) | 0x80;

  return stringify(bytes);
}
