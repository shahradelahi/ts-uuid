import { validate } from './validate';

const byteToHex: string[] = [];
for (let i = 0; i < 256; ++i) {
  byteToHex.push((i + 256).toString(16).slice(1));
}

/**
 * Converts a byte array to a UUID string without any validation.
 *
 * @internal
 * @param arr The byte array to convert.
 * @param offset The offset to start from in the byte array.
 * @returns The UUID string.
 */
export function unsafeStringify(arr: number[] | Uint8Array, offset = 0) {
  return (
    byteToHex[arr[offset + 0]] +
    byteToHex[arr[offset + 1]] +
    byteToHex[arr[offset + 2]] +
    byteToHex[arr[offset + 3]] +
    '-' +
    byteToHex[arr[offset + 4]] +
    byteToHex[arr[offset + 5]] +
    '-' +
    byteToHex[arr[offset + 6]] +
    byteToHex[arr[offset + 7]] +
    '-' +
    byteToHex[arr[offset + 8]] +
    byteToHex[arr[offset + 9]] +
    '-' +
    byteToHex[arr[offset + 10]] +
    byteToHex[arr[offset + 11]] +
    byteToHex[arr[offset + 12]] +
    byteToHex[arr[offset + 13]] +
    byteToHex[arr[offset + 14]] +
    byteToHex[arr[offset + 15]]
  ).toLowerCase();
}

/**
 * Converts a `Uint8Array` (byte array) to a UUID string.
 *
 * @param arr The byte array to convert.
 * @param offset The offset to start from in the byte array.
 * @returns The UUID as a string.
 * @throws {TypeError} If the resulting UUID is invalid.
 *
 * @example
 * ```ts
 * import { stringify } from '@se-oss/uuid';
 *
 * const bytes = new Uint8Array([ 169, 182, 248, 228, 123, 59, 76, 143, 143, 139, 158, 142, 45, 43, 28, 109 ]);
 * const uuid = stringify(bytes);
 * // -> 'a9b6f8e4-7b3b-4c8f-8f8b-9e8e2d2b1c6d'
 * ```
 */
export function stringify(arr: number[] | Uint8Array, offset = 0) {
  const uuid = unsafeStringify(arr, offset);
  if (!validate(uuid)) {
    throw new TypeError('Stringified UUID is invalid');
  }
  return uuid;
}
