/**
 * LLPIN format illustrated in the Government of India's National Single
 * Window System Common Registration Form guide: three letters, hyphen,
 * four digits (example AAB-4321). The format carries no decoded state/year.
 * Structural validity is not proof that MCA has allotted the identifier.
 */
const LLPIN_PATTERN = /^[A-Z]{3}-\d{4}$/;

export function validateLLPIN(value) {
  const normalized = String(value ?? '').trim().toUpperCase();
  const errors = [];

  if (!normalized) {
    errors.push({ code: 'REQUIRED', message: 'Enter an LLPIN.' });
  } else if (!LLPIN_PATTERN.test(normalized)) {
    errors.push({ code: 'LLPIN_STRUCTURE', message: 'Expected LLPIN format: three letters, a hyphen, and four digits (for example, AAB-4321).' });
  }

  return {
    identifierType: 'LLPIN',
    normalized,
    isValid: errors.length === 0,
    status: errors.length === 0 ? 'STRUCTURALLY_VALID' : 'INVALID',
    errors,
    warnings: []
  };
}
