import { TruncateOptions, MaskOptions, FormatOptions } from '../types';

/**
 * Truncate text to a specified length
 * @param text - Text to truncate
 * @param options - Truncation options
 * @returns Truncated text
 */
export function truncate(text: string, options: TruncateOptions): string {
  const {
    length,
    suffix = '...',
    preserveWords = false,
    separator = ' ',
  } = options;

  if (!text || text.length <= length) {
    return text;
  }

  if (preserveWords) {
    const words = text.split(separator);
    let result = '';
    
    for (const word of words) {
      if ((result + word + suffix).length <= length) {
        result += (result ? separator : '') + word;
      } else {
        break;
      }
    }
    
    return result + suffix;
  } else {
    return text.substring(0, length - suffix.length) + suffix;
  }
}

/**
 * Reverse a string
 * @param text - Text to reverse
 * @returns Reversed text
 */
export function reverse(text: string): string {
  if (!text) return '';
  return text.split('').reverse().join('');
}

/**
 * Count words in text
 * @param text - Text to count words in
 * @returns Number of words
 */
export function countWords(text: string): number {
  if (!text) return 0;
  return text.trim().split(/\s+/).filter(word => word.length > 0).length;
}

/**
 * Count characters in text (with or without spaces)
 * @param text - Text to count characters in
 * @param includeSpaces - Whether to include spaces in count (default: true)
 * @returns Number of characters
 */
export function countCharacters(text: string, includeSpaces: boolean = true): number {
  if (!text) return 0;
  return includeSpaces ? text.length : text.replace(/\s/g, '').length;
}

/**
 * Remove duplicate characters from text
 * @param text - Text to remove duplicates from
 * @param caseSensitive - Whether to consider case (default: false)
 * @returns Text with duplicate characters removed
 */
export function removeDuplicates(text: string, caseSensitive: boolean = false): string {
  if (!text) return '';
  
  const seen = new Set<string>();
  const result: string[] = [];
  
  for (const char of text) {
    const key = caseSensitive ? char : char.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      result.push(char);
    }
  }
  
  return result.join('');
}

/**
 * Remove duplicate words from text
 * @param text - Text to remove duplicate words from
 * @param caseSensitive - Whether to consider case (default: false)
 * @returns Text with duplicate words removed
 */
export function removeDuplicateWords(text: string, caseSensitive: boolean = false): string {
  if (!text) return '';
  
  const words = text.split(/\s+/);
  const seen = new Set<string>();
  const result: string[] = [];
  
  for (const word of words) {
    const key = caseSensitive ? word : word.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      result.push(word);
    }
  }
  
  return result.join(' ');
}

/**
 * Mask text according to a pattern
 * @param text - Text to mask
 * @param options - Masking options
 * @returns Masked text
 */
export function mask(text: string, options: MaskOptions): string {
  const { pattern, placeholder = '*', reverse = false } = options;
  
  if (!text || !pattern) return text;
  
  let result = '';
  let textIndex = reverse ? text.length - 1 : 0;
  
  for (let i = 0; i < pattern.length; i++) {
    const patternChar = pattern[i];
    
    if (patternChar === '#') {
      if (reverse) {
        if (textIndex >= 0) {
          result = text[textIndex] + result;
          textIndex--;
        } else {
          result = placeholder + result;
        }
      } else {
        if (textIndex < text.length) {
          result += text[textIndex];
          textIndex++;
        } else {
          result += placeholder;
        }
      }
    } else {
      result += patternChar;
    }
  }
  
  return result;
}

/**
 * Format text according to common patterns
 * @param text - Text to format
 * @param options - Formatting options
 * @returns Formatted text
 */
export function format(text: string, options: FormatOptions): string {
  const { type, format: formatString, locale = 'en-US' } = options;
  
  if (!text) return '';
  
  switch (type) {
    case 'phone':
      return formatPhone(text, formatString);
    
    case 'credit-card':
      return formatCreditCard(text, formatString);
    
    case 'ssn':
      return formatSSN(text);
    
    case 'zip':
      return formatZip(text);
    
    case 'currency':
      return formatCurrency(text, locale);
    
    default:
      return text;
  }
}

/**
 * Format phone number
 * @param phone - Phone number to format
 * @param format - Format pattern (default: '(###) ###-####')
 * @returns Formatted phone number
 */
function formatPhone(phone: string, format: string = '(###) ###-####'): string {
  const digits = phone.replace(/\D/g, '');
  return mask(digits, { pattern: format });
}

/**
 * Format credit card number
 * @param card - Credit card number to format
 * @param format - Format pattern (default: '#### #### #### ####')
 * @returns Formatted credit card number
 */
function formatCreditCard(card: string, format: string = '#### #### #### ####'): string {
  const digits = card.replace(/\D/g, '');
  return mask(digits, { pattern: format });
}

/**
 * Format SSN
 * @param ssn - SSN to format
 * @returns Formatted SSN
 */
function formatSSN(ssn: string): string {
  const digits = ssn.replace(/\D/g, '');
  return mask(digits, { pattern: '###-##-####' });
}

/**
 * Format ZIP code
 * @param zip - ZIP code to format
 * @returns Formatted ZIP code
 */
function formatZip(zip: string): string {
  const digits = zip.replace(/\D/g, '');
  if (digits.length === 9) {
    return mask(digits, { pattern: '#####-####' });
  }
  return mask(digits, { pattern: '#####' });
}

/**
 * Format currency
 * @param amount - Amount to format
 * @param locale - Locale for formatting
 * @returns Formatted currency
 */
function formatCurrency(amount: string, locale: string): string {
  const num = parseFloat(amount);
  if (isNaN(num)) return amount;
  
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'USD',
  }).format(num);
}

/**
 * Capitalize first letter of each word
 * @param text - Text to capitalize
 * @returns Capitalized text
 */
export function capitalize(text: string): string {
  if (!text) return '';
  
  return text
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

/**
 * Capitalize first letter of first word only
 * @param text - Text to capitalize
 * @returns Text with first letter capitalized
 */
export function capitalizeFirst(text: string): string {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

/**
 * Remove extra whitespace from text
 * @param text - Text to clean
 * @returns Cleaned text
 */
export function removeExtraWhitespace(text: string): string {
  if (!text) return '';
  return text.replace(/\s+/g, ' ').trim();
}

/**
 * Remove all whitespace from text
 * @param text - Text to clean
 * @returns Text without whitespace
 */
export function removeWhitespace(text: string): string {
  if (!text) return '';
  return text.replace(/\s/g, '');
}

/**
 * Escape HTML special characters
 * @param text - Text to escape
 * @returns Escaped text
 */
export function escapeHtml(text: string): string {
  if (!text) return '';
  
  const htmlEscapes: { [key: string]: string } = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };
  
  return text.replace(/[&<>"']/g, char => htmlEscapes[char]);
}

/**
 * Unescape HTML special characters
 * @param text - Text to unescape
 * @returns Unescaped text
 */
export function unescapeHtml(text: string): string {
  if (!text) return '';
  
  const htmlUnescapes: { [key: string]: string } = {
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&#39;': "'",
  };
  
  return text.replace(/&amp;|&lt;|&gt;|&quot;|&#39;/g, entity => htmlUnescapes[entity]);
}
