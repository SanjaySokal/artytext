import { RandomOptions } from '../types';

/**
 * Generate a random integer between min and max (inclusive)
 * @param min - Minimum value (default: 0)
 * @param max - Maximum value (default: 100)
 * @returns Random integer
 */
export function randomInt(min: number = 0, max: number = 100): number {
  // Handle single parameter case (treat as max)
  if (arguments.length === 1) {
    max = min;
    min = 0;
  }
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Generate a random float between min and max
 * @param min - Minimum value (default: 0)
 * @param max - Maximum value (default: 1)
 * @param decimals - Number of decimal places (default: 2)
 * @returns Random float
 */
export function randomFloat(min: number = 0, max: number = 1, decimals: number = 2): number {
  const random = Math.random() * (max - min) + min;
  return Number(random.toFixed(decimals));
}

/**
 * Generate a random string with specified options
 * @param options - Random string generation options
 * @returns Random string
 */
export function randomString(options: RandomOptions = {}): string {
  const {
    length = 10,
    charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',
  } = options;

  let result = '';
  for (let i = 0; i < length; i++) {
    result += charset.charAt(Math.floor(Math.random() * charset.length));
  }
  return result;
}

/**
 * Generate a random number string
 * @param length - Length of the number string (default: 6)
 * @returns Random number string
 */
export function randomNumberString(length: number = 6): string {
  return randomString({ length, charset: '0123456789' });
}

/**
 * Generate a random hexadecimal string
 * @param length - Length of the hex string (default: 8)
 * @param uppercase - Whether to use uppercase letters (default: false)
 * @returns Random hex string
 */
export function randomHex(length: number = 8, uppercase: boolean = false): string {
  const hex = randomString({ length, charset: '0123456789abcdef' });
  return uppercase ? hex.toUpperCase() : hex;
}

/**
 * Generate a random UUID (version 4)
 * @returns Random UUID string
 */
export function randomUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

/**
 * Generate a random color in hex format
 * @param includeHash - Whether to include # prefix (default: true)
 * @returns Random hex color
 */
export function randomColor(includeHash: boolean = true): string {
  const color = Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
  return includeHash ? `#${color}` : color;
}

/**
 * Generate a random RGB color
 * @returns Random RGB color object
 */
export function randomRGB(): { r: number; g: number; b: number } {
  return {
    r: randomInt(0, 255),
    g: randomInt(0, 255),
    b: randomInt(0, 255),
  };
}

/**
 * Generate a random item from an array
 * @param array - Array to pick from
 * @returns Random item from array
 */
export function randomItem<T>(array: T[]): T {
  if (array.length === 0) {
    throw new Error('Cannot pick random item from empty array');
  }
  return array[Math.floor(Math.random() * array.length)];
}

/**
 * Generate multiple random items from an array
 * @param array - Array to pick from
 * @param count - Number of items to pick
 * @param allowDuplicates - Whether to allow duplicate picks (default: false)
 * @returns Array of random items
 */
export function randomItems<T>(array: T[], count: number, allowDuplicates: boolean = false): T[] {
  if (array.length === 0) {
    throw new Error('Cannot pick random items from empty array');
  }

  if (count > array.length && !allowDuplicates) {
    throw new Error(`Cannot pick ${count} unique items from array of length ${array.length}`);
  }

  if (allowDuplicates) {
    const result: T[] = [];
    for (let i = 0; i < count; i++) {
      result.push(randomItem(array));
    }
    return result;
  } else {
    const shuffled = [...array].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  }
}

/**
 * Generate a random boolean
 * @param probability - Probability of true (0-1, default: 0.5)
 * @returns Random boolean
 */
export function randomBoolean(probability: number = 0.5): boolean {
  return Math.random() < probability;
}

/**
 * Generate a random date within a range
 * @param startDate - Start date (default: 1 year ago)
 * @param endDate - End date (default: now)
 * @returns Random date
 */
export function randomDate(startDate?: Date, endDate?: Date): Date {
  const start = startDate || new Date(Date.now() - 365 * 24 * 60 * 60 * 1000);
  const end = endDate || new Date();
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}
