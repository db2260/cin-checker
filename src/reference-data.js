/**
 * Reference data is deliberately conservative.
 *
 * CIN layout is corroborated by the Government of India MOSPI ASI manual and
 * MCA corporate-data metadata. The company-type codes below are the codes
 * explicitly listed in the MOSPI manual; other three-letter codes remain
 * structurally acceptable but are decoded as unknown rather than rejected.
 *
 * State labels are a convenience mapping for commonly used CIN state/UT
 * abbreviations. Unknown or historical variants produce a warning, not a
 * hard validation failure. NIC-2004 code descriptions are not bundled: the
 * five-digit field is checked for shape only until an authoritative complete
 * code table is imported.
 */
export const STATE_CODES = Object.freeze({
  DL: 'Delhi',
  HR: 'Haryana',
  KA: 'Karnataka',
  MH: 'Maharashtra'
});

// All codes explicitly enumerated in the Government of India MOSPI manual.
export const COMPANY_TYPE_CODES = Object.freeze({
  GOI: 'Union Government company',
  SGC: 'State Government company',
  PLC: 'Public limited Indian non-government company',
  PTC: 'Private limited Indian non-government company',
  FLC: 'Public limited foreign company incorporated in India',
  FTC: 'Private limited foreign company incorporated in India',
  ULL: 'Unlimited liabilities public',
  ULT: 'Unlimited liabilities private',
  GAP: 'Guarantee and association public',
  GAT: 'Guarantee and association private',
  NPL: 'Section 25 company'
});

// Full NIC-2004 numeric code table not confirmed/packaged; do not guess labels.
export const NIC_CODES = Object.freeze({});

export const REFERENCE_DATA_STATUS = Object.freeze({
  status: 'PARTIAL',
  stateCodes: 'Only codes directly illustrated in official reference examples are labelled; unlisted codes warn rather than fail.',
  companyTypeCodes: 'All eleven codes explicitly listed by MOSPI are named.',
  nicCodes: 'No descriptions loaded; five-digit numeric structure is checked only.'
});
