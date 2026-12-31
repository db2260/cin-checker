import { lookupCompanyByCIN, OGD_RESOURCE_ID } from '../src/registry.js';

const sampleCIN = process.env.OGD_TEST_CIN || 'L17110MH1973PLC019786';
if (!process.env.OGD_API_KEY) {
  console.error('Missing OGD_API_KEY. Set it in this PowerShell session, then run npm run check:ogd.');
  process.exitCode = 2;
} else {
  console.log(`Checking data.gov.in resource ${OGD_RESOURCE_ID}`);
  console.log(`Test CIN: ${sampleCIN}`);
  const result = await lookupCompanyByCIN(sampleCIN);
  console.log(JSON.stringify(result, null, 2));
  if (result.status === 'AUTH_FAILED' || result.status === 'UNAVAILABLE' || result.status === 'SCHEMA_MISMATCH') {
    process.exitCode = 1;
  }
}
