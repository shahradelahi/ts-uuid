const REGEX =
  /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000)$/i;

/**
 * Checks if a string is a valid UUID.
 *
 * @param uuid The string to validate.
 * @returns `true` if the string is a valid UUID, otherwise `false`.
 *
 * @example
 * ```ts
 * import { validate, v4 } from '@se-oss/uuid';
 *
 * const uuid = v4();
 * validate(uuid); // -> true
 * validate('not-a-uuid'); // -> false
 * ```
 */
export function validate(uuid: string) {
  return typeof uuid === 'string' && REGEX.test(uuid);
}
