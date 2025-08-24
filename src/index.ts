// Export all types
export * from './types';

// Export password utilities
export {
  generatePassword,
  generateMemorablePassword,
  checkPasswordStrength,
} from './utils/password';

// Export slug utilities
export {
  generateSlug,
  generateUniqueSlug,
  generateRandomSlug,
  slugToText,
  isValidSlug,
} from './utils/slug';

// Export random utilities
export {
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
} from './utils/random';

// Export case utilities
export {
  changeCase,
  toCamelCase,
  toKebabCase,
  toSnakeCase,
  toPascalCase,
  toTitleCase,
  toSentenceCase,
  toAlternatingCase,
  toSpongeCase,
  toDotCase,
  toConstantCase,
} from './utils/case';

// Export text utilities
export {
  truncate,
  reverse,
  countWords,
  countCharacters,
  removeDuplicates,
  removeDuplicateWords,
  mask,
  format,
  capitalize,
  capitalizeFirst,
  removeExtraWhitespace,
  removeWhitespace,
  escapeHtml,
  unescapeHtml,
} from './utils/text';

// Default export with all utilities
const artytext = {
  // Password utilities
  generatePassword,
  generateMemorablePassword,
  checkPasswordStrength,
  
  // Slug utilities
  generateSlug,
  generateUniqueSlug,
  generateRandomSlug,
  slugToText,
  isValidSlug,
  
  // Random utilities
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
  
  // Case utilities
  changeCase,
  toCamelCase,
  toKebabCase,
  toSnakeCase,
  toPascalCase,
  toTitleCase,
  toSentenceCase,
  toAlternatingCase,
  toSpongeCase,
  toDotCase,
  toConstantCase,
  
  // Text utilities
  truncate,
  reverse,
  countWords,
  countCharacters,
  removeDuplicates,
  removeDuplicateWords,
  mask,
  format,
  capitalize,
  capitalizeFirst,
  removeExtraWhitespace,
  removeWhitespace,
  escapeHtml,
  unescapeHtml,
};

export default artytext;
