import { SlugOptions } from '../types';

/**
 * Generate a URL-friendly slug from a string
 * @param text - Text to convert to slug
 * @param options - Slug generation options
 * @returns URL-friendly slug string
 */
export function generateSlug(text: string, options: SlugOptions = {}): string {
  const {
    separator = '-',
    lowercase = true,
    removeSpecialChars = true,
    maxLength,
  } = options;

  if (!text) return '';

  let slug = text;

  // Convert to lowercase if specified
  if (lowercase) {
    slug = slug.toLowerCase();
  }

  // Remove special characters and replace with separator
  if (removeSpecialChars) {
    // Replace spaces and special characters with separator
    slug = slug
      .replace(/[^\w\s-]/g, '') // Remove special characters except spaces and hyphens
      .replace(/[\s_-]+/g, separator) // Replace spaces, underscores, and multiple hyphens with separator
      .replace(new RegExp(`^${separator}|${separator}$`, 'g'), ''); // Remove leading/trailing separators
  } else {
    // Only replace spaces with separator
    slug = slug
      .replace(/\s+/g, separator)
      .replace(new RegExp(`^${separator}|${separator}$`, 'g'), '');
  }

  // Apply max length if specified
  if (maxLength && slug.length > maxLength) {
    slug = slug.substring(0, maxLength);
    // Remove trailing separator if it exists
    if (slug.endsWith(separator)) {
      slug = slug.slice(0, -separator.length);
    }
  }

  return slug;
}

/**
 * Generate a slug with timestamp for unique URLs
 * @param text - Text to convert to slug
 * @param options - Slug generation options
 * @returns Unique slug with timestamp
 */
export function generateUniqueSlug(text: string, options: SlugOptions = {}): string {
  const baseSlug = generateSlug(text, options);
  const timestamp = Date.now().toString(36);
  return `${baseSlug}-${timestamp}`;
}

/**
 * Generate a slug with random suffix for unique URLs
 * @param text - Text to convert to slug
 * @param options - Slug generation options
 * @param suffixLength - Length of random suffix (default: 6)
 * @returns Unique slug with random suffix
 */
export function generateRandomSlug(
  text: string,
  options: SlugOptions = {},
  suffixLength: number = 6
): string {
  const baseSlug = generateSlug(text, options);
  const randomSuffix = Math.random().toString(36).substring(2, 2 + suffixLength);
  return `${baseSlug}-${randomSuffix}`;
}

/**
 * Convert a slug back to readable text
 * @param slug - Slug to convert back
 * @param separator - Separator used in the slug (default: '-')
 * @returns Readable text
 */
export function slugToText(slug: string, separator: string = '-'): string {
  if (!slug) return '';

  return slug
    .replace(new RegExp(separator, 'g'), ' ')
    .replace(/\b\w/g, l => l.toUpperCase());
}

/**
 * Check if a string is a valid slug
 * @param slug - String to check
 * @param separator - Expected separator (default: '-')
 * @returns True if valid slug
 */
export function isValidSlug(slug: string, separator: string = '-'): boolean {
  if (!slug) return false;

  // Escape special regex characters in separator
  const escapedSeparator = separator.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const slugRegex = new RegExp(`^[a-z0-9${escapedSeparator}]+$`);
  return slugRegex.test(slug) && !slug.startsWith(separator) && !slug.endsWith(separator);
}
