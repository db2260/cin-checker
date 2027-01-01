# CIN Requirements Plan (1)

I tried the API integration using your key against the existing MCA Company Master Data resource.

<badge color="warning">Connection test inconclusive</badge>

The request failed with `OGD network request failed`. This means my execution environment could not reach the OGD API. It does **not** mean your API key is invalid.

### Test it on your Windows laptop

1. Extract the latest project ZIP.
2. Open PowerShell in the extracted `cin-checker` folder.
3. Set your API key as an environment variable and run the test:

```powershell
$env:OGD_API_KEY = 'PASTE_YOUR_API_KEY_HERE'
npm run check:ogd
```

The test uses a sample CIN and checks the OGD response.

### Possible results

| Result | Meaning |
|---|---|
| `MATCH_IN_SNAPSHOT` | Company record found |
| `NOT_FOUND_IN_SNAPSHOT` | No exact match in the dataset |
| `AUTH_FAILED` | API key rejected or lacks permission |
| `SCHEMA_MISMATCH` | API response differs from expected format |
| `UNAVAILABLE` | API/network problem |

**Security:** Keep the API key on the backend, never in `public/js`, HTML, or a downloadable source file. Since you pasted it into this conversation, I recommend generating a replacement key before production use.

Send me the test output (remove any API key if it appears). I can then fix the integration based on the actual response.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><blockquote>&#10;<p style="margin:0 0 8px"><strong><a href="mailto:cin-llpin-checker@0.1.0">cin-llpin-checker@0.1.0</a> check:ogd<br>node scripts/check-ogd.js</strong></p>&#10;</blockquote>&#10;<p style="margin:0 0 8px"><strong>Checking data.gov.in resource 4dbe5667-7b6b-41d7-82af-211562424d9a<br>Test CIN: L17110MH1973PLC019786<br>{<br>  &quot;status&quot;: &quot;MATCH_IN_SNAPSHOT&quot;,<br>  &quot;source&quot;: &quot;OGD_MCA_COMPANY_MASTER_DATA&quot;,<br>  &quot;record&quot;: {<br>    &quot;cin&quot;: &quot;L17110MH1973PLC019786&quot;,<br>    &quot;name&quot;: &quot;RELIANCE INDUSTRIES LIMITED&quot;,<br>    &quot;status&quot;: &quot;Active&quot;,<br>    &quot;companyClass&quot;: &quot;Public&quot;,<br>    &quot;category&quot;: &quot;Company limited by shares&quot;,<br>    &quot;subCategory&quot;: &quot;Non-government company&quot;,<br>    &quot;roc&quot;: &quot;ROC Mumbai&quot;,<br>    &quot;state&quot;: &quot;maharashtra&quot;,<br>    &quot;registrationDate&quot;: &quot;1973-05-08&quot;,<br>    &quot;registeredOfficeAddress&quot;: &quot;3 RD FLOORMAKER CHAMBER IV   222 NARIMAN POINT,MUMBAI,Maharashtra,400021-India&quot;,<br>    &quot;listingStatus&quot;: &quot;Listed&quot;,<br>    &quot;industrialClassification&quot;: &quot;Manufacturing (Textiles)&quot;,<br>    &quot;nicCode&quot;: &quot;NA&quot;,<br>    &quot;authorizedCapital&quot;: &quot;500000000000.00&quot;,<br>    &quot;paidUpCapital&quot;: &quot;135325387220.00&quot;<br>  },<br>  &quot;datasetUpdatedAt&quot;: &quot;2026-12-31T13:10:40Z&quot;,<br>  &quot;catalogueUpdatedAt&quot;: &quot;2026-10-13&quot;,<br>  &quot;coverageNote&quot;: &quot;The official OGD resource page still states that the source data is up to 3 November 2023. The catalogue shows an update date of 13 October 2026, but that timestamp does not by itself establish newer record coverage. The API updated_date is also surfaced separately.&quot;,<br>  &quot;message&quot;: &quot;An exact match was found in the OGD snapshot. This is not a real-time MCA status check.&quot;<br>}</strong></p></td></tr></tbody></table>

Excellent! **Your OGD API integration is working.** The API key was accepted, the resource was reachable, and an exact CIN match was returned.

The result successfully identifies Reliance Industries Limited.

## Decoded result

**RELIANCE INDUSTRIES LIMITED** | <badge color="success">MATCH FOUND</badge>

**Valid CIN**
`L17110MH1973PLC019786`

---

| Field | Result |
|---|---|
| Company name | Reliance Industries Limited |
| CIN | L17110MH1973PLC019786 |
| Listing status | Listed |
| State | Maharashtra |
| Incorporation year | 1973 |
| Incorporation date | 8 May 1973 |
| Company type | Public Limited Company |
| Company category | Company limited by shares |
| Subcategory | Non-government company |
| ROC | ROC Mumbai |
| Company status | Active |
| Industrial classification | Manufacturing (Textiles) |

---

Source: OGD MCA Company Master Data. This is a dataset match, not a live MCA status check.

## Important discovery about the dataset

Your output contains three different dates:

| Field | Date | Meaning |
|---|---|---|
| `datasetUpdatedAt` | 31 Dec 2026 | API-reported dataset update timestamp |
| `catalogueUpdatedAt` | 13 Oct 2026 | OGD catalogue update |
| `coverageNote` | 3 Nov 2023 | Published source-data coverage statement |

