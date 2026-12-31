/** Classify obvious CIN/LLPIN candidates without silently repairing user input. */
export function classifyIdentifier(value) {
  const normalized = String(value ?? '').trim().toUpperCase();
  if (!normalized) return { status: 'UNKNOWN', entityType: null, normalized, reason: 'Input is empty.' };

  // Preserve malformed CIN candidates for detailed structural errors.
  if (/^[LU]/.test(normalized)) {
    return { status: 'CLASSIFIED', entityType: 'CIN', normalized, reason: 'CIN prefix candidate; structural validation follows.' };
  }

  // Route likely LLPIN entries, including malformed punctuation or internal spaces,
  // to LLPIN validation so the user receives a precise format error.
  if (/^[A-Z]{3}(?:[-\s\W]|\d)/.test(normalized) || normalized.includes('-')) {
    return { status: 'CLASSIFIED', entityType: 'LLPIN', normalized, reason: 'LLPIN candidate; structural validation follows.' };
  }

  return { status: 'UNKNOWN', entityType: null, normalized, reason: 'Could not confidently identify this as a CIN or LLPIN.' };
}
