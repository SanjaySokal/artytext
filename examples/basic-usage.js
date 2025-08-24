const artytext = require('../dist/index.js');

console.log('=== ArtyText Basic Usage Examples ===\n');

// Password Generation
console.log('🔐 Password Generation:');
const password = artytext.generatePassword({
  length: 16,
  includeSymbols: true,
  excludeSimilar: true
});
console.log(`Secure Password: ${password}`);

const memorablePassword = artytext.generateMemorablePassword(4, '-', true);
console.log(`Memorable Password: ${memorablePassword}`);

const strength = artytext.checkPasswordStrength(password);
console.log(`Password Strength: ${strength.strength} (${strength.score}/100)`);
console.log('');

// Slug Generation
console.log('🔗 Slug Generation:');
const title = 'My Amazing Blog Post with Special Characters!';
const slug = artytext.generateSlug(title);
console.log(`Title: "${title}"`);
console.log(`Slug: ${slug}`);

const uniqueSlug = artytext.generateUniqueSlug(title);
console.log(`Unique Slug: ${uniqueSlug}`);
console.log('');

// Random Generation
console.log('🎲 Random Generation:');
console.log(`Random Integer (1-100): ${artytext.randomInt(1, 100)}`);
console.log(`Random Float (0-1): ${artytext.randomFloat(0, 1, 3)}`);
console.log(`Random String: ${artytext.randomString({ length: 8 })}`);
console.log(`Random UUID: ${artytext.randomUUID()}`);
console.log(`Random Color: ${artytext.randomColor()}`);
console.log(`Random RGB:`, artytext.randomRGB());
console.log('');

// Case Conversion
console.log('📝 Case Conversion:');
const text = 'hello world example';
console.log(`Original: "${text}"`);
console.log(`camelCase: ${artytext.toCamelCase(text)}`);
console.log(`kebab-case: ${artytext.toKebabCase(text)}`);
console.log(`snake_case: ${artytext.toSnakeCase(text)}`);
console.log(`PascalCase: ${artytext.toPascalCase(text)}`);
console.log(`Title Case: ${artytext.toTitleCase(text)}`);
console.log(`Sentence case: ${artytext.toSentenceCase(text + '.')}`);
console.log('');

// Text Utilities
console.log('✂️ Text Utilities:');
const longText = 'This is a very long text that needs to be truncated for display purposes.';
console.log(`Original: "${longText}"`);
console.log(`Truncated (30 chars): "${artytext.truncate(longText, { length: 30 })}"`);
console.log(`Word-preserved: "${artytext.truncate(longText, { length: 30, preserveWords: true })}"`);

console.log(`Reversed: "${artytext.reverse('Hello')}"`);
console.log(`Word Count: ${artytext.countWords(longText)}`);
console.log(`Character Count: ${artytext.countCharacters(longText)}`);
console.log(`Character Count (no spaces): ${artytext.countCharacters(longText, false)}`);
console.log('');

// Text Formatting
console.log('🎨 Text Formatting:');
console.log(`Phone: ${artytext.format('1234567890', { type: 'phone' })}`);
console.log(`Credit Card: ${artytext.format('1234567890123456', { type: 'credit-card' })}`);
console.log(`SSN: ${artytext.format('123456789', { type: 'ssn' })}`);
console.log(`Currency: ${artytext.format('1234.56', { type: 'currency' })}`);

const masked = artytext.mask('1234567890', { pattern: '(###) ###-####' });
console.log(`Masked: ${masked}`);
console.log('');

// Complete Example
console.log('🚀 Complete Example:');
const userInput = {
  title: 'My Amazing Blog Post!',
  firstName: 'john',
  lastName: 'doe',
  phone: '1234567890',
  password: 'weakpass'
};

const processed = {
  slug: artytext.generateSlug(userInput.title, { maxLength: 50 }),
  fullName: artytext.toTitleCase(`${userInput.firstName} ${userInput.lastName}`),
  phone: artytext.format(userInput.phone, { type: 'phone' }),
  password: artytext.generatePassword({ length: 12, includeSymbols: true }),
  userId: artytext.randomUUID(),
  themeColor: artytext.randomColor()
};

console.log('User Input:', userInput);
console.log('Processed Data:', processed);
