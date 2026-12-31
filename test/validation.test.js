import test from 'node:test';
import assert from 'node:assert/strict';
import { validateCIN, decodeCIN } from '../src/cin.js';
import { validateLLPIN } from '../src/llpin.js';
import { classifyIdentifier } from '../src/classifier.js';
import { lookupCompanyByCIN, lookupLLPByLLPIN, OGD_RESOURCE_ID, OGD_RESOURCE_ID_CANDIDATE, OGD_CATALOG_UPDATED_AT, OGD_COVERAGE_NOTE, MCA_LLP_MASTER_DATA_URL } from '../src/registry.js';

test('valid CIN structure is decoded into the six documented components', () => {
  const result = validateCIN('L27100MH1907PLC000260');
  assert.equal(result.isValid, true);
  assert.deepEqual(result.components, {
    listingStatus: 'L', listingStatusLabel: 'Listed', nicCode: '27100',
    stateCode: 'MH', state: 'Maharashtra', incorporationYear: '1907',
    companyTypeCode: 'PLC', companyType: 'Public limited Indian non-government company',
    registrationNumber: '000260'
  });
});

test('CIN case and surrounding whitespace are normalized', () => {
  assert.equal(validateCIN(' l27100mh1907plc000260 ').isValid, true);
});

test('unknown but correctly shaped company type warns instead of rejecting', () => {
  const result = validateCIN('U74999TN2014OPC098340');
  assert.equal(result.isValid, true);
  assert.ok(result.warnings.some((warning) => warning.code === 'UNKNOWN_COMPANY_TYPE'));
});

test('malformed CIN is rejected with useful errors', () => {
  const result = validateCIN('L27100MH1907PLC123');
  assert.equal(result.isValid, false);
  assert.ok(result.errors.length > 0);
});

test('decodeCIN refuses to decode invalid input', () => {
  assert.equal(decodeCIN('not-a-cin').status, 'INVALID');
});

test('LLPIN follows the three-letters hyphen four-digits format', () => {
  assert.equal(validateLLPIN('AAB-4321').isValid, true);
  assert.equal(validateLLPIN(' aab-4321 ').normalized, 'AAB-4321');
  assert.equal(validateLLPIN('AAB4321').isValid, false);
});

test('classifier separates CIN, LLPIN and unknown inputs', () => {
  assert.equal(classifyIdentifier('L27100MH1907PLC000260').entityType, 'CIN');
  assert.equal(classifyIdentifier('AAB-4321').entityType, 'LLPIN');
  assert.equal(classifyIdentifier('hello').status, 'UNKNOWN');
});

test('registry has a fixed resource UUID and reports missing API key', async () => {
  const noKey = await lookupCompanyByCIN('L27100MH1907PLC000260', { apiKey: '' });
  assert.equal(noKey.status, 'NOT_CONFIGURED');
  assert.equal(OGD_RESOURCE_ID, OGD_RESOURCE_ID_CANDIDATE);
});

test('registry exact-match normalizes the OGD record', async () => {
  let requestedUrl;
  const result = await lookupCompanyByCIN('L27100MH1907PLC000260', {
    apiKey: 'test-key',
    resourceId: OGD_RESOURCE_ID_CANDIDATE,
    fetchImpl: async (url) => {
      requestedUrl = new URL(url);
      return new Response(JSON.stringify({
        updated_date: '2026-07-22',
        records: [{ CIN: 'L27100MH1907PLC000260', CompanyName: 'TATA STEEL LIMITED', CompanyStatus: 'Active', CompanyClass: 'Public' }]
      }), { status: 200, headers: { 'content-type': 'application/json' } });
    }
  });
  assert.equal(requestedUrl.searchParams.get('filters[CIN]'), 'L27100MH1907PLC000260');
  assert.equal(result.status, 'MATCH_IN_SNAPSHOT');
  assert.equal(result.record.name, 'TATA STEEL LIMITED');
  assert.equal(result.datasetUpdatedAt, '2026-07-22');
  assert.equal(result.catalogueUpdatedAt, '2026-10-13');
  assert.match(result.coverageNote, /3 November 2023/);
});

test('registry reports invalid credentials distinctly', async () => {
  const result = await lookupCompanyByCIN('L27100MH1907PLC000260', {
    apiKey: 'bad-key',
    fetchImpl: async () => new Response('Forbidden', { status: 403 })
  });
  assert.equal(result.status, 'AUTH_FAILED');
});

test('registry reports schema changes instead of treating them as no match', async () => {
  const result = await lookupCompanyByCIN('L27100MH1907PLC000260', {
    apiKey: 'test-key',
    fetchImpl: async () => new Response(JSON.stringify({ status: 'ok', records: null }), { status: 200 })
  });
  assert.equal(result.status, 'SCHEMA_MISMATCH');
});

