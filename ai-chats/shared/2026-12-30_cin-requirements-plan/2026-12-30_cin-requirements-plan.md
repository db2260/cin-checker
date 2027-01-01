# CIN Requirements Plan

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>I need to build a polished CIN Checker web page.</strong></p>&#10;<p style="margin:0 0 8px"><strong>The page must let a user paste multiple identifiers, one per line. It must support Indian company CINs and LLPINs and show, for each input:</strong></p>&#10;<ul>&#10;<li>whether the identifier is valid, and exactly what is wrong when it is invalid;</li>&#10;<li>whether it is a company or an LLP;</li>&#10;<li>listed or unlisted status, where applicable;</li>&#10;<li>state;</li>&#10;<li>year of incorporation;</li>&#10;<li>company type (for example public, private, one-person company, government company, as supported by the researched format).</li>&#10;</ul>&#10;<p style="margin:0 0 8px"><strong>First, do not write code. Convert the brief into:</strong></p>&#10;<ol>&#10;<li>Functional requirements.</li>&#10;<li>Non-functional requirements (usability, responsive layout, accessibility, performance, error handling).</li>&#10;<li>Deliverables and submission checklist.</li>&#10;<li>A sensible implementation plan for a small project.</li>&#10;<li>The biggest risks or ambiguous requirements that I should resolve before coding.</li>&#10;</ol>&#10;<p style="margin:0 0 8px"><strong>Separate requirements explicitly stated in the brief from your recommendations. Ask only essential questions; otherwise state reasonable assumptions and label them.</strong></p></td></tr></tbody></table>

# CIN Checker Web Page – Project Requirements & Development Plan

**Project objective:** Build a polished, responsive web application that accepts multiple Indian Corporate Identification Numbers (CINs) and Limited Liability Partnership Identification Numbers (LLPINs), validates their structure, identifies their components, and displays clear results for each identifier.

The project should be treated as a **bulk identifier validation and information extraction tool**, not merely a form that checks whether an input contains the correct number of characters.

Below, requirements are separated into:

- <badge color="success">Explicit</badge> Directly requested in your brief.
- <badge color="info">Recommended</badge> Additional requirements that will improve the application.

---

## 1. Functional requirements

### 1.1 Input management

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | <badge color="success">Explicit</badge> Provide a text area where users can paste multiple identifiers. | Must |
| FR-02 | <badge color="success">Explicit</badge> Accept one identifier per line. | Must |
| FR-03 | <badge color="success">Explicit</badge> Support both Indian CINs and LLPINs. | Must |
| FR-04 | <badge color="info">Recommended</badge> Ignore empty lines. | Must |
| FR-05 | <badge color="info">Recommended</badge> Remove unnecessary leading and trailing whitespace. | Must |
| FR-06 | <badge color="info">Recommended</badge> Prevent duplicate processing or clearly identify duplicate entries. | Should |
| FR-07 | <badge color="info">Recommended</badge> Display the number of identifiers submitted. | Should |
| FR-08 | <badge color="info">Recommended</badge> Provide Clear All and Validate buttons. | Should |

### 1.2 CIN validation

<badge color="success">Explicit</badge> The application must determine whether each CIN is valid and identify exactly what is wrong with an invalid identifier.

The validator should examine:

1. Overall CIN structure.
2. Expected character count.
3. Permitted character types in each position.
4. Industry classification code.
5. Listing status indicator.
6. State or union territory code.
7. Year of incorporation.
8. Company classification code.
9. Registration number component.

**Expected output:**

- Valid or Invalid.
- Company identification.
- Listed or Unlisted.
- State.
- Year of incorporation.
- Company type.
- Specific validation errors.

### 1.3 LLPIN validation

<badge color="success">Explicit</badge> The application must also recognise and validate LLPINs.

Recommended validation checks:

1. Expected LLPIN length.
2. Permitted character types.
3. Year component.
4. State or registration-location component, if supported by the official format.
5. Registration number component.
6. Correct identifier classification.

The application must not incorrectly apply CIN rules to an LLPIN.

### 1.4 Result presentation

Each submitted identifier should receive its own result.

| Field | CIN | LLPIN |
|---|---|---|
| Original identifier | Yes | Yes |
| Validation status | Yes | Yes |
| Exact error description | If invalid | If invalid |
| Entity type | Company | LLP |
| Listing status | Yes | Not applicable |
| State | Yes | Where supported |
| Incorporation year | Yes | Yes |
| Company type | Yes | Not applicable |
| Registration number | Recommended | Recommended |

**Important:** Listing status and company type must not be displayed as applicable to LLPs. Instead, show `N/A`.

### 1.5 Error identification

<badge color="info">Recommended</badge>

Instead of displaying only `Invalid CIN`, provide actionable explanations.

For example:

- Incorrect identifier length.
- Invalid listing-status character.
- Unsupported state code.
- Invalid incorporation year.
- Unsupported company classification code.
- Invalid character in a numeric field.
- Unrecognised identifier format.

If multiple problems exist, report all independently detectable errors rather than stopping at the first error.

---

### 1.6 CIN format reference

The CIN structure is documented as a 21-character identifier.

**Example structure (illustrative only)**

**L 12345 MH 2020 PTC 123456**
<grid columns={3} gap={2}>
<grid-item>

**L**

        <caption>Listing status</caption>
      </box>
    </grid-item>
    <grid-item>
      <box background="rgba(59,130,246,0.10)" radius="md" padding={2}>
        **12345**

        <caption>Industry code</caption>
      </box>
    </grid-item>
    <grid-item>
      <box background="rgba(59,130,246,0.10)" radius="md" padding={2}>
        **MH**

        <caption>State</caption>
      </box>
    </grid-item>
    <grid-item>
      <box background="rgba(59,130,246,0.10)" radius="md" padding={2}>
        **2020**

        <caption>Incorporation year</caption>
      </box>
    </grid-item>
    <grid-item>
      <box background="rgba(59,130,246,0.10)" radius="md" padding={2}>
        **PTC**

        <caption>Company type</caption>
      </box>
    </grid-item>
    <grid-item>
      <box background="rgba(59,130,246,0.10)" radius="md" padding={2}>
        **123456**

        <caption>ROC number</caption>
      </box>
    </grid-item>
</grid>

*Spaces are added for readability; they are not part of the CIN.*

The structure is:

| Positions | Length | Information |
|---|---:|---|
| 1 | 1 | L = Listed, U = Unlisted |
| 2–6 | 5 | Industry/NIC code |
| 7–8 | 2 | State code |
| 9–12 | 4 | Incorporation year |
| 13–15 | 3 | Company type code |
| 16–21 | 6 | ROC registration number |

