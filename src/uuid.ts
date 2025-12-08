import { parse } from '@/lib/parse';
import { stringify } from '@/lib/stringify';

import { getTimestamp as getTimestampUtil, version as versionUtil } from './utils';

/**
 * Represents a UUID (Universally Unique Identifier) object, providing methods for validation,
 * version detection, timestamp extraction, and conversion to/from byte arrays.
 *
 * The `UUID` class offers an object-oriented way to interact with UUIDs,
 * complementing the functional API of the library.
 *
 * @example
 * ```ts
 * import { UUID, v4, v7 } from '@se-oss/uuid';
 *
 * // Create a UUID from a string
 * const uuidV4 = new UUID(v4());
 * console.log(uuidV4.toString()); // -> 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'
 *
 * // Create a UUID from a byte array
 * const bytes = new Uint8Array([ ... ]); // 16 bytes
 * const uuidFromBytes = new UUID(bytes);
 *
 * // Get UUID version
 * console.log(uuidV4.getVersion()); // -> 4
 *
 * // Get timestamp for time-based UUIDs
 * const uuidV7 = new UUID(v7());
 * console.log(uuidV7.getTimestamp()); // -> Date object
 *
 * // Convert to bytes
 * const uuidBytes = uuidV4.toBytes(); // -> Uint8Array(16)
 *
 * // Compare UUIDs
 * const anotherUuidV4 = new UUID(v4());
 * console.log(uuidV4.equals(anotherUuidV4)); // -> false
 * console.log(uuidV4.equals(uuidV4.toString())); // -> true
 * ```
 */
export class UUID {
  readonly #bytes: Uint8Array;

  /**
   * Creates an instance of UUID from a string or a Uint8Array.
   *
   * @param uuid The UUID string or a 16-byte Uint8Array.
   * @throws {TypeError} If the UUID string is invalid, the byte array length is not 16,
   *   or the byte array represents an invalid UUID.
   */
  constructor(uuid: string | Uint8Array) {
    if (typeof uuid === 'string') {
      this.#bytes = parse(uuid);
    } else if (uuid instanceof Uint8Array) {
      if (uuid.length !== 16) {
        throw new TypeError('UUID byte array must be 16 bytes long');
      }
      // Validate the byte array by attempting to stringify it
      stringify(uuid);
      this.#bytes = new Uint8Array(uuid);
    } else {
      throw new TypeError('Invalid UUID format. Must be a string or Uint8Array.');
    }
  }

  /**
   * Returns the version number of the UUID.
   *
   * @returns The UUID version (e.g., 1, 3, 4, 5, 6, 7, or 0 for NIL).
   */
  getVersion(): number {
    return versionUtil(this.toString());
  }

  /**
   * Extracts the timestamp from time-based UUIDs (v1, v6, v7).
   *
   * @returns A `Date` object if the UUID is time-based, otherwise `null`.
   */
  getTimestamp(): Date | null {
    return getTimestampUtil(this.toString());
  }

  /**
   * Returns the 16-byte representation of the UUID.
   *
   * @returns A new `Uint8Array` containing the UUID bytes.
   */
  toBytes(): Uint8Array {
    return new Uint8Array(this.#bytes);
  }

  /**
   * Converts the UUID to its canonical string representation.
   *
   * @returns The UUID as a string (e.g., 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx').
   */
  toString(): string {
    return stringify(this.#bytes);
  }

  /**
   * Compares this UUID with another UUID object or string for equality.
   *
   * @param other The UUID object or string to compare against.
   * @returns `true` if the UUIDs are equal, `false` otherwise.
   * @example
   * ```ts
   * const uuid1 = new UUID('a9b6f8e4-7b3b-4c8f-8f8b-9e8e2d2b1c6d');
   * const uuid2 = new UUID('a9b6f8e4-7b3b-4c8f-8f8b-9e8e2d2b1c6d');
   * const uuid3 = new UUID('00000000-0000-0000-0000-000000000000');
   *
   * console.log(uuid1.equals(uuid2)); // -> true
   * console.log(uuid1.equals('a9b6f8e4-7b3b-4c8f-8f8b-9e8e2d2b1c6d')); // -> true
   * console.log(uuid1.equals(uuid3)); // -> false
   * console.log(uuid1.equals('not-a-uuid')); // -> false
   * ```
   */
  equals(other: UUID | string): boolean {
    try {
      const otherBytes = other instanceof UUID ? other.#bytes : parse(String(other));
      if (this.#bytes.length !== otherBytes.length) {
        return false;
      }
      for (let i = 0; i < this.#bytes.length; i++) {
        if (this.#bytes[i] !== otherBytes[i]) {
          return false;
        }
      }
      return true;
    } catch (e) {
      // If parsing the other string fails, they cannot be equal
      return false;
    }
  }
}
