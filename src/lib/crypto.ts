// eslint-disable-next-line @typescript-eslint/no-require-imports
export const crypto = globalThis.crypto ?? require('node:crypto').webcrypto;

export async function sha1(data: Uint8Array<any>): Promise<ArrayBuffer> {
  return await crypto.subtle.digest('SHA-1', data);
}
