import { stringify } from '@/lib/stringify';
import { V1Options } from '@/typings';
import { v1setup } from '@/utils';

/**
 * Generates a v6 (reordered time-based) UUID.
 *
 * @param options Optional settings for the UUID generation.
 * @returns A new v6 UUID string.
 *
 * @example
 * ```ts
 * import { v6 } from '@se-oss/uuid';
 *
 * const uuid = v6(); // -> '1ef7b3b-a9b6-68e4-8f8b-9e8e2d2b1c6d'
 * ```
 */
export function v6(options?: V1Options) {
  let i = 0;
  const b = new Uint8Array(16);

  const { msecs: msecs, nsecs: nsecs, clockseq: Clockseq, node: Node } = v1setup(options);

  const timestamp = BigInt(msecs) + 12219292800000n;
  const timestampNs = timestamp * 10000n + BigInt(nsecs);

  const timeHigh = (timestampNs >> 12n) & 0xffffffffffffn;
  const timeLow = timestampNs & 0xfffn;

  b[i++] = Number((timeHigh >> 40n) & 0xffn);
  b[i++] = Number((timeHigh >> 32n) & 0xffn);
  b[i++] = Number((timeHigh >> 24n) & 0xffn);
  b[i++] = Number((timeHigh >> 16n) & 0xffn);
  b[i++] = Number((timeHigh >> 8n) & 0xffn);
  b[i++] = Number(timeHigh & 0xffn);

  b[i++] = Number(((timeLow >> 8n) & 0x0fn) | 0x60n);
  b[i++] = Number(timeLow & 0xffn);

  b[i++] = ((Clockseq >>> 8) & 0x3f) | 0x80;
  b[i++] = Clockseq & 0xff;
  for (let n = 0; n < 6; ++n) {
    b[i + n] = Node[n];
  }
  return stringify(b);
}
