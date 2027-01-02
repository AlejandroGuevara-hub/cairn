const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const ULID_PATTERN = /^[0-9A-HJKMNP-TV-Z]{26}$/;

export type RandomSource = (size: number) => Uint8Array;

function defaultRandom(size: number): Uint8Array {
  const bytes = new Uint8Array(size);
  globalThis.crypto.getRandomValues(bytes);
  return bytes;
}

export function createUlid(
  timestamp: number = Date.now(),
  random: RandomSource = defaultRandom,
): string {
  if (!Number.isInteger(timestamp) || timestamp < 0 || timestamp > 0xffffffffffff) {
    throw new RangeError('El timestamp del ULID está fuera de rango');
  }

  const bytes = random(10);
  if (bytes.length < 10) {
    throw new RangeError('La fuente aleatoria debe entregar al menos 10 bytes');
  }

  let time = BigInt(timestamp);
  const timeChars = new Array<string>(10);
  for (let index = 9; index >= 0; index -= 1) {
    timeChars[index] = ALPHABET[Number(time & 31n)] ?? '0';
    time >>= 5n;
  }

  let entropy = 0n;
  for (let index = 0; index < 10; index += 1) {
    entropy = (entropy << 8n) | BigInt(bytes[index] ?? 0);
  }

  const randomChars = new Array<string>(16);
  for (let index = 15; index >= 0; index -= 1) {
    randomChars[index] = ALPHABET[Number(entropy & 31n)] ?? '0';
    entropy >>= 5n;
  }

  return `${timeChars.join('')}${randomChars.join('')}`;
}

export function isValidUlid(value: string): boolean {
  return typeof value === 'string' && ULID_PATTERN.test(value);
}
