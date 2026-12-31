/**
 * Server-side adapter for the MCA RoC-wise Company Master Data OGD resource.
 *
 * Verified resource UUID: 4dbe5667-7b6b-41d7-82af-211562424d9a
 * Endpoint: https://api.data.gov.in/resource/{resource-id}
 * Exact lookup parameter: filters[CIN]
 * API key: data.gov.in key, kept server-side in OGD_API_KEY.
 *
 * The OGD catalogue now shows an update date of 13 October 2026. However,
 * the resource page's own note still says the source data is up to 3 November
 * 2023. Surface both the catalogue/API metadata and the stated coverage note;
 * never infer record freshness from a catalogue timestamp alone.
 */
export const OGD_RESOURCE_ID = '4dbe5667-7b6b-41d7-82af-211562424d9a';
// Backward-compatible alias for callers/tests from the earlier skeleton.
export const OGD_RESOURCE_ID_CANDIDATE = OGD_RESOURCE_ID;
export const OGD_BASE_URL = 'https://api.data.gov.in/resource';
export const OGD_CATALOG_UPDATED_AT = '2026-10-13';
export const OGD_COVERAGE_NOTE = 'The official OGD resource page still states that the source data is up to 3 November 2023. The catalogue shows an update date of 13 October 2026, but that timestamp does not by itself establish newer record coverage. The API updated_date is also surfaced separately.';
export const OGD_FIELDS = Object.freeze([
  'CIN', 'CompanyName', 'CompanyROCcode', 'CompanyCategory',
  'CompanySubCategory', 'CompanyClass', 'AuthorizedCapital',
  'PaidupCapital', 'CompanyRegistrationdate_date',
  'Registered_Office_Address', 'Listingstatus', 'CompanyStatus',
  'CompanyStateCode', 'nic_code', 'CompanyIndustrialClassification'
]);

const SOURCE = 'OGD_MCA_COMPANY_MASTER_DATA';

function result(status, message, extra = {}) {
  return { status, source: SOURCE, record: null, message, ...extra };
}

function getField(record, name) {
  if (Object.hasOwn(record, name)) return record[name] ?? null;
  const key = Object.keys(record).find((candidate) => candidate.toLowerCase() === name.toLowerCase());
  return key ? record[key] ?? null : null;
}

function normalizeRecord(record) {
  return {
    cin: getField(record, 'CIN'),
    name: getField(record, 'CompanyName'),
    status: getField(record, 'CompanyStatus'),
    companyClass: getField(record, 'CompanyClass'),
    category: getField(record, 'CompanyCategory'),
    subCategory: getField(record, 'CompanySubCategory'),
    roc: getField(record, 'CompanyROCcode'),
    state: getField(record, 'CompanyStateCode'),
    registrationDate: getField(record, 'CompanyRegistrationdate_date'),
    registeredOfficeAddress: getField(record, 'Registered_Office_Address'),
    listingStatus: getField(record, 'Listingstatus'),
    industrialClassification: getField(record, 'CompanyIndustrialClassification'),
    nicCode: getField(record, 'nic_code'),
    authorizedCapital: getField(record, 'AuthorizedCapital'),
    paidUpCapital: getField(record, 'PaidupCapital')
  };
}

