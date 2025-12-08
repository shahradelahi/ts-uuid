import { stringify } from '@/lib/stringify';
import { V1Options } from '@/typings';
import { v1setup } from '@/utils';

/**
 * Generates a v1 (timestamp-based) UUID.
 *
 * @param options Optional settings for the UUID generation.
 * @returns A new v1 UUID string.
 *
 * @example
 * ```ts
 * import { v1 } from '@se-oss/uuid';
 *
 * const uuid = v1(); // -> 'a9b6f8e4-7b3b-11ef-8f8b-9e8e2d2b1c6d'
 * ```
 */
export function v1(options?: V1Options) {
  let i = 0;
  const b = new Uint8Array(16);

  const { msecs: msecs, nsecs: nsecs, clockseq: Clockseq, node: Node } = v1setup(options);

  const msecs_ = msecs + 12219292800000;
  const tl = ((msecs_ & 0xfffffff) * 10000 + nsecs) % 0x100000000;
  b[i++] = (tl >>> 24) & 0xff;
  b[i++] = (tl >>> 16) & 0xff;
  b[i++] = (tl >>> 8) & 0xff;
  b[i++] = tl & 0xff;
  const tmh = ((msecs_ / 0x100000000) * 10000) & 0xfffffff;
  b[i++] = (tmh >>> 8) & 0xff;
  b[i++] = tmh & 0xff;
  b[i++] = ((tmh >>> 24) & 0x0f) | 0x10;
  b[i++] = (tmh >>> 16) & 0xff;
  b[i++] = ((Clockseq >>> 8) & 0x3f) | 0x80;
  b[i++] = Clockseq & 0xff;
  for (let n = 0; n < 6; ++n) {
    b[i + n] = Node[n];
  }
  return stringify(b);
}
