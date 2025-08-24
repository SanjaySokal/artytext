import { PasswordOptions } from '../types';

const UPPERCASE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE_CHARS = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()_+-=[]{}|;:,.<>?';
const SIMILAR_CHARS = 'il1Lo0O';
const AMBIGUOUS_CHARS = '{}[]()/\\\'"`~,;:.<>';

/**
 * Generate a random password with specified options
 * @param options - Password generation options
 * @returns Generated password string
 */
export function generatePassword(options: PasswordOptions = {}): string {
  const {
    length = 12,
    includeUppercase = true,
    includeLowercase = true,
    includeNumbers = true,
    includeSymbols = false,
    excludeSimilar = false,
    excludeAmbiguous = false,
  } = options;

  let charset = '';
  
  if (includeUppercase) charset += UPPERCASE_CHARS;
  if (includeLowercase) charset += LOWERCASE_CHARS;
  if (includeNumbers) charset += NUMBERS;
  if (includeSymbols) charset += SYMBOLS;
  
  if (excludeSimilar) {
    charset = charset.split('').filter(char => !SIMILAR_CHARS.includes(char)).join('');
  }
  
  if (excludeAmbiguous) {
    charset = charset.split('').filter(char => !AMBIGUOUS_CHARS.includes(char)).join('');
  }

  if (charset.length === 0) {
    throw new Error('No character set available with the given options');
  }

  let password = '';
  
  // Ensure at least one character from each selected character set (after exclusions)
  const requiredChars: string[] = [];
  if (includeUppercase) {
    const upperChars = excludeSimilar ? UPPERCASE_CHARS.split('').filter(char => !SIMILAR_CHARS.includes(char)).join('') : UPPERCASE_CHARS;
    const upperCharsFiltered = excludeAmbiguous ? upperChars.split('').filter(char => !AMBIGUOUS_CHARS.includes(char)).join('') : upperChars;
    if (upperCharsFiltered) requiredChars.push(upperCharsFiltered[Math.floor(Math.random() * upperCharsFiltered.length)]);
  }
  if (includeLowercase) {
    const lowerChars = excludeSimilar ? LOWERCASE_CHARS.split('').filter(char => !SIMILAR_CHARS.includes(char)).join('') : LOWERCASE_CHARS;
    const lowerCharsFiltered = excludeAmbiguous ? lowerChars.split('').filter(char => !AMBIGUOUS_CHARS.includes(char)).join('') : lowerChars;
    if (lowerCharsFiltered) requiredChars.push(lowerCharsFiltered[Math.floor(Math.random() * lowerCharsFiltered.length)]);
  }
  if (includeNumbers) {
    const numChars = excludeSimilar ? NUMBERS.split('').filter(char => !SIMILAR_CHARS.includes(char)).join('') : NUMBERS;
    const numCharsFiltered = excludeAmbiguous ? numChars.split('').filter(char => !AMBIGUOUS_CHARS.includes(char)).join('') : numChars;
    if (numCharsFiltered) requiredChars.push(numCharsFiltered[Math.floor(Math.random() * numCharsFiltered.length)]);
  }
  if (includeSymbols) {
    const symChars = excludeSimilar ? SYMBOLS.split('').filter(char => !SIMILAR_CHARS.includes(char)).join('') : SYMBOLS;
    const symCharsFiltered = excludeAmbiguous ? symChars.split('').filter(char => !AMBIGUOUS_CHARS.includes(char)).join('') : symChars;
    if (symCharsFiltered) requiredChars.push(symCharsFiltered[Math.floor(Math.random() * symCharsFiltered.length)]);
  }
  
  // Add required characters first
  for (let i = 0; i < Math.min(requiredChars.length, length); i++) {
    password += requiredChars[i];
  }
  
  // Fill the rest with random characters
  for (let i = password.length; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * charset.length);
    password += charset[randomIndex];
  }
  
  // Shuffle the password
  return password.split('').sort(() => Math.random() - 0.5).join('');
}

/**
 * Generate a memorable password using words
 * @param wordCount - Number of words to use (default: 4)
 * @param separator - Separator between words (default: '-')
 * @param includeNumbers - Whether to include numbers (default: true)
 * @returns Memorable password string
 */
export function generateMemorablePassword(
  wordCount: number = 4,
  separator: string = '-',
  includeNumbers: boolean = true
): string {
  const words = [
    'apple', 'banana', 'cherry', 'dragon', 'eagle', 'forest', 'garden', 'house',
    'island', 'jungle', 'knight', 'lemon', 'mountain', 'ocean', 'planet', 'queen',
    'river', 'star', 'tiger', 'umbrella', 'village', 'water', 'xylophone', 'yellow',
    'zebra', 'adventure', 'beautiful', 'creative', 'delicious', 'excellent'
  ];

  const selectedWords = [];
  for (let i = 0; i < wordCount; i++) {
    const randomIndex = Math.floor(Math.random() * words.length);
    selectedWords.push(words[randomIndex]);
  }

  let password = selectedWords.join(separator);

  if (includeNumbers) {
    const randomNumber = Math.floor(Math.random() * 1000);
    password += randomNumber.toString();
  }

  return password;
}

/**
 * Check password strength and return a score
 * @param password - Password to check
 * @returns Object with score (0-100) and feedback
 */
export function checkPasswordStrength(password: string): {
  score: number;
  feedback: string[];
  strength: 'weak' | 'fair' | 'good' | 'strong' | 'very-strong';
} {
  const feedback: string[] = [];
  let score = 0;

  // Length check
  if (password.length < 8) {
    feedback.push('Password should be at least 8 characters long');
  } else if (password.length >= 12) {
    score += 25;
  } else {
    score += 15;
  }

  // Character variety checks
  if (/[a-z]/.test(password)) score += 10;
  else feedback.push('Include lowercase letters');

  if (/[A-Z]/.test(password)) score += 10;
  else feedback.push('Include uppercase letters');

  if (/[0-9]/.test(password)) score += 10;
  else feedback.push('Include numbers');

  if (/[^A-Za-z0-9]/.test(password)) score += 15;
  else feedback.push('Include special characters');

  // Complexity checks
  if (/(.)\1{2,}/.test(password)) {
    score -= 10;
    feedback.push('Avoid repeated characters');
  }

  if (/^(.)\1+$/.test(password)) {
    score -= 20;
    feedback.push('Avoid using the same character repeatedly');
  }

  // Common patterns (only exact matches or common sequences)
  if (/123|abc|qwe|admin/i.test(password) || /^password$/i.test(password)) {
    score -= 15;
    feedback.push('Avoid common patterns');
  }
  


  // Determine strength level
  let strength: 'weak' | 'fair' | 'good' | 'strong' | 'very-strong';
  if (score < 30) strength = 'weak';
  else if (score < 50) strength = 'fair';
  else if (score < 65) strength = 'good';
  else if (score < 85) strength = 'strong';
  else strength = 'very-strong';

  return { score: Math.max(0, Math.min(100, score)), feedback, strength };
}