/** Exact CIN lookup. fetchImpl is injectable for deterministic tests. */
export async function lookupCompanyByCIN(cin, options = {}) {
  const normalizedCIN = String(cin ?? '').trim().toUpperCase();
  const apiKey = options.apiKey ?? process.env.OGD_API_KEY;
  if (!apiKey) {
    return result('NOT_CONFIGURED', 'Set OGD_API_KEY on the server. Create a free API key in your data.gov.in account; it is never sent to the browser.');
  }

  const resourceId = options.resourceId ?? OGD_RESOURCE_ID;
  const fetchImpl = options.fetchImpl ?? fetch;
  const url = new URL(`${OGD_BASE_URL}/${encodeURIComponent(resourceId)}`);
  url.searchParams.set('api-key', apiKey);
  url.searchParams.set('format', 'json');
  url.searchParams.set('limit', '2');
  url.searchParams.set('offset', '0');
  url.searchParams.set('filters[CIN]', normalizedCIN);

  try {
    const response = await fetchImpl(url, {
      headers: { Accept: 'application/json' },
      signal: options.signal ?? AbortSignal.timeout(12000)
    });

    if (!response.ok) {
      const status = response.status === 401 || response.status === 403 ? 'AUTH_FAILED' : 'UNAVAILABLE';
      const message = status === 'AUTH_FAILED'
        ? 'OGD rejected the API key or access to this resource. Check OGD_API_KEY and the key permissions.'
        : `OGD returned HTTP ${response.status}. Try again later.`;
      return result(status, message, { httpStatus: response.status });
    }

    let payload;
    try {
      payload = await response.json();
    } catch {
      return result('UNAVAILABLE', 'OGD returned a response that was not valid JSON.');
    }

    if (payload?.status && String(payload.status).toLowerCase() !== 'ok') {
      return result('UNAVAILABLE', `OGD API reported status: ${String(payload.status)}.`);
    }
    if (!Array.isArray(payload?.records)) {
      return result('SCHEMA_MISMATCH', 'OGD response did not contain the expected records array. Check the resource response schema.');
    }

    const exact = payload.records.find((item) =>
      String(getField(item, 'CIN') ?? '').trim().toUpperCase() === normalizedCIN
    );
    const metadata = {
      datasetUpdatedAt: payload.updated_date ?? payload.updatedDate ?? null,
      catalogueUpdatedAt: OGD_CATALOG_UPDATED_AT,
      coverageNote: OGD_COVERAGE_NOTE
    };

    if (!exact) {
      return result('NOT_FOUND_IN_SNAPSHOT', 'No exact match was found in the OGD snapshot. This does not prove the identifier is invalid or unregistered.', metadata);
    }

    return {
      status: 'MATCH_IN_SNAPSHOT',
      source: SOURCE,
      record: normalizeRecord(exact),
      ...metadata,
      message: 'An exact match was found in the OGD snapshot. This is not a real-time MCA status check.'
    };
  } catch (error) {
    const timedOut = error?.name === 'TimeoutError' || error?.name === 'AbortError';
    return result('UNAVAILABLE', timedOut ? 'OGD request timed out.' : 'OGD network request failed. Check server internet access and try again.');
  }
}

/**
 * Attempt an exact LLPIN lookup against the same public OGD resource.
 * The resource is documented as Company Master Data, so this is a best-effort
 * probe: only an exact returned identifier is accepted. If no LLP row is
 * returned, fall back to the official MCA interactive portal. Never infer
 * LLP details from the LLPIN characters themselves.
 */
export const MCA_LLP_MASTER_DATA_URL = 'https://mcacdm.nic.in/company-master-details';

function normalizeLLPRecord(record) {
  const address = getField(record, 'Registered_Office_Address')
    ?? getField(record, 'RegisteredOfficeAddress')
    ?? getField(record, 'LLPRegisteredOfficeAddress');
  const explicitState = getField(record, 'CompanyStateCode')
    ?? getField(record, 'State')
    ?? getField(record, 'LLPState');
  let state = explicitState;
  if (!state && typeof address === 'string') {
    const parts = address.split(',').map((part) => part.trim()).filter(Boolean);
    // MCA address strings commonly include the state as a comma-separated part.
    state = parts.find((part) => /^(Andhra Pradesh|Arunachal Pradesh|Assam|Bihar|Chhattisgarh|Goa|Gujarat|Haryana|Himachal Pradesh|Jharkhand|Karnataka|Kerala|Madhya Pradesh|Maharashtra|Manipur|Meghalaya|Mizoram|Nagaland|Odisha|Punjab|Rajasthan|Sikkim|Tamil Nadu|Telangana|Tripura|Uttar Pradesh|Uttarakhand|West Bengal|Delhi|Jammu and Kashmir|Ladakh|Puducherry|Chandigarh|Andaman and Nicobar Islands|Dadra and Nagar Haveli and Daman and Diu|Lakshadweep)$/i.test(part)) ?? null;
  }
  return {
    llpin: getField(record, 'LLPIN') ?? getField(record, 'CIN'),
    name: getField(record, 'LLPName') ?? getField(record, 'CompanyName') ?? getField(record, 'Name'),
    status: getField(record, 'LLPStatus') ?? getField(record, 'CompanyStatus') ?? getField(record, 'Status'),
    state,
    incorporationDate: getField(record, 'DateOfIncorporation')
      ?? getField(record, 'LLPRegistrationDate')
      ?? getField(record, 'CompanyRegistrationdate_date')
      ?? getField(record, 'RegistrationDate'),
    registeredOfficeAddress: address
  };
}

