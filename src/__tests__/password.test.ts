import {
  generatePassword,
  generateMemorablePassword,
  checkPasswordStrength,
} from '../utils/password';

describe('Password Utilities', () => {
  describe('generatePassword', () => {
    it('should generate a password with default options', () => {
      const password = generatePassword();
      expect(password).toHaveLength(12);
      expect(password).toMatch(/[A-Z]/);
      expect(password).toMatch(/[a-z]/);
      expect(password).toMatch(/[0-9]/);
    });

    it('should generate a password with custom length', () => {
      const password = generatePassword({ length: 20 });
      expect(password).toHaveLength(20);
    });

    it('should generate a password with symbols', () => {
      const password = generatePassword({ includeSymbols: true });
      expect(password).toMatch(/[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/);
    });

    it('should exclude similar characters when specified', () => {
      const password = generatePassword({ excludeSimilar: true });
      expect(password).not.toMatch(/[il1Lo0O]/);
    });

    it('should exclude ambiguous characters when specified', () => {
      const password = generatePassword({ excludeAmbiguous: true });
      expect(password).not.toMatch(/[{}[\]()/\\'"`~,;:.<>]/);
    });

    it('should throw error when no character set is available', () => {
      expect(() => {
        generatePassword({
          includeUppercase: false,
          includeLowercase: false,
          includeNumbers: false,
          includeSymbols: false,
        });
      }).toThrow('No character set available with the given options');
    });
  });

  describe('generateMemorablePassword', () => {
    it('should generate a memorable password with default options', () => {
      const password = generateMemorablePassword();
      expect(password).toMatch(/^[a-z]+-[a-z]+-[a-z]+-[a-z]+\d+$/);
    });

    it('should generate a memorable password with custom word count', () => {
      const password = generateMemorablePassword(3);
      expect(password).toMatch(/^[a-z]+-[a-z]+-[a-z]+\d+$/);
    });

    it('should generate a memorable password with custom separator', () => {
      const password = generateMemorablePassword(4, '_');
      expect(password).toMatch(/^[a-z]+_[a-z]+_[a-z]+_[a-z]+\d+$/);
    });

    it('should generate a memorable password without numbers', () => {
      const password = generateMemorablePassword(4, '-', false);
      expect(password).toMatch(/^[a-z]+-[a-z]+-[a-z]+-[a-z]+$/);
    });
  });

  describe('checkPasswordStrength', () => {
    it('should return weak strength for short password', () => {
      const result = checkPasswordStrength('abc');
      expect(result.strength).toBe('weak');
      expect(result.score).toBeLessThan(30);
    });

    it('should return strong strength for complex password', () => {
      const result = checkPasswordStrength('MySecurePassword123!');
      expect(result.strength).toBe('good');
      expect(result.score).toBeGreaterThan(50);
    });

    it('should detect missing character types', () => {
      const result = checkPasswordStrength('onlylowercase');
      expect(result.feedback).toContain('Include uppercase letters');
      expect(result.feedback).toContain('Include numbers');
    });

    it('should detect repeated characters', () => {
      const result = checkPasswordStrength('aaaabbbbcccc');
      expect(result.feedback).toContain('Avoid repeated characters');
    });

    it('should detect common patterns', () => {
      const result = checkPasswordStrength('password123');
      expect(result.feedback).toContain('Avoid common patterns');
    });
  });
});