Sources: [<table id="e1">](https://www.mcacdm.nic.in/docs/metadata.pdf#page=1), [ASI Schedule](https://www.mospi.gov.in/sites/default/files/publication_reports/ASI/Instruction-Manual-2023-24.pdf#page=23), [15 PP–ACLP–June 2017](https://www.icsi.edu/media/webmodules/GuidelineAnswers/PP_MODULE_1_JUNE17.pdf#page=20)

**Important implementation distinction:** A structurally correct CIN is not necessarily an existing or currently active company. Actual existence and current company status require verification against MCA master data. [MCA21 Application](https://www.mca.gov.in/MCA21/dca/WebHelp/Help_MCA21_English.pdf#page=24), [How to View Company / LLP Master Data on MCA V3 – Step by Step Guide \| Learning Center](https://learn.cspratik.com/docs/technical-guide/mca-website/view-company-llp-master-data/)

### 1.7 LLPIN format reference

An LLPIN identifies a Limited Liability Partnership, not a company.

A commonly documented representation is seven alphanumeric characters, sometimes displayed with a hyphen for readability (for example, `AAB-1234`).

**AAB-1234**

*Illustrative format, not a real registration record.*

- Entity: Limited Liability Partnership.
- Listing status: Not applicable.
- Company type: Not applicable.
- State and incorporation year: Do not assume these can be decoded from the LLPIN.

This leads to an important difference in implementation: CIN contains several decodable attributes, whereas LLPIN should not automatically be treated as if it contains the same fields. The MCA provides a separate LLP master-data lookup. [MCA21 Application](https://www.mca.gov.in/MCA21/dca/WebHelp/Help_MCA21_English.pdf#page=24), [LLPIN Explained: Meaning, Importance, CIN Difference & How to Find It](https://www.ujjivansfb.bank.in/banking-blogs/personal-finance/llpin-meaning-how-to-find), [Find LLPIN](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/find-llpin.html)

---

## 2. Non-functional requirements

These requirements describe how well the application should work, rather than what information it extracts.

### 2.1 Usability

| ID | Requirement | Classification |
|---|---|---|
| NFR-01 | Simple, clean interface with a clear page title. | Recommended |
| NFR-02 | Instructions explaining one identifier per line. | Recommended |
| NFR-03 | Clearly distinguish valid and invalid results. | Recommended |
| NFR-04 | Show errors in understandable language. | Recommended |
| NFR-05 | Results should be easy to scan and compare. | Recommended |
| NFR-06 | Provide sample CIN and LLPIN inputs. | Recommended |
| NFR-07 | Provide a summary of total, valid and invalid identifiers. | Recommended |
| NFR-08 | Allow users to copy results. | Recommended |
| NFR-09 | Provide CSV export of validation results. | Recommended |

### 2.2 Responsive layout

The application should work on:

- Desktop computers.
- Laptops.
- Tablets.
- Mobile phones.

Recommended layout:

- Desktop: Input section on top, results in a structured table below.
- Mobile: Results displayed as individual cards rather than a cramped table.
- Avoid horizontal scrolling wherever possible.

### 2.3 Accessibility

Recommended requirements:

1. Use semantic HTML elements.
2. Support keyboard navigation.
3. Provide visible focus indicators.
4. Do not communicate validity using colour alone.
5. Use accessible labels for all inputs and buttons.
6. Maintain sufficient text/background contrast.
7. Announce validation completion and errors to screen readers.
8. Respect browser zoom and text scaling.

Target: WCAG 2.2 AA.

### 2.4 Performance

Recommended requirements:

- Validation should happen locally in the browser if only structural validation is required.
- Avoid unnecessary API requests.
- Support at least 100 identifiers in one batch as an initial target.
- Keep the interface responsive during processing.
- Avoid unnecessary external dependencies.

### 2.5 Error handling

Recommended requirements:

| Situation | Expected behaviour |
|---|---|
| Empty input | Display an instruction to enter identifiers. |
| Blank lines | Ignore them. |
| Invalid characters | Identify their position and explain the problem. |
| Incorrect length | Display expected and actual lengths. |
| Unknown state code | Identify the unsupported code. |
| Unsupported company type | Display the unrecognised code. |
| Mixed CIN and LLPIN inputs | Validate each independently. |
| Very large input | Enforce a documented batch limit. |
| API failure, if applicable | Display a useful error and allow retry. |

### 2.6 Data security and privacy

Recommended requirements:

- Do not collect unnecessary personal information.
- Do not store submitted identifiers without a clear reason.
- Do not send identifiers to third-party services without disclosure.
- If server-side validation is implemented, use HTTPS.
- Avoid logging complete user-submitted batches.

---

## 3. Deliverables and submission checklist

The following is a recommended submission package for a small web development project.

### 3.1 Required deliverables

| Deliverable | Description | Priority |
|---|---|---|
| D-01: Web application | Complete working CIN/LLPIN Checker. | Must |
| D-02: Input interface | Multiple identifiers, one per line. | Must |
| D-03: Validation engine | Separate CIN and LLPIN validation logic. | Must |
| D-04: Information extraction | Extract supported fields from identifiers. | Must |
| D-05: Error reporting | Exact reasons for invalid identifiers. | Must |
| D-06: Results interface | Clear results for each submitted identifier. | Must |
| D-07: Test cases | Valid, invalid and boundary test inputs. | Must |
| D-08: README | Setup, execution and feature documentation. | Should |
| D-09: Screenshots | Desktop and mobile application screenshots. | Should |
| D-10: Source code | Organised, documented project files. | Must |

### 3.2 Suggested project structure

<icon name="folder" color="#D6A34A" size="lg"/>
**cin-checker/**

{#each [{name:"index.html",desc:"Main application page"},{name:"css/",desc:"Styles and responsive layout"},{name:"js/",desc:"Validation and application logic"},{name:"tests/",desc:"Validation test cases"},{name:"assets/",desc:"Icons and static assets"},{name:"README.md",desc:"Documentation"}] as item}

<icon name={item.name.endsWith("/")?"folder":"file-text"} color="secondary"/>

**{item.name}**

*{item.desc}*

{/each}

This is a suggested structure, not a mandatory technology choice.

### 3.3 Final submission checklist

{@body const checklist = ["Application accepts multiple identifiers.","CIN and LLPIN are identified separately.","CIN structure is validated correctly.","LLPIN structure is validated correctly.","Valid identifiers display decoded information.","Invalid identifiers display specific reasons.","Listing status is displayed for CIN only.","State and year are displayed only when supported.","Company type codes are correctly mapped.","Duplicate and empty inputs are handled.","Mixed input batches work correctly.","Desktop and mobile layouts are tested.","Keyboard accessibility is checked.","Test cases cover boundary conditions.","README includes setup instructions.","Screenshots are included.","No known critical bugs remain."]}
{@body const [done,setDone] = DIL.useState([])}

**Submission progress** | **{done.length}/{checklist.length}**

{#each checklist as item,i}
- [ ] setDone(old=>v?[...old,i]:old.filter(x=>x!==i))}>{item} (state unavailable in export)
{/each}
<button block color="secondary" variant="outline" onClick={=>setDone([])}>Reset checklist</button>

---

## 4. Sensible implementation plan

For a small project, I recommend five development phases.

<list-item>
**Phase 1 – Research and specification**

      - Confirm CIN character positions.
      - Establish valid state-code mappings.
      - Establish company-type mappings.
      - Confirm LLPIN format.
      - Define what structural validity means.

      <badge color="success">Foundation</badge>
    </list-item>
    <list-item>
      **Phase 2 – Validation engine**

      - Implement CIN parser.
      - Implement LLPIN parser.
      - Create separate validation rules.
      - Implement detailed error messages.
      - Extract supported information.

      <badge color="success">Core functionality</badge>
    </list-item>
    <list-item>
      **Phase 3 – User interface**

      - Design the main page.
      - Create multiline input.
      - Implement Validate and Clear buttons.
      - Design individual results.
      - Add valid/invalid summary indicators.

      <badge color="info">Frontend</badge>
    </list-item>
    <list-item>
      **Phase 4 – Testing and refinement**

      - Test valid CINs.
      - Test invalid CINs.
      - Test valid and invalid LLPINs.
      - Test mixed batches.
      - Test mobile and desktop layouts.
      - Verify extracted values against trusted references.

      <badge color="info">Quality assurance</badge>
    </list-item>
    <list-item>
      **Phase 5 – Final delivery**

      - Fix identified issues.
      - Clean and organise source code.
      - Write README.
      - Capture screenshots.
      - Prepare final project submission.

      <badge color="success">Delivery</badge>
    </list-item>

### Recommended technology stack

For a small project, avoid unnecessary complexity.

| Component | Recommendation |
|---|---|
| Frontend | HTML5 |
| Styling | CSS3 |
| Application logic | Vanilla JavaScript |
| Validation | JavaScript regular expressions and custom rules |
| Testing | Browser testing and JavaScript unit tests |
| Hosting | GitHub Pages or another static hosting service |

**My recommendation:** Start with a client-side application. You do not need a backend or database for basic structural validation and decoding.

A live MCA verification service can be considered separately if actual registration verification is required.

### Suggested development order

1. Make CIN validation work independently.
2. Make LLPIN validation work independently.
3. Combine both into one input-processing system.
4. Build the results table.
5. Add styling and responsive behaviour.
6. Test all edge cases.
7. Prepare documentation and submission.

This avoids spending too much time on visual design before the core validation logic is correct.

---

---

## 5. Biggest risks and ambiguous requirements

This is the most important section to resolve before coding. Some requested information cannot safely be inferred from an identifier alone.

### Risk 1: Structural validation versus actual MCA verification

<badge color="danger">High risk</badge>

There are two different meanings of valid:

- **Structural validity:** The identifier follows the expected CIN or LLPIN format.
- **Registry validity:** The identifier actually exists in MCA records and corresponds to a registered entity.

A JavaScript application can perform structural validation without an MCA connection.

However, it cannot guarantee that a correctly structured identifier belongs to an actual company.

**Recommendation:** Clearly label the first version as a structural validator. Add live MCA verification only if an authorised and technically supported data source is available.

### Risk 2: LLPIN information limitations

<badge color="danger">High risk</badge>

Your brief requests state and incorporation year for LLPINs.

However, unlike CIN, LLPIN does not have an established, publicly documented equivalent decoding scheme for those fields in the sources reviewed.

**Recommendation:**

- Identify LLPIN correctly.
- Validate its format.
- Display the LLPIN itself.
- Show state as `Not encoded`.
- Show incorporation year as `Not encoded`.
- Obtain these details from MCA master data if live verification is later implemented.

Do not invent information based on the characters.

### Risk 3: Company type mapping

<badge color="warning">Medium–high risk</badge>

Company classification codes need a verified mapping.

Examples include:

| Code | Meaning |
|---|---|
| PTC | Private Limited Company |
| PLC | Public Limited Company |
| OPC | One Person Company, where applicable |
| GOI | Union Government Company |
| SGC | State Government Company |
| FLC | Foreign Public Company |
| FTC | Foreign Private Company |

These are examples, not an exhaustive or guaranteed current mapping. Validate the supported codes against authoritative documentation before implementation. [ASI Schedule](https://www.mospi.gov.in/sites/default/files/publication_reports/ASI/Instruction-Manual-2023-24.pdf#page=23), [15 PP–ACLP–June 2017](https://www.icsi.edu/media/webmodules/GuidelineAnswers/PP_MODULE_1_JUNE17.pdf#page=20)

Unknown codes should produce an explicit warning rather than an invented company type.

### Risk 4: State-code accuracy

The state field must use a maintained mapping of valid state and union territory codes.

Do not accept every arbitrary two-letter combination.

Also, distinguish a valid code from a verified registered-office location.

### Risk 5: Listing status

The first CIN character indicates listing status in its encoded structure.

However, this should not be confused with confirmation of a company's current stock-exchange listing status.

For current status, a registry or exchange-data lookup would be needed.

### Risk 6: Industry classification

The five-digit CIN industry component represents an industry classification code.

A number being five digits long does not prove that it is an assigned, recognised industry code.

**Recommendation:** Decide whether the first version will check only its numeric structure or also validate it against a maintained NIC code reference.

### Risk 7: Unsupported or historical identifiers

Consider whether the application should support:

- Older company identifiers.
- Foreign company registration numbers (FCRN).
- Foreign LLP identifiers (FLLPIN).
- Changed or inactive CINs.
- Companies whose registration status has changed.

**Recommendation:** Initially support only standard Indian CINs and LLPINs, as explicitly requested. Treat other formats as unsupported rather than incorrectly classifying them.

---

## 6. Assumptions and essential questions

To keep development moving, I recommend the following default decisions.

| Topic | Proposed assumption |
|---|---|
| Validation type | Structural validation only |
| Input | One identifier per line |
| Identifier support | Indian CIN and LLPIN |
| Case sensitivity | Accept lowercase and normalise to uppercase |
| Whitespace | Trim unnecessary whitespace |
| Duplicate identifiers | Process each occurrence independently |
| CIN state | Decode using a maintained mapping |
| CIN year | Extract four-digit year and check plausible range |
| CIN company type | Decode recognised codes only |
| LLPIN state/year | Display Not encoded unless obtained from MCA |
| Results | One result per input |
| Data storage | No permanent storage |
| Backend | Not required initially |
| Export | CSV as an additional feature |

### Three decisions worth confirming

These are the only decisions that materially change the implementation scope.

{@body const [verification,setVerification] = DIL.useState("structural")}
{@body const [llp,setLlp] = DIL.useState("not_encoded")}
{@body const [exportResults,setExportResults] = DIL.useState("csv")}

**1. What type of validation do you expect?**
<radio-group direction="col" value={verification} onChange={setVerification}>
<radio value="structural">Structural validation only (recommended)</radio>
<radio value="live">Live MCA company/LLP verification</radio>
<radio value="both">Both structural and live verification</radio>
</radio-group>

---

**2. How should LLPIN state and incorporation year be handled?**
<radio-group direction="col" value={llp} onChange={setLlp}>
<radio value="not_encoded">Display Not encoded (recommended)</radio>
<radio value="mca">Retrieve from MCA master data</radio>
</radio-group>

---

**3. Should users be able to export results?**
<radio-group direction="col" value={exportResults} onChange={setExportResults}>
<radio value="csv">CSV export (recommended)</radio>
<radio value="excel">Excel export</radio>
<radio value="none">No export needed</radio>
</radio-group>
<button block onClick={=>GenUI.issueNewTurn("My CIN Checker implementation decisions are:\nValidation: "+verification+"\nLLPIN state/year: "+llp+"\nExport: "+exportResults+". Please use these decisions to prepare the detailed technical specification.")}>Confirm decisions</button>

---

## 7. Definition of a successful project

The application is ready for submission when a user can paste a batch containing CINs and LLPINs, click Validate, and receive a separate, understandable result for every identifier.

The result should:

1. Correctly identify the identifier type.
2. Detect structural errors.
3. Explain each detected error.
4. Extract all information supported by the identifier format.
5. Avoid presenting unavailable information as fact.
6. Work on desktop and mobile.
7. Produce consistent results for repeated test inputs.

**Final recommendation:** Prioritise validation accuracy over visual complexity. A beautiful CIN Checker that incorrectly identifies company types, states or LLPIN details is not a successful solution.

### Research references

- MCA Corporate Data Metadata – CIN structure.
- Ministry of Statistics – CIN structure and ownership codes.
- MCA21 Online Help – Company and LLP Master Data.
- MCA – Find LLPIN.
- ICSI – CIN structure reference.

Once these decisions are confirmed, the next logical step is to prepare the detailed technical specification and validation test-case document before writing any code.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>My CIN Checker implementation decisions are:<br>Validation: both<br>LLPIN state/year: mca<br>Export: none. Please use these decisions to prepare the detailed technical specification.</strong></p></td></tr></tbody></table>

# CIN Checker – Detailed Technical Specification

<badge color="success">Technical specification</badge>
<badge color="info">CIN + LLPIN</badge>
<badge color="warning">Live MCA verification required</badge>

**Project:** Indian CIN & LLPIN Bulk Checker
**Document purpose:** Define the application architecture, validation rules, data requirements, user interface, testing strategy and acceptance criteria before development begins.

## 1. Confirmed project decisions

The following decisions will govern the implementation.

| Decision | Confirmed requirement |
|---|---|
| Validation | Structural + live MCA verification |
| CIN support | Yes |
| LLPIN support | Yes |
| LLPIN state/year | Retrieve from MCA master data |
| Export | Not required |
| Input method | Multiple identifiers, one per line |
| Output | Individual validation results |
| Initial architecture | Web application with a validation service |

**Important distinction:** The application must maintain two separate validation outcomes:

1. Structural validation – does the identifier follow the recognised format?
2. MCA verification – can the identifier be matched to an official MCA record, and what does that record say?

An identifier can pass structural validation but fail registry verification. These outcomes must never be combined into a single ambiguous Valid/Invalid status.

---

## 2. Project scope

### 2.1 Included features

- Bulk CIN and LLPIN input.
- Automatic identifier classification.
- Structural validation.
- Detailed error reporting.
- CIN information extraction.
- LLPIN information retrieval from MCA.
- Live company/LLP record verification.
- Listing status for companies.
- State and incorporation year.
- Company type classification.
- Individual result cards or table rows.
- Batch summary.
- Loading, success, failure and retry states.

### 2.2 Excluded features

- CSV or Excel export.
- User registration and login.
- Permanent user-submitted identifier storage.
- Company financial analysis.
- Financial statement retrieval.
- Automated legal or compliance advice.
- Editing MCA registration records.

### 2.3 Scope boundary

The application is an identification and verification tool. It must not claim that an entity is legally active, compliant or trustworthy merely because its CIN or LLPIN exists in MCA records.

---

## 3. Critical technical finding: MCA integration

<badge color="danger">Architecture decision required</badge>

There is an important technical constraint with your decision to implement both structural and live verification.

The official MCA website provides a Company/LLP Master Data service. Users can search using CIN or LLPIN and retrieve master details. However, the public documentation reviewed does not establish a generally available, documented real-time REST API for third-party developers. [MCA21 Application](https://www.mca.gov.in/MCA21/dca/WebHelp/Help_MCA21_English.pdf#page=24), [Is there an official MCA API? Indian company data](https://datagalactica.com/blog/mca-company-data-api), [Company Master Data](https://data.gov.in/catalog/company-master-data)

This affects how the project should be built.

### 3.1 Available data sources

| Source | Type | Suitable for |
|---|---|---|
| MCA21 Master Data | Official portal | Individual company/LLP verification |
| India Open Government Data – Company Master Data | Official dataset/API catalogue | Company data lookup using published data |
| Commercial MCA-data providers | Third-party API | Programmatic verification, subject to licensing |

The government dataset catalogue describes company master data containing CIN, company name, status, class, category, date of registration and registered state. It is useful for company verification, but its update frequency must be checked before treating it as current. [Company Master Data](https://data.gov.in/catalog/company-master-data), [Data_Framework_Datasets for upload.xlsx](https://www.mcacdm.nic.in/docs/Data_Framework_Datasets_ocr-20261120.pdf#page=2)

MCA master-data services also support LLP lookup and provide information such as LLPIN, LLP name and incorporation details. [MCA21 Application](https://www.mca.gov.in/MCA21/dca/WebHelp/Help_MCA21_English.pdf#page=24), [How to View Company / LLP Master Data on MCA V3 – Step by Step Guide \| Learning Center](https://learn.cspratik.com/docs/technical-guide/mca-website/view-company-llp-master-data/)

### 3.2 Recommended integration strategy

Build the application with a replaceable data-provider layer.

**CIN Checker Frontend**

*Bulk input, results and user interactions*

<icon name="arrow-down" color="secondary" size="lg"/>

**Backend Validation Service**

*Input normalisation, structural validation and batch management*

<icon name="arrow-down" color="secondary" size="lg"/>

**Verification Provider Adapter**

*Common interface for different registry data sources*

<grid columns={2} gap={2}>
<grid-item>

**Official data**

*OGD company dataset and approved MCA access routes*

</grid-item>
<grid-item>

**External provider**

*Licensed company/LLP verification API, if selected*

</grid-item>
</grid>

The backend should never pretend that a dataset snapshot is a real-time MCA response.

**Implementation rule:** If live MCA access is unavailable, display `Live verification unavailable` and retain the structural validation result. Do not silently downgrade a failed live lookup into a successful verification.

---

## 4. System architecture

### 4.1 Recommended technology stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | HTML5, CSS3, JavaScript | User interface |
| Backend | Node.js + Express | API and validation orchestration |
| Validation | JavaScript modules | CIN and LLPIN rules |
| Registry integration | Provider adapter | MCA/OGD/licensed data |
| Testing | Vitest | Unit and integration testing |
| API testing | Postman | Backend endpoint testing |
| Version control | Git | Source management |

This is a small but extensible architecture. React is not necessary for the initial version.

### 4.2 Component architecture

The application should contain these logical components:

1. `InputManager` – accepts and separates identifiers.
2. `IdentifierClassifier` – identifies CIN, LLPIN or unsupported input.
3. `CINValidator` – validates CIN structure.
4. `LLPINValidator` – validates LLPIN structure.
5. `CINParser` – extracts CIN components.
6. `RegistryService` – retrieves registry records.
7. `ResultProcessor` – combines structural and registry outcomes.
8. `ResultsRenderer` – displays individual results.
9. `ErrorHandler` – handles validation and service failures.

### 4.3 Processing sequence

```mermaid
flowchart TD
    A["User pastes multiple identifiers"] --> B["Split by line"]
    B --> C["Normalise input"]
    C --> D["Classify identifier"]
    D --> E{"CIN or LLPIN?"}
    E -->|CIN| F["CIN structural validation"]
    E -->|LLPIN| G["LLPIN structural validation"]
    E -->|Neither| H["Unsupported format"]
    F --> I{"Structurally valid?"}
    G --> I
    I -->|No| J["Show exact errors"]
    I -->|Yes| K["Request registry verification"]
    K --> L{"Provider available?"}
    L -->|Yes| M["Retrieve MCA-backed record"]
    L -->|No| N["Verification unavailable"]
    M --> O["Match identifier and extract details"]
    N --> P["Show separate verification status"]
    O --> Q["Display final result"]
    P --> Q
    J --> Q
    H --> Q
```

---

## 5. Detailed functional specification

### 5.1 Input module

**Input component:** Multiline text area.

| Property | Specification |
|---|---|
| Input type | Multiline text |
| Input format | One identifier per line |
| CIN | 21 characters |
| LLPIN | 7 characters |
| Case handling | Convert lowercase to uppercase |
| Spaces | Trim leading/trailing whitespace |
| Empty lines | Ignore |
| Duplicates | Preserve separate input rows |
| Batch limit | Recommended initial limit: 100 entries |

Example input:

```text
U12345MH2020PTC123456
AAB-1234
L12345KA2019PLC123456
INVALID123
```

The examples are illustrative, not verified registration numbers.

**Acceptance criteria:**

- The user can paste all four lines.
- The application processes each independently.
- One invalid identifier does not interrupt the remaining batch.
- Duplicate inputs remain individually identifiable.

### 5.2 Identifier classification

The classifier must follow this decision sequence:

| Condition | Classification |
|---|---|
| Exactly 21 characters and compatible with CIN structure | CIN candidate |
| Exactly 7 alphanumeric characters, optionally accepting a documented presentation hyphen | LLPIN candidate |
| Anything else | Unsupported format |

Classification alone must not mean validation success.

The classifier should return:

- Original input.
- Normalised input.
- Detected type.
- Classification result.
- Reason for unsupported classification.

### 5.3 CIN structural validation

**Expected format:** 21 alphanumeric characters.

| Position | Expected data | Validation |
|---|---|---|
| 1 | L or U | Listing character |
| 2–6 | Five digits | Industry code |
| 7–8 | Two-letter code | Recognised state/UT mapping |
| 9–12 | Four digits | Plausible incorporation year |
| 13–15 | Three-letter code | Recognised company classification |
| 16–21 | Six digits | Registration number |

The broad structure is supported by government documentation describing the CIN components. [ASI Schedule](https://www.mospi.gov.in/sites/default/files/publication_reports/ASI/Instruction-Manual-2023-24.pdf#page=23), [<table id="e1">](https://www.mcacdm.nic.in/docs/metadata.pdf#page=2)

**Required error codes**

| Error code | Error message |
|---|---|
| CIN_LENGTH_INVALID | CIN must contain exactly 21 characters. |
| CIN_LISTING_INVALID | First character must be L or U. |
| CIN_INDUSTRY_INVALID | Industry code must contain five digits. |
| CIN_STATE_INVALID | State code is not recognised. |
| CIN_YEAR_INVALID | Incorporation year is invalid or outside the supported range. |
| CIN_TYPE_INVALID | Company classification code is not recognised. |
| CIN_REG_NUMBER_INVALID | Registration number must contain six digits. |

If multiple fields are invalid, return multiple errors.

**Extracted CIN result:**

| Output field | Source |
|---|---|
| Listing status | Character 1 |
| Industry code | Characters 2–6 |
| State | Characters 7–8 |
| Incorporation year | Characters 9–12 |
| Company type | Characters 13–15 |
| Registration number | Characters 16–21 |

The company-type mapping must be maintained as reference data, not scattered throughout the application.

### 5.4 LLPIN structural validation

**Expected format:** Seven alphanumeric characters, with optional hyphen handling according to the accepted input convention.

The application must not use CIN decoding rules for LLPIN.

| Check | Expected result |
|---|---|
| Character count | Seven after permitted normalisation |
| Character type | Alphanumeric |
| Entity classification | LLP |
| Structural format | Matches supported LLPIN convention |
| Registry match | Must be checked separately |

**Required error codes**

| Error code | Error message |
|---|---|
| LLPIN_LENGTH_INVALID | LLPIN must contain exactly seven characters. |
| LLPIN_CHAR_INVALID | LLPIN contains unsupported characters. |
| LLPIN_FORMAT_INVALID | LLPIN does not match the supported format. |

Do not extract state or year from arbitrary LLPIN character positions.

### 5.5 Live registry verification

This is the most important module because you selected both validation methods.

**Expected sequence:**

1. Receive structurally valid CIN/LLPIN.
2. Send it to the configured verification provider.
3. Retrieve the relevant registry record.
4. Confirm that the returned record's identifier exactly matches the submitted identifier.
5. Extract available information.
6. Record the data source and retrieval timestamp.
7. Return the verification result.

**Company information to retrieve**

| Field | Requirement |
|---|---|
| CIN | Required |
| Company name | Required if returned |
| Company status | Display if available |
| Company class | Display if available |
| Company category | Display if available |
| Listed status | Display if available |
| Date of incorporation | Required for live year confirmation |
| Registered state | Display if available |
| ROC | Display if available |

**LLP information to retrieve**

| Field | Requirement |
|---|---|
| LLPIN | Required |
| LLP name | Required if returned |
| LLP status | Display if available |
| Date of incorporation | Required for live year |
| Registered address | Display if available |
| ROC code | Display if available |
| State | Derive from verified registered address, not from an assumed LLPIN encoding |

MCA's help documentation confirms that company and LLP master data can be retrieved through its portal. The exact programmatic availability and field mapping must be confirmed with the selected provider. [MCA21 Application](https://www.mca.gov.in/MCA21/dca/WebHelp/Help_MCA21_English.pdf#page=24), [How to View Company / LLP Master Data on MCA V3 – Step by Step Guide \| Learning Center](https://learn.cspratik.com/docs/technical-guide/mca-website/view-company-llp-master-data/)

### 5.6 Structural and live result reconciliation

The application must keep the original decoded value and the registry-returned value separate.

For example:

| Field | Structural result | Registry result |
|---|---|---|
| Year | Decoded from CIN | Date of incorporation |
| State | Decoded from CIN | Registered-office state |
| Listing | L/U character | MCA listing field |
| Company type | CIN ownership code | MCA class/category |

If values disagree, display a discrepancy warning and preserve both values. Do not silently overwrite one with the other.

For LLPIN, registry data is the source of truth for incorporation date and registered-office state.

### 5.7 Result status model

Each record should have two independent status indicators.

**Structural status**

- Valid
- Invalid
- Unsupported

**Registry status**

- Verified
- Not found
- Unavailable
- Pending
- Provider error

A registry status of `Unavailable` must never be displayed as `Verified`.

---

## 6. Backend API specification

The frontend should communicate with the backend through a small set of endpoints.

### 6.1 Main endpoint

<badge color="success">POST</badge>
**/api/v1/validate**

*Submit multiple CINs and LLPINs for validation and registry verification.*

**Request example**
```json
{
"identifiers": [
"U12345MH2020PTC123456",
"AAB1234"
],
"verification": "live"
}
```
**Expected response structure**
```json
{
"batchId": "batch-example",
"total": 2,
"results": [
{
"input": "U12345MH2020PTC123456",
"type": "CIN",
"structuralStatus": "valid",
"registryStatus": "verified",
"listingStatus": "unlisted",
"state": "Maharashtra",
"incorporationYear": 2020,
"companyType": "Private Limited",
"errors": [],
"warnings": []
},
{
"input": "AAB1234",
"type": "LLPIN",
"structuralStatus": "valid",
"registryStatus": "unavailable",
"listingStatus": null,
"state": null,
"incorporationYear": null,
"companyType": null,
"errors": [],
"warnings": [
"Live registry verification unavailable."
]
}
]
}
```

*Illustrative API contract only. The sample data does not represent actual MCA records.*

### 6.2 Additional endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/v1/health` | Check application health |
| GET | `/api/v1/reference-data` | Retrieve supported codes |
| POST | `/api/v1/verify` | Verify an identifier against the registry provider |

### 6.3 API error handling

| HTTP status | Meaning |
|---|---|
| 200 | Batch processed, including individual failures |
| 400 | Invalid request structure |
| 413 | Batch exceeds permitted size |
| 429 | Rate limit exceeded |
| 500 | Internal server error |
| 502 | Registry provider failure |
| 503 | Verification service unavailable |
| 504 | Registry provider timeout |

Individual identifier errors should normally be returned within the batch response rather than causing the whole request to fail.

### 6.4 Registry provider interface

The backend must use a common provider contract so that the data source can be changed without rewriting the frontend.

Required provider operations:

- `verifyCompany(cin)`
- `verifyLLP(llpin)`
- `normaliseProviderResponse(response)`
- `checkIdentifierMatch(requestedId, returnedId)`

Each provider response should include:

- Source name.
- Retrieval timestamp.
- Source record identifier, if available.
- Verification outcome.
- Returned entity details.
- Data freshness or last-updated date, if provided.

Never put provider API credentials in frontend JavaScript.

---

## 7. User interface specification

### 7.1 Main page layout

<icon name="shield-check" color="#FFFFFF" size="xl"/>

**CIN Checker**

*Indian Company & LLP Verification*

<badge color="success">MCA enabled</badge>

**Verify Indian business identifiers**

Check CIN and LLPIN structure and retrieve available registry information.

**Enter identifiers**

One identifier per line

U12345MH2020PTC123456{"\n"}AAB1234{"\n"}L12345KA2019PLC123456

*Maximum 100 identifiers* | *3 entered*

Validate & Verify

<grid columns={3} gap={2}>
<grid-item>

**3**

*Total*

</grid-item>
<grid-item>

**2**

*Structurally valid*

</grid-item>
<grid-item>

**1**

*Invalid*

</grid-item>
</grid>

---

**Validation results**

**CIN – Example** | <badge color="success">Structurally valid</badge>

Unlisted · Maharashtra · 2020 · Private Limited

*Registry verification* | <badge color="success">Verified</badge>

**LLPIN – Example** | <badge color="warning">Pending verification</badge>

State and year will be populated from registry data.

**Invalid CIN – Example** | <badge color="danger">Invalid</badge>

CIN_LENGTH_INVALID: CIN must contain exactly 21 characters.

*Conceptual UI mock-up only; example values are not actual verification results.*

### 7.2 Design requirements

- Professional, clean interface.
- White or light-neutral background.
- Dark navy headings.
- Blue primary actions.
- Green for successful verification.
- Red for structural errors.
- Amber for warnings or unavailable verification.
- Consistent spacing and typography.
- Responsive result cards.
- No unnecessary animations.

### 7.3 Result card fields

**For CIN:**
- Identifier.
- Entity type.
- Structural validation status.
- Registry verification status.
- Listing status.
- State.
- Incorporation year.
- Company type.
- Industry code.
- Registration number.
- Company name and status, when available.
- Errors and discrepancies.

**For LLPIN:**
- Identifier.
- Entity type.
- Structural validation status.
- Registry verification status.
- LLP name.
- State from registry.
- Incorporation year from registry.
- LLP status.
- Registered address, if available.
- Errors and discrepancies.

### 7.4 Loading and feedback states

| Event | Interface response |
|---|---|
| Validation started | Show processing indicator |
| Structural check completed | Display structural status |
| MCA lookup underway | Show verification in progress |
| Verification successful | Show verified result |
| Identifier not found | Show not found |
| API unavailable | Show retry option |
| Partial batch failure | Preserve successful results |
| Empty submission | Show input instruction |

---

## 8. Security and privacy requirements

Because the application communicates with an external registry provider, security must be part of the initial design.

| ID | Requirement | Priority |
|---|---|---|
| SEC-01 | All external API calls must originate from the backend. | Critical |
| SEC-02 | Store API credentials in environment variables. | Critical |
| SEC-03 | Never expose API keys in browser source code. | Critical |
| SEC-04 | Use HTTPS in production. | Critical |
| SEC-05 | Validate and sanitise incoming requests. | High |
| SEC-06 | Implement rate limiting. | High |
| SEC-07 | Avoid permanently storing submitted identifiers. | High |
| SEC-08 | Do not bypass MCA CAPTCHA, authentication or access controls. | Critical |
| SEC-09 | Log provider errors without unnecessarily logging submitted identifiers. | High |

The application should also identify its data source and indicate when information was last retrieved.

---

## 9. Testing specification

Testing must cover both the validation engine and the registry integration.

### 9.1 CIN test cases

| Test ID | Input condition | Expected result |
|---|---|---|
| CIN-T01 | Correct 21-character structure | Structural validation passes |
| CIN-T02 | 20 characters | Length error |
| CIN-T03 | 22 characters | Length error |
| CIN-T04 | Invalid first character | Listing character error |
| CIN-T05 | Alphabetic industry code | Industry code error |
| CIN-T06 | Unsupported state code | State error |
| CIN-T07 | Invalid year | Year error |
| CIN-T08 | Unsupported company type | Company type error |
| CIN-T09 | Alphabetic registration number | Registration number error |
| CIN-T10 | Multiple incorrect components | All detectable errors returned |
| CIN-T11 | Lowercase CIN | Normalised and validated |
| CIN-T12 | Correct structure but absent registry record | Valid structure, not found |

### 9.2 LLPIN test cases

| Test ID | Input condition | Expected result |
|---|---|---|
| LLP-T01 | Seven valid-format characters | Structural validation passes |
| LLP-T02 | Six characters | Length error |
| LLP-T03 | Eight characters | Length error |
| LLP-T04 | Unsupported symbols | Character error |
| LLP-T05 | Lowercase LLPIN | Normalised and validated |
| LLP-T06 | Valid structure, record found | Verified |
| LLP-T07 | Valid structure, no record found | Not found |
| LLP-T08 | Registry service unavailable | Verification unavailable |
| LLP-T09 | Registry returns different LLPIN | Identifier mismatch warning |
| LLP-T10 | Registry record has missing address | State unavailable |

### 9.3 Bulk processing test cases

| Test ID | Scenario | Expected result |
|---|---|---|
| BULK-T01 | One CIN | One result |
| BULK-T02 | One LLPIN | One result |
| BULK-T03 | Mixed CIN and LLPIN | Independent processing |
| BULK-T04 | 100 identifiers | Batch processed within limits |
| BULK-T05 | Empty lines | Ignored |
| BULK-T06 | Duplicate identifiers | Separate results |
| BULK-T07 | One invalid identifier among valid inputs | Remaining inputs processed |
| BULK-T08 | Registry timeout during batch | Other results retained |
| BULK-T09 | More than 100 identifiers | Clear batch-limit error |
| BULK-T10 | Empty submission | Input guidance displayed |

### 9.4 Registry verification tests

These are particularly important:

- Confirm the registry returns the same CIN/LLPIN submitted.
- Confirm the company or LLP name is associated with the returned identifier.
- Verify the incorporation date.
- Verify registered-office state.
- Verify listing information when supplied.
- Compare decoded CIN information with registry information.
- Confirm discrepancies are reported.
- Confirm outdated data is identified as such.
- Confirm unavailable services are never marked as verified.

### 9.5 Performance targets

These are proposed engineering targets, not guaranteed provider response times.

| Operation | Target |
|---|---|
| Local structural validation | Under 500 ms for 100 entries |
| Initial page load | Under 3 seconds on a typical broadband connection |
| Backend request processing | Responsive without blocking the UI |
| Registry timeout | Configurable, initially 15 seconds per request |
| Batch size | 100 identifiers |
| UI responsiveness | No freezing during registry requests |

Registry verification time depends on the external provider. The application should use bounded concurrency rather than sending 100 simultaneous requests.

---

## 10. Final acceptance criteria

The project can be considered complete when all the following conditions are satisfied.

**Functional acceptance**

- [ ] User can paste multiple CINs and LLPINs.
- [ ] The system automatically classifies identifiers.
- [ ] Structural validation works independently for both types.
- [ ] Every detectable structural error is explained.
- [ ] CIN information is correctly extracted.
- [ ] LLPIN state and year come from registry information.
- [ ] Live verification is performed through the configured provider.
- [ ] Registry failures are distinguished from invalid identifiers.
- [ ] Registry mismatches are reported.
- [ ] Every identifier gets an independent result.

---

**Technical acceptance**

- [ ] Frontend and backend communicate correctly.
- [ ] API credentials are protected.
- [ ] Reference data is maintainable.
- [ ] External service failures are handled.
- [ ] No unauthorised MCA scraping or CAPTCHA bypass.
- [ ] Unit and integration tests pass.

---

**Presentation acceptance**

- [ ] Professional desktop design.
- [ ] Responsive mobile layout.
- [ ] Accessible input and results.
- [ ] Clear loading and error messages.
- [ ] No export functionality.
- [ ] README and screenshots completed.

---

## 11. Development schedule

For a small project, I recommend the following five-day development schedule, assuming the registry provider is available.

| Day | Work | Expected deliverable |
|---|---|---|
| Day 1 | Finalise format rules, mappings and registry provider | Technical foundation |
| Day 2 | Implement CIN/LLPIN validators and parsers | Working validation engine |
| Day 3 | Implement backend and registry integration | Working verification API |
| Day 4 | Build frontend and integrate results | Complete web application |
| Day 5 | Testing, debugging, responsive design and documentation | Submission-ready project |

**Schedule dependency:** If registry access requires commercial approval, API credentials or procurement, that must be completed before Day 3. Otherwise, use a mock provider during development and clearly label it as simulated.

---

## 12. Remaining decisions before coding

There is one important decision I cannot safely make on your behalf.

The official MCA portal supports manual master-data lookups, but I have not established a publicly documented, generally available real-time MCA API for this project. The official government company dataset is another option, but it is not equivalent to live verification. [MCA21 Application](https://www.mca.gov.in/MCA21/dca/WebHelp/Help_MCA21_English.pdf#page=24), [Is there an official MCA API? Indian company data](https://datagalactica.com/blog/mca-company-data-api), [Company Master Data](https://data.gov.in/catalog/company-master-data)

**Which registry integration should the project use?**

{@body const [provider,setProvider] = DIL.useState("commercial")}

<radio-group direction="col" value={provider} onChange={setProvider}>
<radio value="commercial">
**Commercial verification API (recommended for live bulk checking)**

      <caption>Use an established provider offering CIN and LLPIN lookups. Requires checking pricing, API documentation, field coverage and licensing.</caption>
    </radio>
    <radio value="ogd">
      **Official government open-data source**

      <caption>Use published MCA company master-data records. Verification will be based on the dataset's publication date, not guaranteed real-time status. LLP coverage must be separately confirmed.</caption>
    </radio>
    <radio value="hybrid">
      **Hybrid integration**

      <caption>Use official open data where available and a licensed provider for additional or fresher verification.</caption>
    </radio>
</radio-group>
<button block onClick={=>GenUI.issueNewTurn("For the CIN Checker registry integration, I choose: "+provider+". Please prepare the final implementation architecture and development task breakdown based on this choice.")}>Confirm registry approach</button>

**My recommendation:** Use the hybrid architecture if the budget permits. It gives you a clear path to official data, while allowing a commercial provider to supply programmatic verification where needed.

Once this decision is made, the technical specification is sufficiently detailed to turn into development tasks without prematurely committing to an unverified MCA endpoint.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>For the CIN Checker registry integration, I choose: ogd. Please prepare the final implementation architecture and development task breakdown based on this choice.</strong></p></td></tr></tbody></table>

# CIN Checker – Final Implementation Architecture & Development Task Breakdown

<badge color="success">Architecture selected</badge>
<badge color="info">OGD integration</badge>
<badge color="warning">Dataset-based verification</badge>

**Project:** Indian CIN & LLPIN Checker
**Implementation approach:** Frontend + Node.js backend + Official Open Government Data (OGD) integration.

Your decision to use OGD means the application will use published government datasets rather than depend on a commercial verification API.

There is one important adjustment to the original scope:

**The application will provide structural validation and OGD-backed verification, not guaranteed real-time MCA verification.** It must show the dataset's last available update date and distinguish a missing record from an invalid identifier.

## 1. Final implementation scope

| Feature | Final implementation |
|---|---|
| Bulk input | CINs and LLPINs, one per line |
| CIN validation | Local structural validation |
| LLPIN validation | Local structural validation |
| CIN verification | OGD company dataset lookup |
| LLPIN verification | Only if an official OGD LLP dataset is identified and usable |
| CIN state/year | Decode and cross-check against registry data |
| LLPIN state/year | Retrieve from verified registry record where available |
| Listing status | Decode CIN and cross-check available registry fields |
| Company type | Decode CIN and cross-check company class/category |
| Error reporting | Detailed field-level errors |
| Export | Not included |
| Permanent user-data storage | Not included |

### Important LLPIN limitation

Do not assume that the OGD company master-data dataset contains LLP records.

If a separate official LLP dataset is unavailable, the application must display:

- Structural validation: Valid or Invalid.
- Registry verification: Not available through the selected dataset.
- State: Not verified.
- Incorporation year: Not verified.

It must not present structural validation as proof of registration.

---

## 2. Verified OGD data sources and limitations

The research identifies the following important resources.

<icon name="database" color="success" size="xl"/>
**Company Master Data**
<badge color="success">Available</badge>

Ministry of Corporate Affairs · data.gov.in

Official resource: Company Master Data
- CIN
- Company name
- Company status
- Company class and category
- Date of registration
- Registered state
- ROC
- Listing status
- Industrial classification

The related RoC-wise resource states that its underlying data is up to 3 November 2023, despite a later catalogue update date. Treat the underlying record coverage and actual update date separately. [Registrars of Companies (RoC)-wise Company Master Data](https://data.gov.in/resource/registrars-companies-roc-wise-company-master-data), [Company Master Data](https://data.gov.in/datasets_webservices/datasets/603037492)

---

<icon name="database" color="warning" size="xl"/>
**LLP Master Dataset**
<badge color="warning">Access restricted</badge>

Official reference: MCA Data Framework – Dataset Inventory
The MCA dataset inventory identifies an LLP Master Dataset, but classifies it as CAT-3 restricted access. It is therefore not safe to assume that it is publicly available through OGD. [MCA Data Framework – Dataset Inventory](https://mcacdm.nic.in/docs/Data_Framework_Datasets_ocr-20261120.pdf#page=5), [CDM Data Sharing and Dissemination Framework](https://mcacdm.nic.in/docs/Data_Sharing_and_Dissemination_Framework.pdf#page=11)

### Final source-selection decision

| Data requirement | Selected source | Implementation |
|---|---|---|
| Company CIN lookup | OGD Company Master Data | Implement |
| Company name | OGD | Implement |
| Company status | OGD | Implement |
| Company class/category | OGD | Implement |
| Company listing status | OGD | Implement |
| Company registration date | OGD | Implement |
| Company registered state | OGD | Implement |
| LLPIN structural validation | Local rules | Implement |
| LLPIN registry verification | No confirmed public OGD source | Unavailable unless access is established |
| LLP name/state/year | LLP dataset, if access becomes available | Conditional |

**Important:** The MCA master-data portal itself supports looking up both companies and LLPs, but that does not mean its services are exposed as a public OGD API. [MCA21 Application](https://www.mca.gov.in/MCA21/dca/WebHelp/Help_MCA21_English.pdf#page=24), [CDM MCA \| Corporate Data Management Portal](https://www.mcacdm.nic.in/company-master-details)

---

## 3. Final architecture

The application will use a local structural validation engine and a separate OGD integration service.

<icon name="monitor" size="xl"/>
**Frontend – CIN Checker**

*Bulk input · Results · Batch summary*

<icon name="arrow-down" color="secondary"/>

*HTTP / JSON*

<icon name="server" size="xl"/>
**Node.js + Express Backend**

*Request validation · Batch orchestration · Error handling*

<icon name="arrow-down" color="secondary"/>

<grid columns={2} gap={2}>
<grid-item>

<icon name="shield-check" size="xl" color="success"/>
**Local validators**

*CIN parser and LLPIN parser*

</grid-item>
<grid-item>

<icon name="database" size="xl" color="success"/>
**OGD service**

*Company Master Data API*

</grid-item>
</grid>

<icon name="arrow-down" color="secondary"/>

<icon name="layers" size="xl"/>
**Result processor**

*Combines structural results and registry information*

<icon name="arrow-down" color="secondary"/>

**Final results displayed to user**

*Verified · Not found · Unavailable · Invalid*

### 3.1 Technology selection

| Layer | Selected technology |
|---|---|
| Frontend | HTML5 |
| Styling | CSS3 |
| Frontend logic | Vanilla JavaScript |
| Backend | Node.js |
| Backend framework | Express.js |
| OGD integration | data.gov.in API |
| Testing | Vitest |
| API testing | Postman |
| Version control | Git/GitHub |
| Deployment | Static frontend + Node.js hosting |

No database is required for the first version. The application can query OGD directly through the backend for each valid CIN.

## 4. OGD integration design

### 4.1 Data access

The backend will communicate with the OGD API:

**Official API platform**

<favicon url="https://www.data.gov.in/" size="24px"/>
[data.gov.in – Open Government Data](https://www.data.gov.in/)

**API resource**

[MCA Company Master Data catalogue](https://www.data.gov.in/catalog/company-master-data)

**API access**

[OGD API directory](https://www.data.gov.in/apis)

*Obtain an API key and confirm the active resource identifier and API schema before implementation.*

The OGD platform requires API-key-based access for its data API. The key must remain on the backend. [API Details](https://www.data.gov.in/apis/ec58dab7-d891-4abb-936e-d5d274a6ce9b), [MCA company master data (India)](https://documentation.cluedin.net/govern/rest-api-enricher-samples/mca-india)

**Important implementation precaution:** The catalogue's API link and resource identifiers must be checked against the current active dataset. Do not copy an old resource identifier from an outdated tutorial. Confirm the response schema, filtering and pagination with a live test before building the adapter.

### 4.2 CIN lookup process

For each structurally valid CIN:

1. Normalise the CIN.
2. Send an exact CIN filter to OGD.
3. Request one matching record.
4. Check that the returned CIN exactly matches the requested CIN.
5. Extract the available fields.
6. Compare decoded CIN information against the OGD record.
7. Return the result with the dataset freshness information.

The OGD integration should support exact identifier filtering and should not depend on company-name searches.

### 4.3 Data mapping

| OGD field | Application field |
|---|---|
| CIN | Identifier |
| CompanyName | Company name |
| CompanyStatus | Registry status |
| CompanyClass | Company class |
| CompanyCategory | Company category |
| CompanySubCategory | Company subcategory |
| CompanyRegistrationdate_date | Incorporation date |
| CompanyStateCode | Registered state code |
| CompanyROCcode | ROC |
| Listingstatus | Listing status |
| nic_code | Industry code |
| CompanyIndustrialClassification | Industry classification |
| Registered_Office_Address | Registered address |

The actual field names must be confirmed against the active API response before mapping. These are candidate field names, not a guarantee that every field is present in every response.

### 4.4 LLPIN lookup process

The LLPIN verification service will follow a separate workflow.

```mermaid
flowchart TD
    A["Receive LLPIN"] --> B["Validate LLPIN structure"]
    B --> C{"Structurally valid?"}
    C -->|No| D["Return structural errors"]
    C -->|Yes| E["Check OGD resource coverage"]
    E --> F{"LLPIN record available?"}
    F -->|Yes| G["Match exact LLPIN"]
    G --> H["Extract LLP name, state and date"]
    F -->|No| I["Registry verification unavailable"]
    H --> J["Return LLP result"]
    I --> J
    D --> J
```

There are two implementation possibilities:

- If the active public OGD company resource contains LLPIN records in a clearly identifiable field, verify them using exact matching and confirm the record type.
- Otherwise, do not claim LLP verification. Show the limitation and keep structural validation operational.

The restricted MCA LLP Master Dataset is not an acceptable public data source unless its access conditions change and the project obtains authorisation.

---

## 5. Backend folder architecture

Use a modular folder structure so each part can be developed and tested independently.

```text
cin-checker/
│
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   ├── app.js
│   │   ├── input-manager.js
│   │   ├── results-renderer.js
│   │   └── api-client.js
│   └── assets/
│
├── backend/
│   ├── server.js
│   ├── routes/
│   │   ├── validate.routes.js
│   │   └── health.routes.js
│   │
│   ├── controllers/
│   │   └── validate.controller.js
│   │
│   ├── validators/
│   │   ├── classifier.js
│   │   ├── cin.validator.js
│   │   └── llpin.validator.js
│   │
│   ├── parsers/
│   │   └── cin.parser.js
│   │
│   ├── services/
│   │   ├── validation.service.js
│   │   ├── registry.service.js
│   │   └── batch.service.js
│   │
│   ├── providers/
│   │   └── ogd.provider.js
│   │
│   ├── reference-data/
│   │   ├── states.json
│   │   ├── company-types.json
│   │   └── nic-codes.json
│   │
│   └── utils/
│       ├── error-handler.js
│       └── normaliser.js
│
├── tests/
│   ├── cin.test.js
│   ├── llpin.test.js
│   ├── parser.test.js
│   ├── ogd.test.js
│   └── batch.test.js
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

### Why this structure?

- CIN and LLPIN validation are independent.
- OGD integration can be replaced without changing the frontend.
- Reference codes can be updated without changing validation logic.
- Each module can be unit-tested.
- The project remains manageable without introducing a database or complex framework.

---

## 6. Development task breakdown

I recommend splitting development into 8 work packages.

**WP-01: OGD research and setup** | <badge color="danger">Critical dependency</badge>

**Tasks**
- Register for an OGD API key.
- Identify the active Company Master Data API resource.
- Confirm API request and response formats.
- Test exact CIN filtering.
- Inspect dataset fields.
- Establish data coverage and freshness.
- Test whether LLPIN records are present.
- Confirm applicable open-data licence and attribution requirements.

**Deliverable:** Working OGD API proof of concept.

---

**WP-02: CIN validation engine**

**Tasks**
- Implement CIN length validation.
- Implement character-position validation.
- Validate listing character.
- Validate state code.
- Validate incorporation year.
- Validate company type code.
- Validate registration number.
- Extract CIN components.
- Return multiple errors.

**Deliverable:** Independently testable CIN validator.

---

**WP-03: LLPIN validation engine**

**Tasks**
- Implement LLPIN input normalisation.
- Validate expected length.
- Validate permitted characters.
- Validate supported format.
- Classify the identifier as LLP.
- Return detailed errors.
- Prevent CIN-specific fields from appearing as LLP fields.

**Deliverable:** Independently testable LLPIN validator.

---

**WP-04: OGD integration backend**

**Tasks**
- Configure API key securely.
- Implement OGD HTTP client.
- Implement exact CIN lookup.
- Parse OGD response.
- Verify identifier matching.
- Map registry fields.
- Implement timeout and retry handling.
- Implement provider availability status.
- Implement dataset freshness reporting.
- Implement LLP coverage detection.

**Deliverable:** Working registry provider.

---

**WP-05: Backend integration**

**Tasks**
- Create Express server.
- Create validation endpoint.
- Connect classifier and validators.
- Connect OGD service.
- Implement batch processing.
- Combine structural and registry results.
- Add API error handling.
- Add request-size and batch limits.

**Deliverable:** Complete backend API.

---

**WP-06: Frontend development**

**Tasks**
- Create application layout.
- Add multiline input.
- Add Validate and Clear buttons.
- Add loading indicators.
- Display batch summary.
- Create CIN result cards.
- Create LLPIN result cards.
- Display errors and discrepancy warnings.
- Add registry source and freshness information.
- Implement responsive styling.

**Deliverable:** Complete user interface.

---

**WP-07: Integration testing**

**Tasks**
- Test individual CINs.
- Test individual LLPINs.
- Test mixed batches.
- Test invalid inputs.
- Test missing OGD records.
- Test OGD API failures.
- Test data mismatches.
- Test mobile responsiveness.
- Test accessibility.
- Test batch limits.

**Deliverable:** Test report and corrected application.

---

**WP-08: Deployment and documentation**

**Tasks**
- Prepare production environment.
- Configure environment variables.
- Deploy frontend and backend.
- Verify production API connectivity.
- Write README.
- Document OGD data limitations.
- Capture application screenshots.
- Prepare final submission.

**Deliverable:** Submission-ready CIN Checker.

## 7. Five-day execution schedule

Assuming one developer and timely access to the OGD API:

| Day | Development activities | Completion target |
|---|---|---|
| Day 1 | WP-01, CIN/LLPIN rules | OGD proof of concept and validator specifications |
| Day 2 | WP-02, WP-03 | Both structural validators working |
| Day 3 | WP-04, WP-05 | Backend and OGD CIN lookup working |
| Day 4 | WP-06 | Complete frontend |
| Day 5 | WP-07, WP-08 | Testing, fixes and submission |

**Schedule warning:** LLPIN live verification is conditional on identifying a publicly accessible OGD resource with suitable LLP records. It should not delay the CIN functionality.

## 8. Final API response contract

The frontend should receive consistent results regardless of whether an identifier is a CIN or LLPIN.

Example for a structurally valid CIN:

```json
{
  "identifier": "U12345MH2020PTC123456",
  "entityType": "COMPANY",
  "structuralValidation": {
    "status": "VALID",
    "errors": []
  },
  "registryVerification": {
    "status": "VERIFIED",
    "source": "OGD_MCA",
    "datasetUpdatedAt": "2026-10-13"
  },
  "details": {
    "companyName": "Example Company",
    "listingStatus": "UNLISTED",
    "state": "Maharashtra",
    "incorporationYear": 2020,
    "companyType": "Private",
    "companyStatus": "ACTIVE"
  },
  "warnings": []
}
```

Example for an LLPIN without a matching public dataset record:

```json
{
  "identifier": "AAB1234",
  "entityType": "LLP",
  "structuralValidation": {
    "status": "VALID",
    "errors": []
  },
  "registryVerification": {
    "status": "UNAVAILABLE",
    "source": "OGD_MCA"
  },
  "details": {
    "llpName": null,
    "state": null,
    "incorporationYear": null,
    "companyType": null,
    "listingStatus": null
  },
  "warnings": [
    "No publicly accessible LLP verification dataset is configured."
  ]
}
```

These are illustrative contracts, not actual OGD responses.

---

## 9. Project completion dashboard

Use this as the development tracking plan.

{@body const tasks = [{name:"OGD API key and resource verification",day:"Day 1"},{name:"OGD field mapping and freshness check",day:"Day 1"},{name:"CIN structural validator",day:"Day 2"},{name:"LLPIN structural validator",day:"Day 2"},{name:"CIN parser and reference mappings",day:"Day 2"},{name:"OGD provider implementation",day:"Day 3"},{name:"Express API and batch processing",day:"Day 3"},{name:"Frontend interface",day:"Day 4"},{name:"Result display and error handling",day:"Day 4"},{name:"CIN/LLPIN integration tests",day:"Day 5"},{name:"Responsive and accessibility tests",day:"Day 5"},{name:"Deployment and README",day:"Day 5"}]}
{@body const [completed,setCompleted] = DIL.useState([])}

**Implementation progress** | **{completed.length}/{tasks.length}**

{#each ["Day 1","Day 2","Day 3","Day 4","Day 5"] as day}

**{day}**
{#each tasks.filter(t=>t.day===day) as task}
- [ ] setCompleted(old=>v?[...old,task.name]:old.filter(x=>x!==task.name))}>{task.name} (state unavailable in export)
{/each}

{/each}
<button block color="secondary" variant="outline" onClick={=>setCompleted([])}>Reset progress</button>

## 10. Final implementation rules

Before development begins, establish these rules as non-negotiable:

1. **Never treat structural validity as registry verification.**
2. Never claim real-time verification from a periodically updated OGD dataset.
3. Never assume an LLPIN's state or year can be decoded from its characters.
4. Never claim LLP registry verification without a matching official record.
5. Never show a missing OGD record as proof that a company does not exist.
6. Never expose the OGD API key in frontend code.
7. Preserve the dataset's source and freshness information.
8. Report discrepancies between CIN-decoded values and registry values.

**Recommended final project name:** `CIN & LLPIN Checker – MCA Open Data Verification System`.

### Reference documentation

1. MCA Company Master Data – OGD
2. RoC-wise Company Master Data
3. MCA Dataset Access Classification
4. MCA Data Sharing Framework
5. MCA Master Data Services Help

**My final recommendation:** Start with WP-01, not the UI. Prove that OGD can return the required company fields using a real CIN, establish the data's actual coverage date, and determine whether LLP records are accessible. Once that proof of concept works, the remaining development can proceed with much lower integration risk.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>Now create the smallest maintainable project structure for the agreed architecture.</strong></p>&#10;<p style="margin:0 0 8px"><strong>Before writing files, list the files you intend to create and the responsibility of each. Keep validation logic separate from UI rendering and reference data. Avoid unnecessary dependencies.</strong></p>&#10;<p style="margin:0 0 8px"><strong>Then create the skeleton with:</strong></p>&#10;<ul>&#10;<li>a clear entry point;</li>&#10;<li>a responsive page structure;</li>&#10;<li>separate validation/decoding logic;</li>&#10;<li>separate reference mappings;</li>&#10;<li>styles in a dedicated file where appropriate;</li>&#10;<li>a README placeholder;</li>&#10;<li>a simple way to run the page locally.</li>&#10;</ul>&#10;<p style="margin:0 0 8px"><strong>Do not implement guessed CIN/LLPIN rules. Use the verified specification only. After creating the files, tell me the exact local command or steps to run the project and what I should see. Do not claim it works until it has been run or tested.</strong></p></td></tr></tbody></table>

# CIN Checker – Minimal Project Skeleton

I recommend starting with a **small vanilla JavaScript + Node.js project**. It will preserve the agreed architecture without introducing React, a database, or unnecessary packages.

The skeleton will establish the frontend, validation boundaries, reference-data boundaries and backend entry point. It will deliberately leave unverified CIN/LLPIN rules and OGD resource mappings unimplemented.

## 1. Files to be created

The initial project will contain 12 files:

| File | Responsibility |
|---|---|
| `package.json` | Project metadata and run scripts |
| `server.js` | Node.js application entry point and static file server |
| `public/index.html` | Main responsive page structure |
| `public/css/styles.css` | Dedicated visual styling and responsive layout |
| `public/js/app.js` | UI events and application orchestration |
| `public/js/api.js` | Frontend communication with backend |
| `src/classifier.js` | Identifier classification interface |
| `src/cin.js` | CIN validation and decoding interface |
| `src/llpin.js` | LLPIN validation interface |
| `src/reference-data.js` | State and company-type mapping interfaces |
| `src/registry.js` | OGD integration boundary |
| `README.md` | Setup, architecture and implementation notes |

### Architecture

```mermaid
flowchart TD
    A["public/index.html"] --> B["public/js/app.js"]
    B --> C["public/js/api.js"]
    C --> D["server.js"]
    D --> E["src/classifier.js"]
    E --> F["src/cin.js"]
    E --> G["src/llpin.js"]
    F --> H["src/reference-data.js"]
    D --> I["src/registry.js"]
    D --> J["JSON response"]
    J --> B
    B --> K["Results UI"]
```

**Design decisions:**

- Validation logic will not be placed in UI files.
- Reference mappings will not be embedded in validation functions.
- The frontend will not contain OGD credentials.
- No database will be introduced.
- No guessed validation rules will be added.
- OGD integration will remain an explicit placeholder until the active resource and API schema are verified.

## 2. Project created

<icon name="folder-check" color="success" size="2xl"/>

**cin-checker/**

*12 files · No third-party dependencies*

<badge color="success">Created</badge>

[Download CIN Checker project skeleton (ZIP)](sandbox:/mnt/data/cin-checker-skeleton.zip)

### File structure

```text
cin-checker/
├── package.json
├── server.js
├── README.md
│
├── public/
│   ├── index.html
│   ├── css/
│   │   └── styles.css
│   └── js/
│       ├── app.js
│       └── api.js
│
└── src/
    ├── classifier.js
    ├── cin.js
    ├── llpin.js
    ├── reference-data.js
    └── registry.js
```

## 3. What has been implemented

**Project skeleton** | <badge color="success">Created</badge>

- Responsive HTML page structure.
- Dedicated CSS stylesheet.
- Multiline identifier input.
- Clear button.
- Input line counter.
- Backend health endpoint.
- Frontend API communication module.
- Separate CIN and LLPIN modules.
- Separate reference mappings.
- Separate OGD integration boundary.
- README with setup instructions.

---

**Validation implementation** | <badge color="warning">Pending</badge>

- Verified CIN rules not yet implemented.
- Verified LLPIN rules not yet implemented.
- Reference mappings intentionally empty.
- OGD resource ID and field mappings not configured.

## 4. How to run locally on Windows 11

### Step 1 – Extract the ZIP

Extract `cin-checker-skeleton.zip` to a convenient location, for example:

```text
C:\Projects\cin-checker
```

### Step 2 – Open PowerShell

Navigate to the project:

```powershell
cd C:\Projects\cin-checker
```

### Step 3 – Check Node.js

```powershell
node --version
npm --version
```

Node.js 20 or newer is required.

### Step 4 – Start the application

```powershell
npm start
```

### Step 5 – Open your browser

<icon name="globe" color="success" size="lg"/>
**Local development URL**

**http://localhost:3000**
<button block onClick={=>GenUI.copy("http://localhost:3000")}>
<icon name="copy" size="xs"/> Copy URL
</button>

To stop the server, press `Ctrl + C` in PowerShell.

---

## 5. Verification performed

I ran the project in the available environment using Node.js 22.16.0.

**JavaScript syntax checks** | <badge color="success">Passed</badge>

**Homepage HTTP response** | <badge color="success">200 OK</badge>

**CSS delivery** | <badge color="success">200 OK</badge>

**Backend health endpoint** | <badge color="success">200 OK</badge>

**Validation placeholder** | <badge color="success">501 expected</badge>

This confirms the server starts, serves the page and stylesheet, and exposes the intended placeholder API. It does **not** establish that CIN/LLPIN validation or OGD verification works.

## 6. Next development task

I recommend implementing the project in this order:

1. Verify official CIN structural rules and reference mappings.
2. Implement `src/cin.js`.
3. Verify LLPIN structural rules and implement `src/llpin.js`.
4. Implement `src/classifier.js`.
5. Confirm the active OGD API resource and implement `src/registry.js`.
6. Connect the modules to the backend and frontend.

**Important:** Keep this skeleton as the foundation. Do not start putting validation rules directly into `app.js` or `server.js`; that would make the project harder to maintain as the rules and registry integration develop.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><ol>&#10;<li>Verify official CIN structural rules and reference mappings.</li>&#10;<li>Implement <code>src/cin.js</code>.</li>&#10;<li>Verify LLPIN structural rules and implement <code>src/llpin.js</code>.</li>&#10;<li>Implement <code>src/classifier.js</code>.</li>&#10;<li>Confirm the active OGD API resource and implement <code>src/registry.js</code>.</li>&#10;<li>Connect the modules to the backend and frontend.</li>&#10;</ol></td></tr></tbody></table>

I’ve confirmed two important boundaries before implementation:

- MCA’s CIN is a structured identifier, while MCA’s own master-data service is the authority for confirming whether a company record exists and what its current details are.
- The OGD Company Master Data resource is not proof of live status: its resource page explicitly notes that the underlying data is only up to **3 November 2023**, despite a later page-update date. The checker must show that limitation and must not label an OGD match as real-time verification. [Registrars of Companies (RoC)-wise Company Master Data](https://data.gov.in/resource/registrars-companies-roc-wise-company-master-data), [Company Master Data](https://data.gov.in/catalog/company-master-data), [MCA21 Application](https://www.mca.gov.in/MCA21/dca/WebHelp/Help_MCA21_English.pdf#page=24)

I’m checking the exact field schema and available API filtering next; I’ll keep LLPIN structural validation separate from registry lookup unless an official public LLP dataset can be confirmed.

The official CIN layout is now verified: `L/U` listing marker, five-digit NIC-2004 industry field, two-letter state code, four-digit incorporation year, three-letter ownership/type code, and six-digit RoC registration number. The MOSPI manual also lists **11** ownership codes, including `ULL`, `ULT`, `GAP`, `GAT`, and `NPL`—not just the commonly seen `PLC` and `PTC`. [ASI Schedule](https://www.mospi.gov.in/sites/default/files/publication_reports/ASI/Instruction-Manual-2023-24.pdf#page=23), [<table id="e1">](https://www.mcacdm.nic.in/docs/metadata.pdf#page=1)

For LLPIN, the Government of India’s NSWS guide illustrates `AAB-4321`. I’ve implemented that displayed shape, but I’m not treating it as a registry check or decoding state/year from it. [User Guide:](https://www.indianspices.com/hin/sites/default/files/User%20Guide-Common%20Registration%20Form.pdf#page=8), [# Format of Application Approval letter (Certificate of new Incorporation)](https://www.mca.gov.in/bin/ebook/dms/getdocument?actionType=open&doc=MjcxODA%3D&docCategory=Forms#page=1)

One part could not be confirmed to production standard: the official OGD pages expose the Company Master Data dataset and its fields, but the public API-details page I could access did not expose a verifiable active resource UUID or a sample response. An independent integration reports `4dbe5667-7b6b-41d7-82af-211562424d9a` as the RoC-wise resource, but I have deliberately **not hard-coded it as confirmed**. The adapter accepts `OGD_RESOURCE_ID` and requires you to confirm the UUID and schema in your OGD API console before enabling live calls. [Registrars of Companies (RoC)-wise Company Master Data](https://data.gov.in/resource/registrars-companies-roc-wise-company-master-data), [Company Master Data](https://www.data.gov.in/catalog/company-master-data), [mca-signal/docs/PROVIDERS.md at master · Rahul96A/mca-signal](https://github.com/Rahul96A/mca-signal/blob/master/docs/PROVIDERS.md)

MCA’s CDM data framework classifies the LLP Master Dataset as restricted access (CAT-3), so the application reports LLP registry lookup as unavailable rather than pretending the company dataset can verify LLPs. [Data_Framework_Datasets for upload.xlsx](https://www.mcacdm.nic.in/docs/Data_Framework_Datasets_ocr-20261120.pdf#page=5), [Data_Framework_Datasets for upload.xlsx](https://mcacdm.nic.in/docs/Data_Framework_Datasets_ocr-20261120.pdf#page=6)

## Updated CIN Checker project

<badge color="success">Implemented and locally tested</badge>

[Download the updated CIN & LLPIN Checker project](sandbox:/mnt/data/cin-checker-project.zip)

### What has been implemented

| Task | Result |
|---|---|
| CIN structural rules | Implemented 21-character validation and decoding |
| CIN reference mappings | Added 11 documented company-type codes and a limited state-code mapping |
| `src/cin.js` | Implemented validation, normalization, decoding and warnings |
| `src/llpin.js` | Implemented the `AAA-0000` format check |
| `src/classifier.js` | Separates CIN, LLPIN and unrecognized inputs |
| `src/registry.js` | Implemented configurable OGD exact-match lookup for CIN; LLP lookup explicitly unavailable |
| Backend and frontend | Connected validation, API responses and result rendering |

**Important limitations retained deliberately:**

- The full NIC-2004 code descriptions are not bundled. The five-digit field is checked for format, not confirmed against a complete NIC reference table.
- Only four state labels are included from official examples. Other codes generate warnings rather than being rejected.
- Company-type descriptions include all 11 codes listed in the MOSPI manual. [ASI Schedule](https://www.mospi.gov.in/sites/default/files/publication_reports/ASI/Instruction-Manual-2023-24.pdf#page=23), [<table id="e1">](https://www.mcacdm.nic.in/docs/metadata.pdf#page=1)
- The LLPIN pattern follows the government NSWS guide's example, `AAB-4321`. It is a format check, not proof of MCA allotment. [User Guide:](https://www.indianspices.com/hin/sites/default/files/User%20Guide-Common%20Registration%20Form.pdf#page=8)

### OGD integration status

The company lookup adapter is implemented, but it is **not enabled by default**. The active resource UUID and exact API schema still need confirmation in your OGD API console. The candidate UUID is documented in `src/registry.js` and `README.md`.

The OGD resource page also says its data covers records up to **3 November 2023**. Therefore, a match is reported as a snapshot match, not live MCA verification. [Registrars of Companies (RoC)-wise Company Master Data](https://data.gov.in/resource/registrars-companies-roc-wise-company-master-data), [mca-signal/docs/PROVIDERS.md at master · Rahul96A/mca-signal](https://github.com/Rahul96A/mca-signal/blob/master/docs/PROVIDERS.md)

### Test results

<badge color="success">11 of 11 tests passed</badge>

I also ran local HTTP checks:

- Homepage: HTTP 200
- CSS: HTTP 200
- Health endpoint: HTTP 200
- Batch validation API: returned the expected results for CIN, LLPIN and unrecognized input
- OGD lookup without credentials: correctly reports `NOT_CONFIGURED`

The OGD service itself has **not** been tested against a live account or API key.

### Run it on Windows 11

1. Extract the ZIP file.
2. Open PowerShell inside the extracted `cin-checker` folder.
3. Run:

```powershell
node --version
npm test
npm start
```

4. Open:

`http://localhost:3000`

To enable OGD after confirming your resource UUID, set these environment variables before starting:

```powershell
$env:OGD_API_KEY = "YOUR_API_KEY"
$env:OGD_RESOURCE_ID = "YOUR_CONFIRMED_RESOURCE_UUID"
npm start
```

**What you should see:** a responsive checker where you can paste multiple CINs and LLPINs, validate their formats, decode CIN components, and see registry results separately.

The project is now a working local structural checker. The remaining external dependency is confirming and testing the live OGD resource before enabling registry lookups.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>Fix the external dependency</strong></p></td></tr></tbody></table>

<badge color="success">Resource configuration fixed</badge>

I updated the project so you no longer need to manually find or configure the OGD resource UUID.

**[Download the updated CIN Checker project](sandbox:/mnt/data/cin-checker-updated.zip)**

### What I fixed

The adapter now uses the RoC-wise MCA Company Master Data resource:

`4dbe5667-7b6b-41d7-82af-211562424d9a`

It uses the documented exact CIN filter, `filters[CIN]`, and maps the published company fields. The resource UUID and request format are corroborated by an integration reference for this specific dataset; the official OGD catalogue confirms the RoC-wise resource and its API availability. [Registrars of Companies (RoC)-wise Company Master Data](https://data.gov.in/resource/registrars-companies-roc-wise-company-master-data), [Company Master Data](https://data.gov.in/datasets_webservices/datasets/603037492), [MCA company master data (India)](https://documentation.cluedin.net/govern/rest-api-enricher-samples/mca-india)

Other improvements:
- API key remains server-side.
- Authentication failures are distinguished from network failures.
- Unexpected API response formats are reported as schema errors.
- Exact matches and missing snapshot records have separate statuses.
- Added `npm run check:ogd` to test the actual external connection.

### One remaining requirement: your API key

The resource configuration is fixed, but data.gov.in still requires an API key. I cannot create or retrieve a key from your account, and I couldn't test the live endpoint from this environment because outbound DNS/network access is unavailable.

### Test it on Windows

In PowerShell, from the extracted project folder:

```powershell
$env:OGD_API_KEY = "YOUR_DATA_GOV_IN_API_KEY"

npm run check:ogd
```

If the connection succeeds, you should see either `MATCH_IN_SNAPSHOT` or `NOT_FOUND_IN_SNAPSHOT`. Both indicate that the API responded; the latter does not mean the CIN is invalid.

Then start the application:

```powershell
npm start
```

Open `http://localhost:3000`.

### Verification performed

<badge color="success">13/13 tests passed</badge>

- JavaScript syntax checks passed.
- Local health endpoint returned HTTP 200.
- Validation API returned HTTP 200.
- OGD resource configuration was checked.
- Authentication and schema-error handling tests passed.
- ZIP archive integrity verified.

**Important:** OGD's published data coverage is stated as up to 3 November 2023, so this remains a historical snapshot lookup, not live MCA verification. [Registrars of Companies (RoC)-wise Company Master Data](https://data.gov.in/resource/registrars-companies-roc-wise-company-master-data)

The next step is to run `npm run check:ogd` with your own API key. Do not paste the key into this chat.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>When i check llpin it returns &quot;</strong></p>&#10;<h4>Registry: NOT AVAILABLE</h4>&#10;<p style="margin:0 0 8px"><strong>No public OGD LLP master-data API is confirmed. MCA CDM classifies the LLP Master Dataset as Restricted Access (CAT-3). Use MCA portal master-data services for authoritative LLP verification.</strong></p>&#10;<p style="margin:0 0 8px"><strong>&quot;</strong></p></td></tr></tbody></table>

I found a better official route, so the current message is too broad.

**The LLP bulk dataset is CAT-3 restricted, but MCA does provide an interactive LLP Master Data search on its Corporate Data Management portal.** The portal has separate Company and LLP Master Data sections. It uses an interactive form and CAPTCHA, so it cannot honestly be treated as an open, CAPTCHA-free API. [CDM MCA \| Corporate Data Management Portal](https://mcacdm.nic.in/company-master-details), [Data_Framework_Datasets for upload.xlsx](https://mcacdm.nic.in/docs/Data_Framework_Datasets_ocr-20261120.pdf#page=2), [Data_Framework_Datasets for upload.xlsx](https://mcacdm.nic.in/docs/Data_Framework_Datasets_ocr-20261120.pdf#page=6)

I’m correcting the checker to distinguish those two things: it will still validate the LLPIN locally, but it will also give you a direct route to verify the LLP on MCA’s official portal.

<badge color="success">Updated and tested</badge>

[Download the corrected CIN Checker project](sandbox:/mnt/data/cin-checker-mca-llpin-link-fix.zip)

### What changes when you check an LLPIN?

For example, enter `AAB-4321`.

The result now shows:

- **Structure:** Valid
- **Registry:** Manual verification required
- **Official verification:** A clickable **Open MCA LLP Master Data** link
- **Instructions:** Enter the LLPIN in the MCA portal's LLP Master Data section, complete the CAPTCHA if prompted, and compare the returned details.

Official portal: [MCA Corporate Data Management – Company/LLP Master Data](https://mcacdm.nic.in/company-master-details). [CDM MCA \| Corporate Data Management Portal](https://mcacdm.nic.in/company-master-details)

### Why not automatic verification?

MCA's bulk LLP dataset remains restricted. The interactive portal is available, but its CAPTCHA-based workflow is not a public API. I won't bypass that security control or claim an LLP has been verified without receiving an official result.

### Tests

- 13/13 automated tests passed.
- Backend health endpoint returned HTTP 200.
- LLPIN validation returned the expected manual-verification status and official portal link.
- ZIP integrity verified.

### Install the update

1. Extract the new ZIP, replacing the old project folder.
2. Open PowerShell inside the `cin-checker` folder.
3. Run:

```powershell
npm test
npm start
```

4. Open `http://localhost:3000`.

**The LLPIN workflow now provides a direct official verification route instead of leaving you with a dead-end “NOT AVAILABLE” message.**

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>when i paste in a list of CINs and LLPINs, one per line, and i would like to get back what each one means:<br>    • Valid or not (and if not, exactly what is wrong)<br>    • Company name or LLP name<br>    • Listed or unlisted<br>    • State<br>    • Year of incorporation<br>    • Company type (public, private, one-person company, government company, …)</strong></p></td></tr></tbody></table>

Yes. The checker should work as a **bulk CIN/LLPIN decoder**: paste one identifier per line, and receive one result per identifier in the same order.

One important distinction: a CIN contains encoded information about listing status, state, incorporation year and company type. An LLPIN does not encode those details, so the checker must retrieve them from an official registry record rather than guess them. Company and LLP names also need registry lookup; a structurally valid identifier alone does not prove that it belongs to an existing entity.

I’ve updated the project’s results screen to show these fields more clearly.

### What each result will contain

| Requested information | CIN | LLPIN |
|---|---|---|
| Valid or invalid | Yes, with exact format errors | Yes, with exact format errors |
| Company / LLP name | If found in OGD registry data | Requires MCA portal verification |
| Listed / unlisted | Decoded from CIN | Not applicable |
| State | Decoded from CIN | Requires registry lookup |
| Incorporation year | Decoded from CIN | Requires registry lookup |
| Company type | Decoded from CIN | Identified as LLP |

**Important limitations:**
- Company names and additional registry details depend on an exact match in the available OGD dataset, whose underlying data coverage is up to 3 November 2023.
- LLPIN details cannot currently be retrieved automatically through the public bulk dataset. The result provides the official MCA verification route.
- Unknown CIN codes will be flagged rather than assigned guessed descriptions.

<badge color="success">13/13 tests passed</badge>

[Download the updated CIN and LLPIN Checker](sandbox:/mnt/data/cin-checker-bulk-decoder.zip)

Replace your previous project folder with this version, then run:

```powershell
npm test
npm start
```

Open `http://localhost:3000` in your browser.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>Try with recent dataset</strong></p></td></tr></tbody></table>

I’ll check whether MCA or data.gov.in has published a newer **official Company Master Data dataset** than the November 2023 snapshot, and whether there is a usable recent LLP dataset too. I’ll only label records with the dataset’s actual coverage date, so the checker won’t mistake an old snapshot for live MCA verification.

I found a newer official catalogue update, but there’s an important catch: the MCA RoC-wise Company Master Data resource is marked updated on **13 October 2026**, while its published note still says the underlying records are only current through **3 November 2023**. A recent catalogue timestamp does not mean recent company records. [Registrars of Companies (RoC)-wise Company Master Data](https://data.gov.in/resource/registrars-companies-roc-wise-company-master-data), [Company Master Data](https://data.gov.in/datasets_webservices/datasets/603037492)

The MCA portal does expose separate Company and LLP Master Data search sections, but its LLP bulk dataset remains classified as restricted access. [CDM MCA \| Corporate Data Management Portal](https://mcacdm.nic.in/company-master-details), [Data_Framework_Datasets for upload.xlsx](https://www.mcacdm.nic.in/docs/Data_Framework_Datasets_ocr-20261120.pdf#page=5)

### What I found

- **Company records:** MCA's newer CDM data framework lists a Company Master Dataset with approximately **5,825,126 records**, classified as Open Access (CAT-1). [Data_Framework_Datasets for upload.xlsx](https://www.mcacdm.nic.in/docs/Data_Framework_Datasets_ocr-20261120.pdf#page=5), [Data_Framework_Datasets for upload.xlsx](https://mcacdm.nic.in/docs/Data_Framework_Datasets_ocr-20261120.pdf#page=2)
- **OGD API:** The existing RoC-wise resource shows a catalogue update date of 13 October 2026, but its resource note still states coverage only through 3 November 2023. [Registrars of Companies (RoC)-wise Company Master Data](https://data.gov.in/resource/registrars-companies-roc-wise-company-master-data), [Company Master Data](https://data.gov.in/datasets_webservices/datasets/603037492)
- **LLP records:** The MCA LLP Master Dataset remains CAT-3 restricted. [Data_Framework_Datasets for upload.xlsx](https://www.mcacdm.nic.in/docs/Data_Framework_Datasets_ocr-20261120.pdf#page=5), [Data_Framework_Datasets for upload.xlsx](https://www.mcacdm.nic.in/docs/Data_Framework_Datasets_ocr-20261120.pdf#page=6)

### Updated project

[Download the updated CIN Checker](sandbox:/mnt/data/cin-checker-recent-catalogue-update.zip)

I updated the project to display the catalogue update date separately from the stated record coverage date. **I have not claimed that it now contains 5.8 million recent records**: I could not verify a direct public download/API for that full MCA dataset, and I could not test a live OGD API response without your API key. All 14 tests pass.

**Next step:** Open the [official MCA data portal](https://mcacdm.nic.in/company-master-details), use Company Master Data and its export facility, and share the downloaded dataset here. I can then integrate the actual file into the checker so it can return company names, listing status, state, incorporation date and company type from that dataset rather than relying on the older snapshot.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong>OGD_API_KEY = &quot;579b464db66ec23bdd000001972db758630d4acc57ca9c9fd0583310&quot;</strong></p></td></tr></tbody></table>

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

---

If you want, I can:

- Test OGD API integration locally
- Explain CIN and LLPIN validation process
- Describe next steps after OGD test
