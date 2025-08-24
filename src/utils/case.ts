import { CaseType, TextCaseOptions } from '../types';

/**
 * Convert text to different case formats
 * @param text - Text to convert
 * @param options - Case conversion options
 * @returns Converted text
 */
export function changeCase(text: string, options: TextCaseOptions): string {
  const { type, preserveWords = false } = options;

  if (!text) return '';

  switch (type) {
    case 'lowercase':
      return text.toLowerCase();
    
    case 'uppercase':
      return text.toUpperCase();
    
    case 'camelCase':
      return toCamelCase(text, preserveWords);
    
    case 'kebab-case':
      return toKebabCase(text, preserveWords);
    
    case 'snake_case':
      return toSnakeCase(text, preserveWords);
    
    case 'pascalCase':
      return toPascalCase(text, preserveWords);
    
    case 'titleCase':
      return toTitleCase(text, preserveWords);
    
    case 'sentenceCase':
      return toSentenceCase(text, preserveWords);
    
    default:
      return text;
  }
}

/**
 * Convert to camelCase
 * @param text - Text to convert
 * @param preserveWords - Whether to preserve word boundaries
 * @returns camelCase text
 */
export function toCamelCase(text: string, preserveWords: boolean = false): string {
  if (!text) return '';

  const words = splitIntoWords(text, preserveWords);
  return words
    .map((word, index) => {
      if (index === 0) {
        return word.toLowerCase();
      }
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join('');
}

/**
 * Convert to kebab-case
 * @param text - Text to convert
 * @param preserveWords - Whether to preserve word boundaries
 * @returns kebab-case text
 */
export function toKebabCase(text: string, preserveWords: boolean = false): string {
  if (!text) return '';

  const words = splitIntoWords(text, preserveWords);
  return words.map(word => word.toLowerCase()).join('-');
}

/**
 * Convert to snake_case
 * @param text - Text to convert
 * @param preserveWords - Whether to preserve word boundaries
 * @returns snake_case text
 */
export function toSnakeCase(text: string, preserveWords: boolean = false): string {
  if (!text) return '';

  const words = splitIntoWords(text, preserveWords);
  return words.map(word => word.toLowerCase()).join('_');
}

/**
 * Convert to PascalCase
 * @param text - Text to convert
 * @param preserveWords - Whether to preserve word boundaries
 * @returns PascalCase text
 */
export function toPascalCase(text: string, preserveWords: boolean = false): string {
  if (!text) return '';

  const words = splitIntoWords(text, preserveWords);
  return words
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join('');
}

/**
 * Convert to Title Case
 * @param text - Text to convert
 * @param preserveWords - Whether to preserve word boundaries
 * @returns Title Case text
 */
export function toTitleCase(text: string, preserveWords: boolean = false): string {
  if (!text) return '';

  const words = splitIntoWords(text, preserveWords);
  return words
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

/**
 * Convert to Sentence case
 * @param text - Text to convert
 * @param preserveWords - Whether to preserve word boundaries
 * @returns Sentence case text
 */
export function toSentenceCase(text: string, preserveWords: boolean = false): string {
  if (!text) return '';

  const sentences = text.split(/[.!?]+/).filter(sentence => sentence.trim());
  return sentences
    .map(sentence => {
      const trimmed = sentence.trim();
      if (!trimmed) return '';
      
      const words = splitIntoWords(trimmed, preserveWords);
      const firstWord = words[0];
      const restWords = words.slice(1);
      
      return (
        firstWord.charAt(0).toUpperCase() + firstWord.slice(1).toLowerCase() +
        restWords.map(word => word.toLowerCase()).join(' ')
      );
    })
    .join('. ') + (text.endsWith('.') ? '.' : '');
}

/**
 * Split text into words based on various delimiters
 * @param text - Text to split
 * @param preserveWords - Whether to preserve existing word boundaries
 * @returns Array of words
 */
function splitIntoWords(text: string, preserveWords: boolean = false): string[] {
  if (preserveWords) {
    // Split by spaces, hyphens, underscores, and camelCase boundaries
    return text
      .split(/[\s\-_]+|(?=[A-Z][a-z])/)
      .filter(word => word.length > 0);
  } else {
    // Split by any non-alphanumeric character
    return text
      .split(/[^a-zA-Z0-9]+/)
      .filter(word => word.length > 0);
  }
}

/**
 * Convert text to alternating case (aLtErNaTiNg)
 * @param text - Text to convert
 * @returns Alternating case text
 */
export function toAlternatingCase(text: string): string {
  if (!text) return '';

  return text
    .split('')
    .map((char, index) => {
      if (index % 2 === 0) {
        return char.toLowerCase();
      } else {
        return char.toUpperCase();
      }
    })
    .join('');
}

/**
 * Convert text to sponge case (mOcKiNg)
 * @param text - Text to convert
 * @returns Sponge case text
 */
export function toSpongeCase(text: string): string {
  if (!text) return '';

  return text
    .split('')
    .map(char => {
      if (Math.random() > 0.5) {
        return char.toUpperCase();
      } else {
        return char.toLowerCase();
      }
    })
    .join('');
}

/**
 * Convert text to dot.case
 * @param text - Text to convert
 * @returns dot.case text
 */
export function toDotCase(text: string): string {
  if (!text) return '';

  const words = splitIntoWords(text);
  return words.map(word => word.toLowerCase()).join('.');
}

/**
 * Convert text to CONSTANT_CASE
 * @param text - Text to convert
 * @returns CONSTANT_CASE text
 */
export function toConstantCase(text: string): string {
  if (!text) return '';

  const words = splitIntoWords(text);
  return words.map(word => word.toUpperCase()).join('_');
}
