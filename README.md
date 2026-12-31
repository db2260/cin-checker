# CIN & LLPIN Checker

A no-dependency Node.js application for structural CIN/LLPIN validation, CIN decoding, and an optional exact-match lookup against MCA Company Master Data published through India's OGD platform.

## Requirements and run

- Node.js 20 or newer
- No third-party npm packages

```powershell
npm start
```

Open <http://localhost:3000>. Stop the server with `Ctrl+C`.

For automatic restart while editing:

```powershell
npm run dev
```

Run the unit tests:

```powershell
npm test
```

## Current behavior

- CIN: checks the 21-character structure and decodes listing marker, five-digit NIC field, two-letter state code, four-digit incorporation year, three-letter company-type code, and six-digit ROC registration number.
- LLPIN: checks the Government of India NSWS guide's illustrated format of three letters, a hyphen, and four digits (e.g. `AAB-4321`). No state/year/type is decoded from an LLPIN.
- Classifier: routes obvious CIN and LLPIN candidates to the correct validator; ambiguous values are reported as unrecognized.
- Company registry: optional exact CIN lookup against OGD Company Master Data. It is an OGD snapshot, not a live MCA query.
- LLP registry: for each structurally valid LLPIN, the backend now attempts an exact lookup through the configured OGD resource using `filters[CIN]`. It accepts only a returned record whose identifier exactly matches the LLPIN, maps available LLP name/status/state/incorporation-date fields, and otherwise falls back to the official MCA CDM interactive LLP Master Data portal. The OGD resource is documented as Company Master Data, so support for LLP records is experimental until a real LLPIN is confirmed in a live response.
- Identifiers are processed in memory only; this application does not persist submitted values.

## Configure OGD

Only the API key is configurable. The RoC-wise resource UUID is now pinned in `src/registry.js`; the user no longer needs to discover or supply it. Never put the key in browser JavaScript or commit it to source control.

PowerShell (current terminal only):

```powershell
$env:OGD_API_KEY = "YOUR_DATA_GOV_IN_API_KEY"
npm run check:ogd
npm start
```

The adapter is configured to use the RoC-wise Company Master Data resource UUID `4dbe5667-7b6b-41d7-82af-211562424d9a`. The UUID, endpoint shape, exact `filters[CIN]` parameter, and sample response field names are corroborated by an integration reference for this specific MCA dataset. The official OGD catalog confirms the RoC-wise resource and its dataset fields, although its rendered resource page does not expose the UUID in the page text. The old catalogue/API-details identifier `ec58dab7-d891-4abb-936e-d5d274a6ce9b` is not used.

The adapter calls:

`GET https://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82af-211562424d9a?api-key=...&format=json&limit=2&offset=0&filters[CIN]=...`

It checks HTTP/authentication errors, JSON parsing, the `records` array, and an exact CIN match. It normalizes the published fields and distinguishes `AUTH_FAILED`, `SCHEMA_MISMATCH`, `UNAVAILABLE`, `NOT_FOUND_IN_SNAPSHOT`, and `MATCH_IN_SNAPSHOT`. The API key stays in the Node.js process and is never exposed to frontend code.

### Verify your API key and live connectivity

1. Create/sign in to a data.gov.in account and obtain an API key from the account page.
2. In PowerShell, from the project folder, run:

```powershell
$env:OGD_API_KEY = "YOUR_DATA_GOV_IN_API_KEY"
npm run check:ogd
```

The smoke test queries the known sample CIN `L17110MH1973PLC019786` (override it with `$env:OGD_TEST_CIN`). A `MATCH_IN_SNAPSHOT` means the API responded and the record was found; `NOT_FOUND_IN_SNAPSHOT` still confirms the API connection and response schema, but not that the identifier is invalid. `AUTH_FAILED` means the key/access is wrong; `SCHEMA_MISMATCH` means the resource response has changed and needs investigation. The live API cannot be tested from this development environment because outbound DNS/network access is unavailable, so run this command from your own machine before relying on registry lookups.

## Important limitations

