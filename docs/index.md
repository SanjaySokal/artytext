---
layout: home
hero:
  name: ArtyText
  text: Text Utilities Made Simple
  tagline: A comprehensive utility library for text manipulation, slug generation, password generation, case conversion, and more.
  actions:
    - theme: brand
      text: Get Started
      link: /guide/
    - theme: alt
      text: View on GitHub
      link: https://github.com/SanjaySokal/artytext
    - theme: alt
      text: View on NPM
      link: https://www.npmjs.com/package/artytext

features:
  - icon: 🔐
    title: Password Generation
    details: Generate secure passwords with customizable options, strength checking, and memorable password creation.
  - icon: 🔗
    title: Slug Generation
    details: Create URL-friendly slugs with various options, unique slugs with timestamps, and random suffixes.
  - icon: 🎲
    title: Random Generation
    details: Generate random numbers, strings, colors, UUIDs, and more with flexible options.
  - icon: 📝
    title: Case Conversion
    details: Convert text between various case formats including camelCase, kebab-case, snake_case, and more.
  - icon: ✂️
    title: Text Manipulation
    details: Truncate, reverse, count, format, and manipulate text with powerful utilities.
  - icon: 🎨
    title: Text Formatting
    details: Format phone numbers, credit cards, currency, and other common text patterns.

---

## Quick Start

```bash
npm install artytext
```

```javascript
import artytext from 'artytext';

// Generate a secure password
const password = artytext.generatePassword({
  length: 16,
  includeSymbols: true
});

// Create a slug
const slug = artytext.generateSlug('Hello World!');

// Convert case
const camelCase = artytext.toCamelCase('hello world');
```

## Why ArtyText?

- **🔄 TypeScript & JavaScript Support**: Works seamlessly with both TypeScript and JavaScript
- **📦 Zero Dependencies**: Lightweight with no external dependencies
- **🎯 Focused API**: Clean, intuitive API design
- **⚡ High Performance**: Optimized for speed and efficiency
- **🛡️ Well Tested**: Comprehensive test coverage
- **📚 Great Documentation**: Detailed guides and examples

## Features Overview

### Password Generation
Generate secure passwords with customizable character sets, length, and strength checking.

### Slug Generation
Create URL-friendly slugs with various separators, case options, and unique variants.

### Random Generation
Generate random numbers, strings, colors, UUIDs, and more for your applications.

### Case Conversion
Convert text between various case formats with preservation options.

### Text Manipulation
Powerful utilities for truncating, reversing, counting, and formatting text.

### Text Formatting
Format common patterns like phone numbers, credit cards, and currency.

## Get Started

Choose your preferred framework and start building:

<VPButton href="/guide/" theme="brand" text="Get Started" />
<VPButton href="/api/" theme="alt" text="API Reference" />
<VPButton href="/examples/" theme="alt" text="Examples" />
