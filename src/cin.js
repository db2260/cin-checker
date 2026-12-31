import { COMPANY_TYPE_CODES, STATE_CODES } from './reference-data.js';

const CIN_PATTERN = /^([LU])(\d{5})([A-Z]{2})(\d{4})([A-Z]{3})(\d{6})$/;

function normalize(value) {
  return String(value ?? '').trim().toUpperCase();
}

/** Validate the 21-character CIN structure; this does not prove MCA registration. */
export function validateCIN(value, referenceData = {}) {
  const cin = normalize(value);
  const errors = [];
  const warnings = [];

  if (!cin) {
    errors.push({ code: 'REQUIRED', message: 'Enter a CIN.' });
    return { identifierType: 'CIN', normalized: cin, isValid: false, status: 'INVALID', errors, warnings };
  }

  if (cin.length !== 21) {
    errors.push({ code: 'CIN_LENGTH', message: `A CIN must contain 21 characters; received ${cin.length}.` });
  }

  const match = CIN_PATTERN.exec(cin);
  if (!match) {
    errors.push({
      code: 'CIN_STRUCTURE',
      message: 'Expected: L/U + 5 digits + 2-letter state code + 4-digit year + 3-letter company-type code + 6 digits.'
    });
  }

  if (match) {
    const [, listingStatus, nicCode, stateCode, incorporationYear, companyTypeCode, registrationNumber] = match;
    const states = referenceData.STATE_CODES || STATE_CODES;
    const companyTypes = referenceData.COMPANY_TYPE_CODES || COMPANY_TYPE_CODES;

    if (!Object.hasOwn(states, stateCode)) {
      warnings.push({ code: 'UNKNOWN_STATE_CODE', message: `State code ${stateCode} is not in the bundled reference mapping; it may be historical or require review.` });
    }
    if (!Object.hasOwn(companyTypes, companyTypeCode)) {
      warnings.push({ code: 'UNKNOWN_COMPANY_TYPE', message: `Company-type code ${companyTypeCode} has a valid three-letter shape but no verified description in the bundled mapping.` });
    }

    return {
      identifierType: 'CIN',
      normalized: cin,
      isValid: errors.length === 0,
      status: errors.length === 0 ? 'STRUCTURALLY_VALID' : 'INVALID',
      errors,
      warnings,
      components: {
        listingStatus,
        listingStatusLabel: listingStatus === 'L' ? 'Listed' : 'Unlisted',
        nicCode,
        stateCode,
        state: states[stateCode] || null,
        incorporationYear,
        companyTypeCode,
        companyType: companyTypes[companyTypeCode] || null,
        registrationNumber
      }
    };
  }

  return { identifierType: 'CIN', normalized: cin, isValid: false, status: 'INVALID', errors, warnings };
}

/** Return decoded components only for a structurally valid CIN. */
export function decodeCIN(value, referenceData = {}) {
  const result = validateCIN(value, referenceData);
  if (!result.isValid) {
    return { status: 'INVALID', components: null, errors: result.errors, warnings: result.warnings };
  }
  return { status: 'DECODED', components: result.components, warnings: result.warnings };
}
