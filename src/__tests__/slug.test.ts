import {
  generateSlug,
  generateUniqueSlug,
  generateRandomSlug,
  slugToText,
  isValidSlug,
} from '../utils/slug';

describe('Slug Utilities', () => {
  describe('generateSlug', () => {
    it('should generate a basic slug', () => {
      const slug = generateSlug('Hello World');
      expect(slug).toBe('hello-world');
    });

    it('should handle special characters', () => {
      const slug = generateSlug('Hello & World!');
      expect(slug).toBe('hello-world');
    });

    it('should handle multiple spaces and special characters', () => {
      const slug = generateSlug('Hello   World!!!');
      expect(slug).toBe('hello-world');
    });

    it('should use custom separator', () => {
      const slug = generateSlug('Hello World', { separator: '_' });
      expect(slug).toBe('hello_world');
    });

    it('should preserve case when lowercase is false', () => {
      const slug = generateSlug('Hello World', { lowercase: false });
      expect(slug).toBe('Hello-World');
    });

    it('should not remove special characters when specified', () => {
      const slug = generateSlug('Hello & World!', { removeSpecialChars: false });
      expect(slug).toBe('hello-&-world!');
    });

    it('should respect max length', () => {
      const slug = generateSlug('This is a very long title', { maxLength: 10 });
      expect(slug).toBe('this-is-a');
    });

    it('should handle empty string', () => {
      const slug = generateSlug('');
      expect(slug).toBe('');
    });

    it('should handle null/undefined', () => {
      const slug = generateSlug(null as any);
      expect(slug).toBe('');
    });
  });

  describe('generateUniqueSlug', () => {
    it('should generate a unique slug with timestamp', () => {
      const slug = generateUniqueSlug('Hello World');
      expect(slug).toMatch(/^hello-world-[a-z0-9]+$/);
    });

    it('should use custom options', () => {
      const slug = generateUniqueSlug('Hello World', { separator: '_' });
      expect(slug).toMatch(/^hello_world-[a-z0-9]+$/);
    });
  });

  describe('generateRandomSlug', () => {
    it('should generate a random slug with default suffix length', () => {
      const slug = generateRandomSlug('Hello World');
      expect(slug).toMatch(/^hello-world-[a-z0-9]{6}$/);
    });

    it('should generate a random slug with custom suffix length', () => {
      const slug = generateRandomSlug('Hello World', {}, 8);
      expect(slug).toMatch(/^hello-world-[a-z0-9]{8}$/);
    });

    it('should use custom options', () => {
      const slug = generateRandomSlug('Hello World', { separator: '_' }, 4);
      expect(slug).toMatch(/^hello_world-[a-z0-9]{4}$/);
    });
  });

  describe('slugToText', () => {
    it('should convert slug back to text', () => {
      const text = slugToText('hello-world');
      expect(text).toBe('Hello World');
    });

    it('should handle custom separator', () => {
      const text = slugToText('hello_world', '_');
      expect(text).toBe('Hello World');
    });

    it('should handle empty string', () => {
      const text = slugToText('');
      expect(text).toBe('');
    });
  });

  describe('isValidSlug', () => {
    it('should return true for valid slug', () => {
      expect(isValidSlug('hello-world')).toBe(true);
      expect(isValidSlug('hello123')).toBe(true);
      expect(isValidSlug('hello_world', '_')).toBe(true);
    });

    it('should return false for invalid slug', () => {
      expect(isValidSlug('hello world')).toBe(false);
      expect(isValidSlug('hello-world!')).toBe(false);
      expect(isValidSlug('-hello-world')).toBe(false);
      expect(isValidSlug('hello-world-')).toBe(false);
      expect(isValidSlug('')).toBe(false);
    });

    it('should handle custom separator', () => {
      expect(isValidSlug('hello_world', '_')).toBe(true);
      expect(isValidSlug('hello-world', '_')).toBe(false);
    });
  });
});