test('LLPIN lookup attempts an exact OGD match and maps LLP registry fields', async () => {
  let requestedUrl;
  const result = await lookupLLPByLLPIN('aab-4321', {
    apiKey: 'test-key',
    fetchImpl: async (url) => {
      requestedUrl = new URL(url);
      return new Response(JSON.stringify({
        updated_date: '2026-12-31',
        records: [{
          CIN: 'AAB-4321', LLPName: 'EXAMPLE LLP', LLPStatus: 'Active',
          State: 'Tamil Nadu', DateOfIncorporation: '2018-04-12',
          RegisteredOfficeAddress: 'Chennai, Tamil Nadu, India'
        }]
      }), { status: 200, headers: { 'content-type': 'application/json' } });
    }
  });
  assert.equal(requestedUrl.searchParams.get('filters[CIN]'), 'AAB-4321');
  assert.equal(result.status, 'MATCH_IN_OGD');
  assert.equal(result.record.llpin, 'AAB-4321');
  assert.equal(result.record.name, 'EXAMPLE LLP');
  assert.equal(result.record.status, 'Active');
  assert.equal(result.record.state, 'Tamil Nadu');
  assert.equal(result.record.incorporationDate, '2018-04-12');
});

test('LLPIN lookup falls back to MCA when OGD has no exact record', async () => {
  const result = await lookupLLPByLLPIN('aab-4321', {
    apiKey: 'test-key',
    fetchImpl: async () => new Response(JSON.stringify({ records: [] }), { status: 200 })
  });
  assert.equal(result.status, 'NOT_FOUND_IN_OGD');
  assert.equal(result.verificationUrl, MCA_LLP_MASTER_DATA_URL);
  assert.match(result.verificationInstructions, /AAB-4321/);
  assert.match(result.message, /does not mean the LLP is invalid/);
});

test('LLPIN lookup reports missing API key and preserves MCA fallback', async () => {
  const result = await lookupLLPByLLPIN('aab-4321', { apiKey: '' });
  assert.equal(result.status, 'NOT_CONFIGURED');
  assert.equal(result.verificationUrl, MCA_LLP_MASTER_DATA_URL);
});

test('OGD freshness metadata separates catalogue date from stated record coverage', () => {
  assert.equal(OGD_CATALOG_UPDATED_AT, '2026-10-13');
  assert.match(OGD_COVERAGE_NOTE, /3 November 2023/);
  assert.match(OGD_COVERAGE_NOTE, /does not by itself establish newer record coverage/);
});

test('OGD resource UUID is pinned to the documented RoC-wise resource', () => {
  assert.equal(OGD_RESOURCE_ID, '4dbe5667-7b6b-41d7-82af-211562424d9a');
  assert.match(OGD_RESOURCE_ID, /^[0-9a-f-]{36}$/i);
});

import { validateIdentifierBatch } from '../src/batch.js';

test('batch skips blank lines while preserving original line numbers', async () => {
  const results = await validateIdentifierBatch(['  ', 'L27100MH1907PLC000260', '\t', 'AAB-4321'], {
    company: async () => ({ status: 'MATCH_IN_SNAPSHOT', record: null, message: 'matched' }),
    llp: async () => ({ status: 'NOT_FOUND_IN_OGD', record: null, message: 'not found' })
  });
  assert.equal(results.length, 2);
  assert.equal(results[0].lineNumber, 2);
  assert.equal(results[1].lineNumber, 4);
});

test('one malformed identifier does not stop valid entries in a mixed batch', async () => {
  let calls = 0;
  const results = await validateIdentifierBatch(['L27100MH1907PLC000260', 'ABC-12', 'AAB-4321'], {
    company: async () => { calls += 1; return { status: 'MATCH_IN_SNAPSHOT', record: null }; },
    llp: async () => { calls += 1; return { status: 'NOT_FOUND_IN_OGD', record: null }; }
  });
  assert.equal(results.length, 3);
  assert.equal(results[0].validation.isValid, true);
  assert.equal(results[1].validation.isValid, false);
  assert.match(results[1].validation.errors[0].message, /Expected LLPIN format/);
  assert.equal(results[2].validation.isValid, true);
  assert.equal(calls, 2);
});

test('duplicate entries remain visible but reuse one registry lookup', async () => {
  let calls = 0;
  const results = await validateIdentifierBatch([' aab-4321 ', 'AAB-4321'], {
    company: async () => ({}),
    llp: async () => { calls += 1; return { status: 'NOT_FOUND_IN_OGD', record: null }; }
  });
  assert.equal(results.length, 2);
  assert.equal(results[1].duplicateOfLine, 1);
  assert.equal(calls, 1);
});

test('unexpected punctuation and internal spaces are reported as LLPIN format errors', async () => {
  const results = await validateIdentifierBatch(['ABC@0440', 'ABC 0440'], {
    company: async () => ({}), llp: async () => ({})
  });
  assert.equal(results.every((item) => item.classification.entityType === 'LLPIN'), true);
  assert.equal(results.every((item) => item.validation.isValid === false), true);
  assert.equal(results.every((item) => item.validation.errors.length > 0), true);
});

test('all blank batch produces no result entries', async () => {
  const results = await validateIdentifierBatch(['', '   ', '\t'], { company: async () => ({}), llp: async () => ({}) });
  assert.deepEqual(results, []);
});
