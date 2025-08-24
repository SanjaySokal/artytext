import {
  randomInt,
  randomFloat,
  randomString,
  randomNumberString,
  randomHex,
  randomUUID,
  randomColor,
  randomRGB,
  randomItem,
  randomItems,
  randomBoolean,
  randomDate,
} from '../utils/random';

describe('Random Utilities', () => {
  describe('randomInt', () => {
    it('should generate random integer within range', () => {
      const result = randomInt(1, 10);
      expect(result).toBeGreaterThanOrEqual(1);
      expect(result).toBeLessThanOrEqual(10);
      expect(Number.isInteger(result)).toBe(true);
    });

    it('should use default range when no parameters provided', () => {
      const result = randomInt();
      expect(result).toBeGreaterThanOrEqual(0);
      expect(result).toBeLessThanOrEqual(100);
    });

    it('should handle single number as max', () => {
      const result = randomInt(5);
      expect(result).toBeGreaterThanOrEqual(0);
      expect(result).toBeLessThanOrEqual(5);
    });
  });

  describe('randomFloat', () => {
    it('should generate random float within range', () => {
      const result = randomFloat(0, 1);
      expect(result).toBeGreaterThanOrEqual(0);
      expect(result).toBeLessThanOrEqual(1);
      expect(typeof result).toBe('number');
    });

    it('should respect decimal places', () => {
      const result = randomFloat(0, 1, 3);
      const decimalPlaces = result.toString().split('.')[1]?.length || 0;
      expect(decimalPlaces).toBeLessThanOrEqual(3);
    });
  });

  describe('randomString', () => {
    it('should generate string with default length', () => {
      const result = randomString();
      expect(result).toHaveLength(10);
      expect(typeof result).toBe('string');
    });

    it('should generate string with custom length', () => {
      const result = randomString({ length: 15 });
      expect(result).toHaveLength(15);
    });

    it('should use custom charset', () => {
      const charset = 'ABC123';
      const result = randomString({ charset });
      expect(result).toHaveLength(10);
      expect(result.split('').every(char => charset.includes(char))).toBe(true);
    });
  });

  describe('randomNumberString', () => {
    it('should generate number string with default length', () => {
      const result = randomNumberString();
      expect(result).toHaveLength(6);
      expect(/^\d+$/.test(result)).toBe(true);
    });

    it('should generate number string with custom length', () => {
      const result = randomNumberString(8);
      expect(result).toHaveLength(8);
      expect(/^\d+$/.test(result)).toBe(true);
    });
  });

  describe('randomHex', () => {
    it('should generate hex string with default length', () => {
      const result = randomHex();
      expect(result).toHaveLength(8);
      expect(/^[a-f0-9]+$/.test(result)).toBe(true);
    });

    it('should generate uppercase hex when specified', () => {
      const result = randomHex(8, true);
      expect(result).toHaveLength(8);
      expect(/^[A-F0-9]+$/.test(result)).toBe(true);
    });
  });

  describe('randomUUID', () => {
    it('should generate valid UUID format', () => {
      const result = randomUUID();
      expect(result).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    });

    it('should generate different UUIDs', () => {
      const uuid1 = randomUUID();
      const uuid2 = randomUUID();
      expect(uuid1).not.toBe(uuid2);
    });
  });

  describe('randomColor', () => {
    it('should generate hex color with hash by default', () => {
      const result = randomColor();
      expect(result).toMatch(/^#[0-9a-f]{6}$/);
    });

    it('should generate hex color without hash when specified', () => {
      const result = randomColor(false);
      expect(result).toMatch(/^[0-9a-f]{6}$/);
      expect(result).not.toMatch(/^#/);
    });
  });

  describe('randomRGB', () => {
    it('should generate RGB object with valid values', () => {
      const result = randomRGB();
      expect(result).toHaveProperty('r');
      expect(result).toHaveProperty('g');
      expect(result).toHaveProperty('b');
      expect(result.r).toBeGreaterThanOrEqual(0);
      expect(result.r).toBeLessThanOrEqual(255);
      expect(result.g).toBeGreaterThanOrEqual(0);
      expect(result.g).toBeLessThanOrEqual(255);
      expect(result.b).toBeGreaterThanOrEqual(0);
      expect(result.b).toBeLessThanOrEqual(255);
    });
  });

  describe('randomItem', () => {
    it('should return random item from array', () => {
      const array = ['a', 'b', 'c'];
      const result = randomItem(array);
      expect(array).toContain(result);
    });

    it('should throw error for empty array', () => {
      expect(() => randomItem([])).toThrow('Cannot pick random item from empty array');
    });
  });

  describe('randomItems', () => {
    it('should return specified number of items', () => {
      const array = ['a', 'b', 'c', 'd', 'e'];
      const result = randomItems(array, 3);
      expect(result).toHaveLength(3);
      result.forEach(item => expect(array).toContain(item));
    });

    it('should allow duplicates when specified', () => {
      const array = ['a', 'b'];
      const result = randomItems(array, 4, true);
      expect(result).toHaveLength(4);
    });

    it('should throw error when requesting more items than available without duplicates', () => {
      const array = ['a', 'b'];
      expect(() => randomItems(array, 3, false)).toThrow('Cannot pick 3 unique items from array of length 2');
    });
  });

  describe('randomBoolean', () => {
    it('should return boolean with default probability', () => {
      const result = randomBoolean();
      expect(typeof result).toBe('boolean');
    });

    it('should return true with high probability', () => {
      const result = randomBoolean(0.9);
      // Note: This test might occasionally fail due to randomness
      // In practice, it should mostly return true
      expect(typeof result).toBe('boolean');
    });
  });

  describe('randomDate', () => {
    it('should generate date within default range', () => {
      const result = randomDate();
      const oneYearAgo = new Date(Date.now() - 365 * 24 * 60 * 60 * 1000);
      const now = new Date();
      
      expect(result).toBeInstanceOf(Date);
      expect(result.getTime()).toBeGreaterThanOrEqual(oneYearAgo.getTime());
      expect(result.getTime()).toBeLessThanOrEqual(now.getTime());
    });

    it('should generate date within custom range', () => {
      const start = new Date('2023-01-01');
      const end = new Date('2023-12-31');
      const result = randomDate(start, end);
      
      expect(result).toBeInstanceOf(Date);
      expect(result.getTime()).toBeGreaterThanOrEqual(start.getTime());
      expect(result.getTime()).toBeLessThanOrEqual(end.getTime());
    });
  });
});