1. **Structural validity is not registration verification.** A syntactically correct identifier can still be unissued, inactive, or mistyped.
2. The OGD RoC-wise resource page currently displays a catalogue update date of **13 October 2026**, but its own note still says the source data is up to **3 November 2023**. The API's runtime `updated_date` and the catalogue update date are shown separately from the stated coverage note. Do not interpret either metadata timestamp as proof that the matched record itself is current. The application reports a snapshot match, not live MCA status.
3. MCA's current CDM data framework lists a separate **Company Master Dataset** as Open Access (CAT-1), with an approximate volume of 5,825,126 records. The framework does not itself provide a public direct-download/API URL for that full dataset. The MCA CDM portal exposes Company Master Data and LLP Master Data export interfaces with CAPTCHA; any downloaded file must be obtained through the official portal and its permitted access process. This project does not automate CAPTCHA or scrape the portal.
4. The MCA CDM framework continues to classify the **LLP Master Dataset** as Restricted Access (CAT-3), so the checker cannot lawfully assume a public bulk LLP data feed.
5. The company-type descriptions include the eleven codes explicitly listed in the Government of India MOSPI manual: `GOI`, `SGC`, `PLC`, `PTC`, `FLC`, `FTC`, `ULL`, `ULT`, `GAP`, `GAT`, and `NPL`. Other three-letter codes remain structurally acceptable but are shown without an invented description.
6. CIN state labels are a convenience mapping. Unknown codes produce a warning, not an invalid result, to avoid rejecting historical or newly introduced codes.
7. The NIC field is checked as five digits. No complete authoritative NIC-2004 code table has been bundled, so the application does not claim that a numeric code is an assigned NIC code.
8. LLPIN structural format is taken from the Government of India's NSWS Common Registration Form guide example. This format check does not prove allotment by MCA.
9. MCA CDM lists the LLP Master Dataset as Restricted Access (CAT-3). The app therefore does not assume a public LLP bulk feed exists. It makes a best-effort exact OGD probe against the configured resource and requires the returned identifier to match exactly. A no-match result is not proof that the LLP does not exist. If no exact row is returned, the app links to MCA's interactive LLP Master Data portal; the user must complete any CAPTCHA and inspect the official result. The app does not automate CAPTCHA or scrape the portal.

## Source references used

- MCA Corporate Data Management interactive Company/LLP Master Data portal: https://mcacdm.nic.in/company-master-details
- MCA Corporate Data Management metadata: https://www.mcacdm.nic.in/docs/metadata.pdf
- Government of India, MOSPI, Annual Survey of Industries Instruction Manual 2023-24 (CIN composition and explicitly listed ownership codes): https://www.mospi.gov.in/sites/default/files/publication_reports/ASI/Instruction-Manual-2023-24.pdf
- Government of India, NSWS Common Registration Form guide (CIN/LLPIN input and LLPIN example): https://www.indianspices.com/hin/sites/default/files/User%20Guide-Common%20Registration%20Form.pdf
- OGD Company Master Data catalog: https://www.data.gov.in/catalog/company-master-data
- OGD RoC-wise Company Master Data resource page (fields and data-coverage note): https://www.data.gov.in/resource/registrars-companies-roc-wise-company-master-data
- Integration reference documenting the resource UUID, `filters[CIN]` request, and response field names: https://documentation.cluedin.net/govern/rest-api-enricher-samples/mca-india
- MCA21 help: https://www.mca.gov.in/MCA21/dca/WebHelp/Help_MCA21_English.pdf
- MCA CDM data framework (Company Master Dataset and LLP Master Dataset access classifications): https://www.mcacdm.nic.in/docs/Data_Framework_Datasets_ocr-20261120.pdf
- MCA CDM Data Sharing and Dissemination Framework: https://mcacdm.nic.in/docs/Data_Sharing_and_Dissemination_Framework.pdf

## Project layout

```text
cin-checker/
├── package.json
├── server.js
├── README.md
├── public/
│   ├── index.html
│   ├── css/styles.css
│   └── js/
│       ├── api.js
│       └── app.js
├── src/
│   ├── classifier.js
│   ├── cin.js
│   ├── llpin.js
│   ├── reference-data.js
│   └── registry.js
└── test/
    └── validation.test.js
```

## Bulk-input edge-case handling

- Blank lines and whitespace-only lines are ignored; the original input line number is retained in each result.
- Each nonblank line is processed independently. A malformed line does not stop other identifiers from being checked.
- Duplicate normalized identifiers remain visible in the output and identify the first matching line; the registry lookup is reused within that batch.
- The batch limit is 100 nonblank identifiers. Larger batches are rejected before submission and are not silently truncated.
- Internal spaces and unexpected punctuation are not silently removed; likely CIN/LLPIN entries receive a format error.
- The Check button is disabled while a request is in progress, preventing duplicate submissions. Clear resets the input and displayed results.
