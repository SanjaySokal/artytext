# What is ArtyText?

ArtyText is a comprehensive utility library designed to simplify common text manipulation tasks in JavaScript and TypeScript applications. Whether you're building a web application, API, or any JavaScript project, ArtyText provides a collection of powerful, well-tested functions for handling text operations.

## Key Features

### 🔐 Password Generation
Generate secure, customizable passwords with strength checking and memorable password creation.

### 🔗 Slug Generation
Create URL-friendly slugs with various options for web applications and content management systems.

### 🎲 Random Generation
Generate random numbers, strings, colors, UUIDs, and more for testing, development, and production use.

### 📝 Case Conversion
Convert text between various case formats (camelCase, kebab-case, snake_case, etc.) with preservation options.

### ✂️ Text Manipulation
Powerful utilities for truncating, reversing, counting, and manipulating text data.

### 🎨 Text Formatting
Format common patterns like phone numbers, credit cards, currency, and other structured data.

## Why Choose ArtyText?

### Zero Dependencies
ArtyText is built with zero external dependencies, making it lightweight and reducing bundle size.

### TypeScript Support
Full TypeScript support with comprehensive type definitions for better development experience.

### Well Tested
Comprehensive test coverage ensures reliability and correctness across all functions.

### Performance Optimized
Carefully optimized functions for high performance in both Node.js and browser environments.

### Modern API
Clean, intuitive API design that follows modern JavaScript/TypeScript conventions.

## Use Cases

### Web Applications
- Generate secure passwords for user registration
- Create SEO-friendly URLs from titles
- Format user input data
- Generate random IDs and tokens

### Content Management Systems
- Create slugs for blog posts and pages
- Format content for display
- Generate unique identifiers

### API Development
- Validate and format input data
- Generate secure tokens
- Create consistent response formats

### Testing and Development
- Generate test data
- Create mock content
- Format sample data

## Quick Examples

```javascript
import artytext from 'artytext';

// Password generation
const password = artytext.generatePassword({
  length: 16,
  includeSymbols: true
});

// Slug creation
const slug = artytext.generateSlug('My Amazing Blog Post!');

// Case conversion
const camelCase = artytext.toCamelCase('user first name');

// Text formatting
const phone = artytext.format('1234567890', { type: 'phone' });

// Random generation
const color = artytext.randomColor();
const uuid = artytext.randomUUID();
```

## Getting Started

Ready to start using ArtyText? Check out the [Installation Guide](./installation) to get set up, or dive into the [API Reference](../api/) to explore all available functions.

## Community and Support

- **GitHub**: [Report issues and contribute](https://github.com/yourusername/artytext)
- **NPM**: [Install and rate the package](https://www.npmjs.com/package/artytext)
- **Documentation**: [Comprehensive guides and examples](../api/)

## License

ArtyText is released under the MIT License, making it free for both personal and commercial use.
