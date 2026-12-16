import { crc32, internetChecksum } from '../../shared/lib/encode';

/**
 * A short message sent with three kinds of check value, and a received copy in which bits can be
 * flipped. Each check is computed again over the received bytes and compared with the one sent.
 * Bits are addressed as [byte, bit], bit 0 being the most significant, as in the bit toggler.
 */

export const MESSAGE = 'Data';
export const SENT = Uint8Array.from(MESSAGE, (c) => c.charCodeAt(0));

export type Flip = readonly [byte: number, bit: number];

export const flipBits = (data: Uint8Array, flips: readonly Flip[]): Uint8Array => {
  const out = Uint8Array.from(data);
  for (const [byte, bit] of flips) out[byte] ^= 0x80 >> bit;
  return out;
};

/** Even parity: one bit that makes the number of ones even. */
export const parity = (data: Uint8Array): number => data.reduce((p, b) => p ^ (b.toString(2).split('1').length - 1), 0) & 1;

export interface Method {
  id: 'parity' | 'internet' | 'crc32';
  label: string;
  bits: number;
  compute: (data: Uint8Array) => number;
}

export const METHODS: Method[] = [
  { id: 'parity', label: 'Parity bit', bits: 1, compute: parity },
  { id: 'internet', label: 'Internet checksum', bits: 16, compute: internetChecksum },
  { id: 'crc32', label: 'CRC-32', bits: 32, compute: crc32 },
];

export const formatCheck = (m: Method, value: number): string => (m.bits === 1 ? String(value) : '0x' + value.toString(16).padStart(m.bits / 4, '0'));

/** Whether the receiver notices the change: the check over the received bytes differs from the one sent. */
export const detects = (m: Method, received: Uint8Array): boolean => m.compute(received) !== m.compute(SENT);

export interface Preset {
  label: string;
  flips: Flip[];
  about: string;
}

export const PRESETS: Preset[] = [
  { label: 'One bit', flips: [[1, 7]], about: 'A single flipped bit: every method notices it.' },
  { label: 'Two bits', flips: [[0, 7], [1, 7]], about: 'Two flipped bits keep the number of ones even or odd as before, so parity misses them. The checksum and the CRC notice.' },
  { label: 'Two bits that cancel out', flips: [[0, 2], [2, 2]], about: 'The same bit position in two 16-bit words: one goes from 0 to 1, the other from 1 to 0. The sum of the words stays the same, so the Internet checksum misses it. Only the CRC notices.' },
  { label: 'A whole byte', flips: [[3, 0], [3, 1], [3, 2], [3, 3], [3, 4], [3, 5], [3, 6], [3, 7]], about: 'A burst of eight flipped bits: parity misses it, because eight is even. A CRC-32 catches every burst of up to 32 bits.' },
];
