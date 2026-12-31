import { classifyIdentifier } from './classifier.js';
import { validateCIN } from './cin.js';
import { validateLLPIN } from './llpin.js';

/** Process each nonblank input independently, preserving order and duplicate lines. */
export async function validateIdentifierBatch(rawIdentifiers, lookups = {}) {
  const results = [];
  const firstLineByKey = new Map();
  const registryByKey = new Map();

  for (let index = 0; index < rawIdentifiers.length; index += 1) {
    const rawValue = rawIdentifiers[index];
    const input = String(rawValue ?? '').trim();
    if (!input) continue;

    const classification = classifyIdentifier(input);
    let validation;
    let lookup;
    let key;

    if (classification.entityType === 'CIN') {
      validation = validateCIN(input);
      key = `CIN:${validation.normalized}`;
      lookup = lookups.company;
    } else if (classification.entityType === 'LLPIN') {
      validation = validateLLPIN(input);
      key = `LLPIN:${validation.normalized}`;
      lookup = lookups.llp;
    } else {
      validation = {
        status: 'UNRECOGNIZED', isValid: false,
        errors: [{ code: 'UNKNOWN_IDENTIFIER', message: 'Could not identify this as a CIN or LLPIN. Check its characters, punctuation and internal spaces.' }],
        warnings: []
      };
      key = `UNKNOWN:${input.toUpperCase()}`;
    }

    let registry;
    if (!validation.isValid) {
      registry = { status: 'SKIPPED', source: null, record: null, message: 'Registry lookup skipped because the identifier format is invalid.' };
    } else if (registryByKey.has(key)) {
      registry = await registryByKey.get(key);
    } else {
      const pending = Promise.resolve().then(() => lookup(validation.normalized));
      registryByKey.set(key, pending);
      registry = await pending;
    }

    const result = {
      input,
      lineNumber: index + 1,
      classification,
      validation,
      registry
    };
    if (firstLineByKey.has(key)) result.duplicateOfLine = firstLineByKey.get(key);
    else firstLineByKey.set(key, index + 1);
    results.push(result);
  }
  return results;
}
