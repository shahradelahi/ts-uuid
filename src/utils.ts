import { crypto } from '@/lib/crypto';
import { parse } from '@/lib/parse';
import { validate } from '@/lib/validate';

import type { V1Options } from './typings';

export const randomBytes = crypto.getRandomValues.bind(crypto);

let lastMSecs = 0;
let lastNSecs = 0;

export function bytesToTimestamp(bytes: Uint8Array): bigint {
  return (
    (BigInt(bytes[0]) << 40n) |
    (BigInt(bytes[1]) << 32n) |
    (BigInt(bytes[2]) << 24n) |
    (BigInt(bytes[3]) << 16n) |
    (BigInt(bytes[4]) << 8n) |
    BigInt(bytes[5])
  );
}

export function v1setup(options?: V1Options): {
  msecs: number;
  nsecs: number;
  clockseq: number;
  node: number[];
} {
  let { node: Node, clockseq: Clockseq } = options ?? {};

  if (Node == null || Clockseq == null) {
    const seedBytes = options?.random ?? randomBytes(new Uint8Array(16));
    if (Node == null) {
      Node = [
        seedBytes[0] | 0x01,
        seedBytes[1],
        seedBytes[2],
        seedBytes[3],
        seedBytes[4],
        seedBytes[5],
      ];
    }

    if (Clockseq == null) {
      Clockseq = ((seedBytes[6] << 8) | seedBytes[7]) & 0x3fff;
    }
  }

  const { msecs = Date.now() } = options ?? {};
  let { nsecs = lastNSecs + 1 } = options ?? {};
  const dt = msecs - lastMSecs + (nsecs - lastNSecs) / 10000;
  if (dt < 0 && options?.clockseq == null) {
    Clockseq = (Clockseq + 1) & 0x3fff;
  }
  if ((dt < 0 || msecs > lastMSecs) && options?.nsecs == null) {
    nsecs = 0;
  }
  if (nsecs >= 10000) {
    throw new Error("Can't create more than 10M uuids/sec");
  }
  lastMSecs = msecs;
  lastNSecs = nsecs;

  return { msecs, nsecs, clockseq: Clockseq, node: Node };
}

/**
 * Extracts the timestamp from a v1, v6, or v7 UUID.
 *
 * @param uuid The UUID string.
 * @returns A `Date` object representing the timestamp, or `null` if the UUID is not time-based.
 * @throws {Error} If the UUID is invalid.
 *
 * @example
 * ```ts
 * import { getTimestamp, v7 } from '@se-oss/uuid';
 *
 * const uuid = v7();
 * const timestamp = getTimestamp(uuid); // -> Date object
 * ```
 */
export function getTimestamp(uuid: string): Date | null {
  if (!validate(uuid)) {
    throw new Error('Invalid UUID');
  }

  const bytes = parse(uuid);
  const version = bytes[6] >> 4;

  let timestamp: bigint;

  if (version === 1) {
    const timeLow =
      (BigInt(bytes[0]) << 24n) |
      (BigInt(bytes[1]) << 16n) |
      (BigInt(bytes[2]) << 8n) |
      BigInt(bytes[3]);
    const timeMid = (BigInt(bytes[4]) << 8n) | BigInt(bytes[5]);
    const timeHi = (BigInt(bytes[6] & 0x0f) << 8n) | BigInt(bytes[7]);
    timestamp = (timeHi << 48n) | (timeMid << 32n) | timeLow;
  } else if (version === 6) {
    const timeHigh = bytesToTimestamp(bytes);
    const timeMid = (BigInt(bytes[6] & 0x0f) << 8n) | BigInt(bytes[7]);
    timestamp = (timeHigh << 12n) | timeMid;
  } else if (version === 7) {
    const unixTsMs = bytesToTimestamp(bytes);
    return new Date(Number(unixTsMs));
  } else {
    return null;
  }

  const msecs = (timestamp - 122192928000000000n) / 10000n;
  return new Date(Number(msecs));
}

/**
 * Detects the version of a UUID.
 *
 * @param uuid The UUID string.
 * @returns The version number of the UUID.
 * @throws {Error} If the UUID is invalid.
 *
 * @example
 * ```ts
 * import { version, v4 } from '@se-oss/uuid';
 *
 * const uuid = v4();
 * const ver = version(uuid); // -> 4
 * ```
 */
export function version(uuid: string): number {
  if (!validate(uuid)) {
    throw new Error('Invalid UUID');
  }
  return parse(uuid)[6] >> 4;
}