This is promising, but we should not yet assume that all company records have been refreshed through December 2026.

## What I recommend next

Before changing the checker to advertise recent-data verification, run tests using:

1. A company incorporated in 2024.
2. A company incorporated in 2025.
3. A company incorporated in 2026.
4. An older company with a known CIN.

For each, compare the API response with the official MCA record.

**The next improvement:** update the checker so that each pasted CIN/LLPIN gets a complete result, including exact validation errors, company name, listing status, state, incorporation year and company type, while clearly distinguishing registry matches from structural validation.

Your first live API test has succeeded. We can now move from testing connectivity to testing the actual dataset's recency and completeness.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong><img style="max-width:100%;height:auto;border-radius:8px" src="#image-non-recuperee" alt="image"></strong></p>&#10;<p style="margin:0 0 8px"><strong><img style="max-width:100%;height:auto;border-radius:8px" src="images/img-002.webp" alt="image.webp"></strong></p></td></tr></tbody></table>

I can see the issue in your screenshot. The checker is working for **LLPIN format validation**, but it is not retrieving the LLP's actual registry information.

For `ABC-0440`, the current output says:

- <badge color="success">Format valid</badge> The identifier matches the expected LLPIN structure.
- Registered name: Not retrieved.
- State: Not retrieved.
- Incorporation year: Not retrieved.
- Registry lookup: Manual verification required.

Also, **“OGD connection configured” does not mean LLP lookup is connected**. Your current OGD integration is for Company Master Data (CIN).

### What needs to improve

The final result should ideally show:

| Field | Expected behaviour |
|---|---|
| LLPIN validity | Exact structural validation |
| LLP name | Official registry result |
| LLP status | Active / Inactive, where available |
| State | Official registered address |
| Incorporation date | Official registry record |
| Entity type | Limited Liability Partnership |

**Would you like me to work on automatic LLPIN registry lookup so the checker can retrieve the LLP name, status, state and incorporation date instead of displaying “Not retrieved”?**

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>I need automatic LLPIN registry lookup to retrieve LLP name, status, state, incorporation date</strong></p></td></tr></tbody></table>

Yes. I want to try one additional route before making you pay for a third-party API or accepting manual verification.

