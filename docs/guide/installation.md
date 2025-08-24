# Installation

## Prerequisites

ArtyText requires **Node.js 14.0.0** or higher.

## Package Managers

### npm

```bash
npm install artytext
```

### yarn

```bash
yarn add artytext
```

### pnpm

```bash
pnpm add artytext
```

## Import Methods

### ES Modules (Recommended)

```javascript
// Default import
import artytext from 'artytext';

// Named imports
import { generatePassword, generateSlug, toCamelCase } from 'artytext';
```

### CommonJS

```javascript
// Default import
const artytext = require('artytext');

// Destructuring
const { generatePassword, generateSlug, toCamelCase } = require('artytext');
```

### TypeScript

```typescript
import artytext, { PasswordOptions, SlugOptions } from 'artytext';

const passwordOptions: PasswordOptions = {
  length: 16,
  includeSymbols: true
};

const password = artytext.generatePassword(passwordOptions);
```

## Browser Usage

### CDN (ES Modules)

```html
<script type="module">
  import artytext from 'https://unpkg.com/artytext@latest/dist/index.esm.js';
  
  const password = artytext.generatePassword();
  console.log(password);
</script>
```

### CDN (UMD)

```html
<script src="https://unpkg.com/artytext@latest/dist/index.umd.js"></script>
<script>
  const password = artytext.generatePassword();
  console.log(password);
</script>
```

## Development Setup

If you want to contribute to ArtyText or run it locally:

```bash
# Clone the repository
git clone https://github.com/yourusername/artytext.git
cd artytext

# Install dependencies
npm install

# Build the project
npm run build

# Run tests
npm test

# Start development mode
npm run dev
```

## TypeScript Configuration

If you're using TypeScript, make sure your `tsconfig.json` includes:

```json
{
  "compilerOptions": {
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true
  }
}
```

## Bundle Size

ArtyText is designed to be lightweight:

- **Minified**: ~15KB
- **Gzipped**: ~5KB
- **Zero Dependencies**: No external dependencies

## Next Steps

Now that you have ArtyText installed, check out:

- [Getting Started](./getting-started) - Learn the basics
- [API Reference](../api/) - Explore all available functions
- [Examples](../examples/) - See practical usage examples