function manualLLPFallback(normalizedLLPIN, status, message, extra = {}) {
  return {
    status,
    source: 'OGD_MCA_COMPANY_MASTER_DATA',
    record: null,
    verificationUrl: MCA_LLP_MASTER_DATA_URL,
    verificationLabel: 'Open MCA LLP Master Data',
    verificationInstructions: `Automatic OGD lookup did not return an exact LLP record for ${normalizedLLPIN}. Open the MCA CDM portal, use LLP Master Data, enter this LLPIN, complete the CAPTCHA if prompted, and compare the official result.`,
    message,
    ...extra
  };
}

export async function lookupLLPByLLPIN(llpin, options = {}) {
  const normalizedLLPIN = String(llpin ?? '').trim().toUpperCase();
  const apiKey = options.apiKey ?? process.env.OGD_API_KEY;
  if (!apiKey) {
    return manualLLPFallback(normalizedLLPIN, 'NOT_CONFIGURED',
      'OGD API key is not configured. Automatic lookup was not attempted. Use the official MCA portal to verify this LLPIN.');
  }

  const resourceId = options.resourceId ?? OGD_RESOURCE_ID;
  const fetchImpl = options.fetchImpl ?? fetch;
  const url = new URL(`${OGD_BASE_URL}/${encodeURIComponent(resourceId)}`);
  url.searchParams.set('api-key', apiKey);
  url.searchParams.set('format', 'json');
  url.searchParams.set('limit', '5');
  url.searchParams.set('offset', '0');
  url.searchParams.set('filters[CIN]', normalizedLLPIN);

  try {
    const response = await fetchImpl(url, {
      headers: { Accept: 'application/json' },
      signal: options.signal ?? AbortSignal.timeout(12000)
    });
    if (!response.ok) {
      const status = response.status === 401 || response.status === 403 ? 'AUTH_FAILED' : 'UNAVAILABLE';
      return manualLLPFallback(normalizedLLPIN, status,
        status === 'AUTH_FAILED'
          ? 'OGD rejected the API key or resource access. Automatic LLP lookup could not be completed.'
          : `OGD returned HTTP ${response.status}. Automatic LLP lookup could not be completed.`,
        { httpStatus: response.status });
    }

    let payload;
    try { payload = await response.json(); }
    catch { return manualLLPFallback(normalizedLLPIN, 'UNAVAILABLE', 'OGD returned invalid JSON; use the official MCA portal to verify this LLPIN.'); }

    if (!Array.isArray(payload?.records)) {
      return manualLLPFallback(normalizedLLPIN, 'SCHEMA_MISMATCH',
        'OGD response did not contain the expected records array. The LLP record could not be checked automatically.');
    }

    const exact = payload.records.find((item) => {
      const returnedId = getField(item, 'LLPIN') ?? getField(item, 'CIN');
      return String(returnedId ?? '').trim().toUpperCase() === normalizedLLPIN;
    });
    const metadata = {
      datasetUpdatedAt: payload.updated_date ?? payload.updatedDate ?? null,
      catalogueUpdatedAt: OGD_CATALOG_UPDATED_AT,
      coverageNote: OGD_COVERAGE_NOTE
    };
    if (!exact) {
      return manualLLPFallback(normalizedLLPIN, 'NOT_FOUND_IN_OGD',
        'No exact LLPIN match was returned by the OGD resource. This does not mean the LLP is invalid or unregistered; verify it through the official MCA portal.', metadata);
    }

    const record = normalizeLLPRecord(exact);
    return {
      status: 'MATCH_IN_OGD',
      source: SOURCE,
      record,
      ...metadata,
      message: 'An exact identifier match was returned by OGD. Check which fields were supplied; this is not a real-time MCA status check.'
    };
  } catch (error) {
    const timedOut = error?.name === 'TimeoutError' || error?.name === 'AbortError';
    return manualLLPFallback(normalizedLLPIN, 'UNAVAILABLE',
      timedOut ? 'OGD LLP lookup timed out. Use the official MCA portal to verify this LLPIN.'
        : 'OGD LLP lookup could not reach the API. Check server internet access and use the official MCA portal if needed.');
  }
}