**The first option to test is your existing data.gov.in API.** There is evidence that the RoC-wise Company Master Data resource may contain LLP records with the LLPIN stored in its `CIN` field. This needs to be tested against an actual LLPIN before we rely on it. [mca-signal/docs/PROVIDERS.md at master · Rahul96A/mca-signal](https://github.com/Rahul96A/mca-signal/blob/master/docs/PROVIDERS.md), [MCA company master data (India)](https://documentation.cluedin.net/govern/rest-api-enricher-samples/mca-india)

### Proposed automatic LLPIN lookup

The checker will attempt to retrieve:

| Field | Source |
|---|---|
| LLP name | Registry record |
| LLP status | Registry record |
| State | Registered office / state field |
| Incorporation date | Registration date field |
| Incorporation year | Derived from verified incorporation date |
| LLPIN | Exact identifier match |

### Important limitation

MCA's published data framework lists the LLP Master Dataset as CAT-3 restricted access. Its public portal provides interactive master-data lookup, but that is not the same as a documented public API. [Data_Framework_Datasets for upload.xlsx](https://www.mcacdm.nic.in/docs/Data_Framework_Datasets_ocr-20261120.pdf#page=5), [MCA21 Application](https://www.mca.gov.in/MCA21/dca/WebHelp/Help_MCA21_English.pdf#page=24)

So I propose this fallback order:

1. Try exact LLPIN lookup through your existing OGD API.
2. If the record is absent, report `NOT_FOUND_IN_OGD`.
3. If automatic retrieval is unavailable, offer official MCA verification.
4. Never label a format-valid LLPIN as registry-verified without an actual record.

### I need your latest project ZIP

Please upload the latest `cin-checker` project ZIP here. I don't currently have its source files available in this working session.

I'll modify the backend to support automatic LLPIN lookup, update the results screen to display all four requested registry fields, and add tests for successful matches, missing records and API failures.

**One important point:** Please also provide one real LLPIN that you know belongs to an existing LLP. That will let us test the OGD lookup against an actual record rather than a made-up example such as `ABC-0440`.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong><em>Attachment: <a href="files/001-cin-checker-recent-catalogue-update%281%29.zip">cin-checker-recent-catalogue-update(1).zip</a></em></strong></p></td></tr></tbody></table>

I've updated your project to attempt **automatic LLPIN registry lookup** using the OGD API key you already configured.

<badge color="success">16/16 tests passed</badge>

## Download the updated project

[Download CIN Checker – Automatic LLPIN Lookup](sandbox:/mnt/data/cin-checker-automatic-llpin-lookup.zip)

### What has changed

When you enter an LLPIN, the backend now:

1. Validates its format.
2. Attempts an exact LLPIN lookup through the configured OGD resource.
3. Checks that the returned identifier exactly matches the LLPIN entered.
4. Retrieves the following fields when supplied by the registry:

| Field | Automatic retrieval |
|---|---|
| LLP name | Yes, if returned |
| LLP status | Yes, if returned |
| State | Yes, if returned |
| Incorporation date | Yes, if returned |
| Incorporation year | Derived from the date |

If OGD does not return a matching LLP record, the application provides the official MCA verification link instead.

### Important distinction

The OGD resource is documented as Company Master Data. I have implemented an experimental LLPIN lookup against it, but have not yet confirmed that it actually contains LLP records. The code and simulated tests pass; a live LLP match is still unverified.

### Install on Windows 11

1. Extract the ZIP.
2. Replace your previous `cin-checker` folder.
3. Open PowerShell inside the extracted folder.
4. Run:

```powershell
npm test
npm start
```

Keep your existing `OGD_API_KEY` environment variable configured.

### One real-world test needed

Please give me **one real LLPIN belonging to an existing LLP**.

I'll use it as the test case to determine whether the OGD resource actually returns the LLP name, status, state and incorporation date. If it doesn't, we'll know that a separate officially accessible MCA data source is required rather than pretending the lookup works.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>Vidyaniti LLP, LLPIN is ABC-0440</strong></p></td></tr></tbody></table>

I found a matching record for **Vidyaniti LLP – ABC-0440**. This is a good real-world test case for your automatic LLPIN lookup.

**VIDYANITI LLP** | <badge color="success">Record found</badge>

**ABC-0440**
| Requested field | Retrieved information |
|---|---|
| LLP name | VIDYANITI LLP |
| LLPIN | ABC-0440 |
| Status | Active |
| State | Karnataka |
| Incorporation date | 11 August 2022 |
| Incorporation year | 2022 |
| ROC | ROC Bangalore |
| Entity type | Limited Liability Partnership |

Sources: independent company-data records, including ZaubaCorp, The Company Check and Bloomberg LEI. [VIDYANITI LLP](https://www.zaubacorp.com/VIDYANITI-LLP-ABC-0440), [Vidyaniti LLP](https://www.thecompanycheck.com/company/vidyaniti-llp/ABC-0440), [Vidyaniti LLP](https://lei.bloomberg.com/leis/view/9845008415J89AI72A87)

### Source verification

The records agree on the four fields you requested:

- **Name:** Vidyaniti LLP.
- **Status:** Active.
- **State:** Karnataka.
- **Incorporation:** 11 August 2022.

The Bloomberg LEI record also identifies the Ministry of Corporate Affairs as the registration authority and ABC-0440 as its registration authority entity ID. [Vidyaniti LLP](https://lei.bloomberg.com/leis/view/9845008415J89AI72A87)

Official verification is available through the MCA Company and LLP Master Data portal. It has an interactive lookup and CAPTCHA.

### Important: automatic API test status

<badge color="warning">OGD lookup not yet confirmed</badge>

I found the LLP through independent records, but I have not established that your OGD API returns this LLPIN. We must keep that distinction in the checker.

**Next test:** Run the automatic lookup using `ABC-0440` in your application and share the JSON response. That will tell us whether the existing OGD endpoint can retrieve LLP records or whether we need a separate registry integration.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>Review and improve the CIN Checker for the states that are easy to overlook:</strong></p>&#10;<ol>&#10;<li>Empty input.</li>&#10;<li>Only blank lines or whitespace.</li>&#10;<li>One malformed identifier.</li>&#10;<li>A mixture of valid and invalid identifiers.</li>&#10;<li>Duplicate lines.</li>&#10;<li>A very long pasted list.</li>&#10;<li>A line containing unexpected punctuation or internal spaces.</li>&#10;<li>A user clicking Check repeatedly.</li>&#10;<li>A user clearing the form after results appear.</li>&#10;</ol></td></tr></tbody></table>

I recommend treating these as **nine separate acceptance tests** for the CIN Checker, not just input-validation cases. The goal is to prevent crashes, misleading results, duplicate API requests and stale results.

The most important design principle is:

**One bad identifier must never prevent the remaining identifiers from being processed.**

Each input line should receive its own result, error message or duplicate reference.

## Review and improvements completed

<badge color="success">21/21 automated tests passed</badge>

I updated the project and checked all nine scenarios.

### What changed

| # | Edge case | Improved behaviour |
|---|---|---|
| 1 | Empty input | Displays a clear instruction instead of sending a request. |
| 2 | Blank lines only | Reports that no identifiers were entered. |
| 3 | One malformed identifier | Shows the exact format error. |
| 4 | Mixed valid and invalid | Processes every entry independently. |
| 5 | Duplicate lines | Shows duplicates and reuses the first registry lookup. |
| 6 | More than 100 entries | Rejects the batch with a clear message; doesn't silently truncate. |
| 7 | Unexpected punctuation / internal spaces | Does not silently correct the identifier; reports a format error. |
| 8 | Repeated Check clicks | Prevents duplicate submissions while a request is running. |
| 9 | Clear after results | Clears previous results and resets the input. |

### Additional improvements

- Original input line numbers are retained, including when blank lines are present.
- Duplicate entries remain visible.
- Registry calls are reused for duplicate identifiers.
- Results from valid entries are not lost because another entry is malformed.
- Clear and Check controls have improved request-state handling.

### Test results

**Automated tests** | <badge color="success">All passed</badge>

**21 / 21**

Relative throughput: 100%

JavaScript syntax checks and ZIP archive integrity also passed. HTTP tests confirmed blank-input handling and mixed-batch processing.

## Download the improved project

<icon name="file-zip" size="2xl"/>

**cin-checker-edge-case-improved.zip**

*Updated source code and tests · 27 KB*

[Download improved CIN Checker](sandbox:/mnt/data/cin-checker-edge-case-improved.zip)

### Run on Windows 11

Extract the ZIP, open PowerShell in the project folder, and run:

```powershell
npm test
npm start
```

Then visit `http://localhost:3000`.

**My recommendation:** Before submitting the project, manually test the nine scenarios in the browser as well. The automated tests cover the batch logic, but they do not replace testing actual browser interactions, especially repeated clicks and clearing results.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>Provide test matrix of CINs (corporate identity number) and LLPINs for indian companies and llps</strong></p>&#10;<p style="margin:0 0 8px"><strong>Include:</strong></p>&#10;<ul>&#10;<li>known-good examples supported by the sources;</li>&#10;<li>wrong length;</li>&#10;<li>invalid characters;</li>&#10;<li>wrong segment positions;</li>&#10;<li>invalid or unknown state/UT code;</li>&#10;<li>invalid year segment or boundary years, according to the verified rules;</li>&#10;<li>unsupported company-type code;</li>&#10;<li>malformed LLPIN;</li>&#10;<li>blank lines and whitespace;</li>&#10;<li>lowercase input and normalization behavior;</li>&#10;<li>mixed CIN and LLPIN batches;</li>&#10;<li>duplicates;</li>&#10;<li>long input;</li>&#10;<li>unknown codes and non-applicable fields.</li>&#10;</ul></td></tr></tbody></table>

# CIN and LLPIN test matrix for the Indian registry checker

This test matrix is designed for functional testing, validation testing and regression testing of your CIN Checker.

It covers real-world identifiers, deliberately malformed identifiers, boundary cases, batch processing and registry lookup behaviour.

**Testing rule:** A structurally valid CIN or LLPIN is not necessarily an officially registered or active entity. Keep these outcomes separate:

1. **Format validation** – does the identifier follow the verified structure?
2. **Code validation** – are its segments recognised?
3. **Registry verification** – does an official registry record match?
4. **Entity status** – what status does the registry report?

## 1. Verified rules and test assumptions

The official MCA metadata describes CIN as a 21-character identifier with these segments. [<table id="e1">](https://www.mcacdm.nic.in/docs/metadata.pdf#page=1), [ASI Schedule](https://www.mospi.gov.in/sites/default/files/publication_reports/ASI/Instruction-Manual-2023-24.pdf#page=23)

| CIN positions | Length | Meaning |
|---|---:|---|
| 1 | 1 | Listing indicator: L or U |
| 2–6 | 5 | NIC industry code |
| 7–8 | 2 | State/UT code |
| 9–12 | 4 | Incorporation year |
| 13–15 | 3 | Company type code |
| 16–21 | 6 | ROC registration number |

The published company-type codes include `GOI`, `SGC`, `PLC`, `PTC`, `FLC`, `FTC`, `ULL`, `ULT`, `GAP`, `GAT` and `NPL`. [ASI Schedule](https://www.mospi.gov.in/sites/default/files/publication_reports/ASI/Instruction-Manual-2023-24.pdf#page=23), [ASI Schedule](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf#page=24)

For LLPIN, use the known format example `AAB-4321` as a positive structural test, but do not assume that every letter series is officially allocated. The MCA's official Find LLPIN service supports registry searches.

**Important:** The sources establish the CIN segment structure, but do not provide a complete authoritative list of every permitted state/UT code, NIC code or valid incorporation-year boundary. Unknown codes should therefore be reported as *unrecognised*, not automatically declared impossible.

## 2. CIN test cases

The following real CIN is particularly useful because your OGD integration already returned an exact match:

`L17110MH1973PLC019786` — RELIANCE INDUSTRIES LIMITED.

The OGD response supplied:
- Listing status: Listed
- State: Maharashtra
- Year: 1973
- Company type: Public
- Company status: Active

Use this as the primary positive registry test.

A second source-supported structural example is `U74140DL2020PTC123456`, published in the MCA metadata. Treat it as an illustrative format example, not proof of a live company record. [<table id="e1">](https://www.mcacdm.nic.in/docs/metadata.pdf#page=1)

### A. Valid and malformed CINs

| ID | Test input | Expected result | Test purpose |
|---|---|---|---|
| CIN-01 | `L17110MH1973PLC019786` | Format valid; registry match expected | Real positive case |
| CIN-02 | `U74140DL2020PTC123456` | Format valid; registry match not assumed | Official illustrative example |
| CIN-03 | `L17110MH1973PLC01978` | Invalid – 20 characters | One character missing |
| CIN-04 | `L17110MH1973PLC019786X` | Invalid – 22 characters | Extra character |
| CIN-05 | `L1711@MH1973PLC019786` | Invalid – unexpected character `@` | Invalid character |
| CIN-06 | `X17110MH1973PLC019786` | Invalid – listing indicator must be L or U | Invalid first segment |
| CIN-07 | `17110MH1973PLC019786` | Invalid – listing indicator missing | Wrong segment length |
| CIN-08 | `L17110M1973PLC019786` | Invalid – state segment has one character | Wrong segment position |
| CIN-09 | `L17110MH19A3PLC019786` | Invalid – year must contain four digits | Invalid year format |
| CIN-10 | `L17110MH1973PL019786` | Invalid – company-type segment too short | Wrong segment length |
| CIN-11 | `L17110MH1973PLC01978A` | Invalid – registration number must contain six digits | Invalid final segment |
| CIN-12 | `L17110MH1973PLC01978!` | Invalid – punctuation in registration number | Unexpected punctuation |

### B. State and year validation

| ID | Test input | Expected result | Test purpose |
|---|---|---|---|
| CIN-13 | `L17110ZZ1973PLC019786` | Unrecognised state/UT code | Unknown state |
| CIN-14 | `L17110MH0000PLC019786` | Year segment is four digits; flag year 0000 as suspicious | Boundary/sanity test |
| CIN-15 | `L17110MH2099PLC019786` | Structurally valid year; registry verification required | Future-year test |
| CIN-16 | `L17110MH197PLC019786` | Invalid – year segment too short | Missing year digit |
| CIN-17 | `L17110MH19730PLC019786` | Invalid – year segment too long | Extra year digit |
| CIN-18 | `L17110MH2026PLC019786` | Format valid; registry verification required | Current-year test |

**Important distinction:** Do not reject a four-digit year merely because it is outside a guessed historical range. The verified CIN structure establishes four digits, not a definitive permitted year range. Similarly, `ZZ` should be flagged as an unrecognised state code, not confused with a wrong-length identifier.

### C. Company-type code tests

| ID | Test input | Expected result |
|---|---|---|
| CIN-19 | `L17110MH1973XYZ019786` | Unsupported company-type code |
| CIN-20 | `L17110MH1973GOI019786` | Recognised: Union Government company |
| CIN-21 | `L17110MH1973SGC019786` | Recognised: State Government company |
| CIN-22 | `L17110MH1973PLC019786` | Recognised: Public limited Indian non-government company |
| CIN-23 | `L17110MH1973PTC019786` | Recognised: Private limited Indian non-government company |
| CIN-24 | `L17110MH1973FLC019786` | Recognised: Public limited foreign company incorporated in India |
| CIN-25 | `L17110MH1973FTC019786` | Recognised: Private limited foreign company incorporated in India |
| CIN-26 | `L17110MH1973ULL019786` | Recognised: Unlimited liabilities public |
| CIN-27 | `L17110MH1973ULT019786` | Recognised: Unlimited liabilities private |
| CIN-28 | `L17110MH1973GAP019786` | Recognised: Guarantee and association public |
| CIN-29 | `L17110MH1973GAT019786` | Recognised: Guarantee and association private |
| CIN-30 | `L17110MH1973NPL019786` | Recognised: Section 25 company |

These are code-decoding tests, not claims that all these constructed CINs are allocated to real companies. The code descriptions come from the published CIN reference material. [ASI Schedule](https://www.mospi.gov.in/sites/default/files/publication_reports/ASI/Instruction-Manual-2023-24.pdf#page=23), [ASI Schedule](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf#page=24)

## 3. LLPIN test cases

Use `ABC-0440` as the real-world lookup test supplied for Vidyaniti LLP. The name and registry details should be checked against MCA before treating the result as an authoritative positive registry test.

The published LLPIN example `AAB-4321` is also useful for structural testing.

### A. Valid and malformed LLPINs

| ID | Test input | Expected result | Test purpose |
|---|---|---|---|
| LLP-01 | `AAB-4321` | Format valid; registry lookup required | Published format example |
| LLP-02 | `ABC-0440` | Format valid; lookup Vidyaniti LLP | Real-world lookup test |
| LLP-03 | `ABC0440` | Invalid – missing hyphen | Wrong format |
| LLP-04 | `ABC-440` | Invalid – only three digits | Wrong length |
| LLP-05 | `ABC-04400` | Invalid – five digits | Wrong length |
| LLP-06 | `AB-0440` | Invalid – only two letters | Wrong length |
| LLP-07 | `ABCD-0440` | Invalid – four letters | Wrong length |
| LLP-08 | `12C-0440` | Invalid – digit in letter segment | Invalid character |
| LLP-09 | `ABC-04@0` | Invalid – punctuation in numeric segment | Invalid character |
| LLP-10 | `ABC -0440` | Invalid – internal space | Whitespace handling |
| LLP-11 | `ABC- 0440` | Invalid – internal space | Whitespace handling |
| LLP-12 | `ABC_0440` | Invalid – underscore instead of hyphen | Wrong separator |
| LLP-13 | `ABC/0440` | Invalid – slash instead of hyphen | Wrong separator |
| LLP-14 | `ABC--0440` | Invalid – repeated separator | Malformed identifier |

### B. Lowercase and normalization tests

| ID | Test input | Expected result |
|---|---|---|
| LLP-15 | `abc-0440` | Normalize to `ABC-0440`, then validate |
| LLP-16 | `aab-4321` | Normalize to `AAB-4321`, then validate |
| LLP-17 | ` Abc-0440 ` | Trim surrounding whitespace, uppercase, validate |
| LLP-18 | `ABC - 0440` | Invalid – internal spaces must not be silently removed |

For consistency, I recommend the following normalization policy:

- Remove leading and trailing whitespace.
- Convert letters to uppercase.
- Preserve internal characters and separators.
- Never silently repair malformed identifiers.

**Note:** Format validity does not prove that an LLPIN has actually been allocated by MCA.

---

## 4. Batch processing test cases

These cases test how the application handles multiple CINs and LLPINs pasted together.

### A. Empty input and whitespace

| ID | Input | Expected result |
|---|---|---|
| BATCH-01 | Empty text area | Show `Please enter at least one CIN or LLPIN` |
| BATCH-02 | ` ` | No identifiers found |
| BATCH-03 | Three blank lines | No identifiers found |
| BATCH-04 | Newlines and tabs only | No identifiers found |
| BATCH-05 | Valid identifier with blank lines around it | Process the valid identifier |

### B. Mixed valid and invalid identifiers

Input:

```text
L17110MH1973PLC019786
ABC-0440
INVALID123
AAB-4321
L17110MH1973PLC01978
```

Expected results:

| Line | Identifier | Expected result |
|---:|---|---|
| 1 | L17110MH1973PLC019786 | Valid CIN |
| 2 | ABC-0440 | Valid LLPIN format |
| 3 | INVALID123 | Invalid identifier |
| 4 | AAB-4321 | Valid LLPIN format |
| 5 | L17110MH1973PLC01978 | Invalid CIN length |

**Pass condition:** All five lines receive separate results. Invalid line 3 must not prevent lines 4 and 5 from being processed.

### C. Duplicate identifiers

Input:

```text
L17110MH1973PLC019786
ABC-0440
L17110MH1973PLC019786
ABC-0440
```

Expected behaviour:

- Display four input results.
- Mark lines 3 and 4 as duplicates.
- Reuse the first lookup result.
- Avoid unnecessary duplicate registry API calls.
- Preserve the original line numbers.

### D. Long input

| ID | Input | Expected result |
|---|---|---|
| BATCH-06 | 10 identifiers | All processed |
| BATCH-07 | 50 identifiers | All processed |
| BATCH-08 | 100 identifiers | All processed |
| BATCH-09 | 101 identifiers | Clear maximum-limit message |
| BATCH-10 | 500 identifiers | Reject safely without freezing |
| BATCH-11 | Very large pasted text | Apply request-size protection |

Your current improved project uses a 100-identifier batch limit. Keep the limit explicit and configurable rather than silently dropping entries.

Also test API timeouts, partial registry failures and network disconnections.

---

## 5. Unknown codes and non-applicable fields

This is especially important because the checker should not invent information.

| ID | Scenario | Expected behaviour |
|---|---|---|
| SPECIAL-01 | Unknown CIN company-type code | Display `Unknown company type code` |
| SPECIAL-02 | Unknown CIN state code | Display `Unrecognised state/UT code` |
| SPECIAL-03 | Unknown NIC code | Display `NIC code not mapped` |
| SPECIAL-04 | Unknown but correctly structured CIN | Keep structural validation separate from code recognition |
| SPECIAL-05 | Valid LLPIN | Listing status = Not applicable |
| SPECIAL-06 | Valid LLPIN | CIN company-type code = Not applicable |
| SPECIAL-07 | Valid LLPIN | State not encoded; retrieve from registry |
| SPECIAL-08 | Valid LLPIN | Incorporation year not encoded; retrieve from registry |
| SPECIAL-09 | No registry match | Display `Not found in available dataset` |
| SPECIAL-10 | Registry unavailable | Display `Registry lookup unavailable` |
| SPECIAL-11 | Registry record missing incorporation date | Display `Not available in registry` |
| SPECIAL-12 | Registry record has unknown status | Display `Status unavailable` |

For LLPIN, the MCA's Master Data Services supports searches using CIN and LLPIN and displays company/LLP name, identifier, state and status. Its Find LLPIN service also exposes start date, end date and status fields. [Find LLPIN service](https://mca.gov.in/content/mca/global/en/mca/fo-llp-services/find-llpin.html), [Master Data Services](https://www.mca.gov.in/content/mca/global/hi/mca/master-data/MDS.html)

---

## 6. Consolidated acceptance criteria

Use this as the final checklist when testing the application.

{@body const groups = [{name:"CIN validation",items:["Recognises the 21-character CIN structure.","Detects incorrect identifier length.","Detects invalid characters and misplaced segments.","Checks listing indicator L/U.","Checks state/UT code recognition.","Checks four-digit year structure.","Recognises documented company-type codes.","Flags unknown NIC and type codes without guessing."]},{name:"LLPIN validation",items:["Recognises the expected LLPIN structure.","Detects missing or extra characters.","Detects invalid separators and punctuation.","Handles lowercase input consistently.","Does not infer state or year from LLPIN."]},{name:"Batch processing",items:["Handles empty input and whitespace-only input.","Processes valid and invalid entries independently.","Preserves original input line numbers.","Displays duplicate entries without repeated lookups.","Enforces the maximum batch size.","Handles long requests and API failures safely."]},{name:"User interface",items:["Prevents repeated Check submissions.","Allows clearing results after completion.","Does not display stale results after clearing.","Displays meaningful validation messages.","Distinguishes format validation from registry verification."]},{name:"Registry lookup",items:["Returns the correct entity name when matched.","Returns registry status when available.","Returns state when available.","Returns incorporation date when available.","Distinguishes not found from API unavailable.","Never describes an old snapshot as live verification."]}]}
{@body const [checked,setChecked] = DIL.useState([])}

**Acceptance checklist** | <badge color={checked.length===groups.reduce((n,g)=>n+g.items.length,0)?"success":"info"}>{checked.length}/{groups.reduce((n,g)=>n+g.items.length,0)} passed</badge>

{#each groups as group}
**{group.name}**
{#each group.items as item}
- [ ] setChecked(old=>v?[...old,item]:old.filter(x=>x!==item))}>{item} (state unavailable in export)
{/each}

---

{/each}

<button size="sm" color="secondary" variant="outline" onClick={=>setChecked([])}>Reset checklist</button>

## 7. Official references

These should be the primary references for maintaining your test suite:

1. MCA Company Master Data – Metadata — CIN structure and field definitions.
2. MOSPI Annual Survey of Industries Manual — CIN segments and ownership codes.
3. MCA Master Data Services — Company and LLP master-data search.
4. MCA Find LLPIN — LLP identification search.
5. Delhi Directorate of Economics and Statistics – ASI Manual — Additional CIN ownership-code reference.

**My recommendation:** Keep this as a regression suite and run it every time you modify the validation engine, registry integration or frontend batch-processing logic. In particular, never mark an identifier as registry-verified just because its format is correct.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>Help me deploy the current working CIN Checker to a free host suitable for a public take-home assignment. </strong></p>&#10;<p style="margin:0 0 8px"><strong>Before deployment:</strong></p>&#10;<ul>&#10;<li>confirm the app builds or runs locally;</li>&#10;<li>identify the correct output directory and build settings, if any;</li>&#10;<li>check that no secrets or private data are required;</li>&#10;<li>identify any routing or asset-path issue that could break after deployment.</li>&#10;</ul>&#10;<p style="margin:0 0 8px"><strong>Give me exact step-by-step deployment instructions. Do not claim it is live until I open the public URL in a logged-out/private browser window and verify it. After deployment, help me test the live version on desktop and mobile and check that refresh/direct access works.</strong></p></td></tr></tbody></table>

## Pre-deployment check

I found the latest project ZIP in your saved files: `cin-checker-edge-case-improved.zip`. I inspected that exact version and ran it locally.

<badge color="success">21/21 tests passed</badge>

| Check | Result |
|---|---|
| Node.js runtime | Node 22.16.0; project requires Node 20+ |
| Automated tests | 21 passed, 0 failed |
| Local server startup | Successful |
| Homepage `/` | HTTP 200 |
| CSS and JavaScript assets | All returned HTTP 200 |
| API health endpoint | HTTP 200 |
| Build step | None required; this is a plain Node.js app, not a frontend framework build |

**Correct deployment settings:** deploy it as a **Node.js Web Service**, not a static site. The project serves both its frontend and API from `server.js`; there is no `dist`, `build`, or `public` output directory to publish separately.

The app uses root-relative asset and API paths (`/css/styles.css`, `/js/app.js`, `/api/v1/validate`). Those paths are suitable for a root-domain deployment, and the app does not appear to use client-side routes that need a single-page-app fallback.

I also prepared a deployment-ready copy with two small changes:

- The server explicitly listens on `0.0.0.0`, as Render requires for public web services.
- A `.gitignore` excludes `.env` files and `node_modules`.

<badge color="success">Ready to upload</badge>
[Download the Render-ready project ZIP](sandbox:/mnt/data/cin-checker-render-ready.zip)

I reran all 21 tests after those changes; they still pass. The ZIP integrity check also passed.

## 1. Hosting recommendation: Render

I recommend **<Entity value="Render" category="software" disambig="Cloud application hosting platform"/> Free Web Service** for this project. It supports Node.js applications, gives you a public `onrender.com` URL and HTTPS, and can deploy directly from GitHub. Its free service sleeps after 15 minutes of inactivity, so the first visit after sleeping can take around a minute. That is acceptable for a take-home assignment, but mention it if someone is evaluating the app. [Deploy for Free](https://render.com/docs/free), [Your First Render Deploy](https://render.com/docs/your-first-deploy), [Node.js Hosting: Start Free, Always On from $7/mo](https://render.com/hosting/nodejs), [Do Render apps sleep or have cold starts?](https://render.com/articles/do-render-apps-sleep-or-have-cold-starts)

## 2. Prepare the project on Windows

1. Download the ZIP above.
2. Extract it.
3. Open the extracted folder. You should see the `cin-checker` folder.
4. Open `cin-checker` itself. It should contain `package.json`, `server.js`, `.gitignore`, `public`, `src`, and `test`.

Open PowerShell in that `cin-checker` folder and run:

```powershell
node --version
npm test
npm start
```

You should see all 21 tests passing and a server-start message.

Open `http://localhost:3000` to check the app. Stop the local server with `Ctrl+C` when finished.

## 3. Check the API key and secrets

The project does **not** require a secret to start or perform structural CIN/LLPIN validation.

However, automatic OGD registry lookup requires `OGD_API_KEY`. Without it, the app still runs, but registry results show that the key is not configured. The LLP lookup also has its MCA manual-verification fallback.

I checked the project for the API key you previously supplied: it is not embedded in the source. The README contains only placeholder text. There are no `.env` files or credential files in the ZIP.

**Important:** because the actual API key was previously pasted into a chat, I recommend revoking or rotating it and using a fresh key. Never put it in GitHub, browser JavaScript, or the ZIP. If you want automatic registry lookup in the deployed app, add the new key as a Render environment variable. Render supports storing environment variables and secrets in the service dashboard. [Environment Variables and Secrets](https://render.com/docs/configure-environment-variables)

## 4. Upload the project to GitHub

Open [GitHub – create a repository](https://github.com/new).

1. Repository name: `cin-checker`
2. Choose **Public** if you want the evaluator to inspect the source code, or Private if you prefer.
3. Do not add a README, `.gitignore`, or licence during repository creation; the project already has its own `.gitignore`.
4. Create the repository.

In PowerShell, navigate to the inner `cin-checker` project folder. Replace the URL below with the repository URL GitHub gives you.

```powershell
git init
git add .
git commit -m "Initial CIN Checker deployment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/cin-checker.git
git push -u origin main
```

If Git asks you to authenticate, complete the GitHub sign-in process.

Check the repository page: `package.json` and `server.js` should be visible at the repository root, not inside another nested `cin-checker` directory.

## 5. Deploy on Render

Open [Render Dashboard](https://dashboard.render.com/).

*Illustration unavailable: Render dashboard create new web service GitHub repository deployment configuration*

1. Sign in and connect your GitHub account.
2. Select **New → Web Service**.
3. Select your `cin-checker` repository.
4. Configure the service as follows:

| Setting | Value |
|---|---|
| Name | `cin-checker` |
| Language / Runtime | Node |
| Branch | `main` |
| Root Directory | Leave blank |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Instance Type | Free |

5. Under **Advanced**, set the health check path to:

```text
/api/v1/health
```

6. If you have rotated your OGD key and want automatic registry lookup, add this environment variable:

| Name | Value |
|---|---|
| `OGD_API_KEY` | Your newly generated key |

Do not paste the key into the GitHub repository or into any frontend file. If you do not add it, the app will still run, but automatic registry lookup will not be configured.

7. Click **Create Web Service**.

Render's build and start commands are configurable in the service setup. Its Node.js web services receive traffic through the configured `PORT` environment variable, which this project already uses. [Deploying on Render](https://render.com/docs/deploys), [Web Services](https://render.com/docs/web-services), [Health Checks](https://render.com/docs/health-checks)

Wait for the deployment logs to show a successful deployment. Render will assign a public URL resembling:

```text
https://cin-checker.onrender.com
```

The actual URL may differ depending on name availability.

## 6. Verify the public deployment

Do not treat the deployment as verified merely because Render reports success. Once you have the actual URL, test these endpoints.

Replace `YOUR-RENDER-URL` with the URL shown in your Render dashboard.

**A. Homepage**

```text
https://YOUR-RENDER-URL/
```

Expected: the CIN Checker page loads.

**B. Health endpoint**

```text
https://YOUR-RENDER-URL/api/v1/health
```

Expected: JSON containing `"status":"ok"`.

**C. Browser assets**

Open these URLs individually:

```text
https://YOUR-RENDER-URL/css/styles.css
https://YOUR-RENDER-URL/js/app.js
https://YOUR-RENDER-URL/js/api.js
```

Expected: CSS or JavaScript content, not a 404 error.

## 7. Desktop and mobile test checklist

Use this after deployment. The private-window test is especially important because it checks that the public page does not depend on your logged-in GitHub or Render session.

{@body const checks = [
["Desktop – private window","Open the public URL in an incognito/private browser window."],
["Desktop – refresh","Refresh the homepage and confirm it loads again."],
["Desktop – direct access","Paste the public URL directly into a fresh browser tab."],
["Desktop – CIN test","Test a known CIN: L17110MH1973PLC019786."],
["Desktop – LLPIN test","Test an LLPIN and inspect the manual MCA verification guidance if no exact record is returned."],
["Desktop – mixed batch","Test valid and malformed identifiers together."],
["Desktop – clear","Clear the form and confirm old results disappear."],
["Mobile – layout","Open the public URL on a phone and check that the page fits the screen."],
["Mobile – input","Paste multiple identifiers and run validation."],
["Mobile – refresh","Refresh the page on mobile and repeat a test."]
]}
{@body const [done,setDone] = DIL.useState([])}

**Live deployment verification** | **{done.length}/{checks.length}**

{#each checks as item,i}
- [ ] setDone(old=>v?[...old,i]:old.filter(x=>x!==i))}>
**{item[0]}**
{item[1]} (state unavailable in export)
{/each}

## 8. What I need from you next

Once you have pushed the project and Render has finished deploying, send me the **actual public Render URL**.

I will help you work through the live checks, including refresh, direct access, API responses, and mobile behavior. I will not call it verified or claim it is live until you have opened that URL in a logged-out/private browser window and confirmed it works.

---

If you want, I can:

- Продолжить инструкции по развертыванию
- Добавить тесты для работы в мобильном браузере
- Пошагово провести тестирование живого приложения
