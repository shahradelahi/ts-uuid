import { validate } from './validate';

const hexToByte: { [key: string]: number } = {};
for (let i = 0; i < 256; ++i) {
  hexToByte[(i + 256).toString(16).slice(1)] = i;
}

/**
 * Converts a UUID string to a `Uint8Array` (byte array).
 *
 * @param uuid The UUID string to parse.
 * @returns The UUID as a `Uint8Array`.
 * @throws {TypeError} If the UUID is invalid.
 *
 * @example
 * ```ts
 * import { parse } from '@se-oss/uuid';
 *
 * const bytes = parse('a9b6f8e4-7b3b-4c8f-8f8b-9e8e2d2b1c6d');
 * // -> Uint8Array(16) [ 169, 182, 248, 228, 123, 59, 76, 143, 143, 139, 158, 142, 45, 43, 28, 109 ]
 * ```
 */
export function parse(uuid: string) {
  if (!validate(uuid)) {
    throw new TypeError('Invalid UUID');
  }
  let v;
  const arr = new Uint8Array(16);
  arr[0] = (v = parseInt(uuid.slice(0, 8), 16)) >>> 24;
  arr[1] = (v >>> 16) & 0xff;
  arr[2] = (v >>> 8) & 0xff;
  arr[3] = v & 0xff;
  arr[4] = (v = parseInt(uuid.slice(9, 13), 16)) >>> 8;
  arr[5] = v & 0xff;
  arr[6] = (v = parseInt(uuid.slice(14, 18), 16)) >>> 8;
  arr[7] = v & 0xff;
  arr[8] = (v = parseInt(uuid.slice(19, 23), 16)) >>> 8;
  arr[9] = v & 0xff;
  arr[10] = (v = parseInt(uuid.slice(24, 36), 16)) / 0x10000000000;
  arr[11] = (v / 0x100000000) & 0xff;
  arr[12] = (v >>> 24) & 0xff;
  arr[13] = (v >>> 16) & 0xff;
  arr[14] = (v >>> 8) & 0xff;
  arr[15] = v & 0xff;
  return arr;
}
