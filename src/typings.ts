/**
 * Options for generating a v1 UUID.
 */
export interface V1Options {
  /**
   * A 6-byte array representing the machine's MAC address or a random value.
   * If not provided, a random node ID will be generated.
   *
   * @example [0x01, 0x23, 0x45, 0x67, 0x89, 0xab]
   */
  node?: number[];
  /**
   * A 14-bit value used to avoid duplicates when the clock is set backward.
   * If not provided, a random clock sequence will be generated.
   */
  clockseq?: number;
  /**
   * The timestamp in milliseconds since the Unix epoch.
   * Defaults to the current time.
   */
  msecs?: number;
  /**
   * The number of 100-nanosecond intervals since the last millisecond.
   * Used to create up to 10,000 unique UUIDs per millisecond.
   */
  nsecs?: number;
  /**
   * A 16-byte array of random values to seed the node ID and clock sequence.
   * Used only if `node` or `clockseq` are not provided.
   */
  random?: number[] | Uint8Array;
}

/**
 * Options for generating a v4 UUID.
 */
export interface V4Options {
  /**
   * A 16-byte array of random values to use for the UUID.
   * If not provided, cryptographically secure random values will be generated.
   */
  random?: number[] | Uint8Array;
}
