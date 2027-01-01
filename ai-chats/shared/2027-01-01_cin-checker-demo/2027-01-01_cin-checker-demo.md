# CIN Checker Demo

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><h2>&#x20;The video: show us your CIN checker project, as you would in a live interview</h2>&#10;<p style="margin:0 0 8px"><strong>Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.</strong></p>&#10;<p style="margin:0 0 8px"><strong>We’d like to hear the story of your project:</strong></p>&#10;<ul>&#10;<li><strong>What you 	built.</strong> Open the page and use it, the way a customer 	would.</li>&#10;</ul>&#10;<ul>&#10;<li><strong>How the 	parts connect.</strong> Trace one example from input to result. 	What could go wrong and how would you check it? You can use AI 	throughout. You don’t need to write or explain individual lines of 	code.</li>&#10;<li><strong>The 	decisions you made.</strong> What did you choose, and why? What 	did you decide against?</li>&#10;<li><strong>How you 	steered the AI.</strong> What did you ask for, and where did you 	have to change its direction?</li>&#10;<li><strong>What the 	AI got wrong.</strong> Show us a real example.</li>&#10;<li><strong>How you 	fixed it.</strong> How did you notice, and what did you do?</li>&#10;</ul>&#10;<p style="margin:0 0 8px"><strong><strong>Talk to us, don’t read to us.</strong> In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.</strong></p></td></tr></tbody></table>

This is essentially a **live technical interview disguised as a 5-minute project demonstration**.

They are not expecting a perfect presentation or a sophisticated application. They want evidence that you:
1. Understand what you built.
2. Can demonstrate that it works.
3. Understand how the different components interact.
4. Can make sensible technical decisions.
5. Know that AI makes mistakes and can independently identify and correct them.

The most important thing is to demonstrate **ownership of the project**, rather than simply showing that AI generated an application.

## Recommended 5-minute demonstration structure

Use these as prompts, not as a speech to memorise.

*Illustration unavailable: web application dashboard form input clean modern interface screenshot*

**1. Introduction and what you built**

      <badge color="info">0:00–0:45</badge>
      - What problem does the CIN Checker solve?
      - Who would use it?
      - What information can someone enter?
      - What results does it return?
    </box>

---

*Illustration unavailable: business registration number validation web application results table interface*

**2. Live demonstration**

      <badge color="info">0:45–2:00</badge>
      - Open the actual deployed application.
      - Paste a few CINs and LLPINs.
      - Show valid and invalid results.
      - Explain what the results mean.
      - Show how errors are communicated.
    </box>

---

*Illustration unavailable: software application data flow architecture diagram input processing output*

**3. How the components connect**

      <badge color="info">2:00–3:00</badge>
      Explain one CIN from beginning to end:
      - User enters the CIN.
      - Application validates its structure.
      - Application checks the relevant company dataset.
      - Information is retrieved and processed.
      - Result is displayed to the user.

      Explain what happens if the CIN is malformed or the data is unavailable.
    </box>

---

*Illustration unavailable: software developer reviewing application code on laptop*

**4. Your decisions and AI involvement**

      <badge color="info">3:00–4:00</badge>
      - Why did you choose this approach?
      - What alternatives did you consider?
      - What did you ask AI to build?
      - Where did you correct or redirect AI?
    </box>

---

*Illustration unavailable: software debugging developer testing application laptop screen*

**5. AI mistake and your correction**

      <badge color="info">4:00–5:00</badge>
      - Show one genuine mistake made by AI.
      - Explain how you discovered it.
      - Show what you changed.
      - Demonstrate that the corrected behaviour works.
    </box>

## The most important part: the AI mistake

I would give this particular requirement special attention.

They specifically want to know whether you can distinguish between AI-generated output and something you have actually verified.

For your CIN Checker, consider looking through your development history for a genuine example involving:

- Incorrect assumptions about the MCA company data.
- Incorrect handling of CIN or LLPIN validation.
- Incorrect interpretation of listed versus unlisted companies.
- An API or dataset integration that did not work as expected.
- AI producing results that looked correct but were not supported by the source data.

Do not invent a mistake just to satisfy this requirement.

A good demonstration would show:

**AI's original approach → What you noticed was wrong → Your correction → The successful retest.**

## Before recording: practical checklist

- [ ] Application opens from its public URL.
- [ ] Test the application in a private browser window.
- [ ] Prepare 3–5 real test CINs/LLPINs.
- [ ] Include at least one invalid input.
- [ ] Know what each expected result should be.
- [ ] Have one genuine AI mistake ready to demonstrate.
- [ ] Have the relevant correction or evidence ready.
- [ ] Ensure no API keys, passwords or private information are visible.
- [ ] Turn on your camera and share your screen.
- [ ] Keep the demonstration under five minutes if possible.

## My recommendation

Don't spend too much time explaining the code. Spend more time showing that you understand the application and can test its behaviour.

The interviewers are effectively asking:

**"If we gave you AI tools and a problem, could you build something useful, recognise when the AI was wrong, and take responsibility for the final result?"**

That is what your demonstration needs to establish.

One thing I can help with next is reviewing your actual CIN Checker and identifying the strongest genuine AI mistake, the best test examples, and the technical decisions worth showing, without writing a speech for you.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><p style="margin:0 0 8px"><strong><em>Attachment: <a href="files/001-cin-checker-render-ready%281%29.zip">cin-checker-render-ready(1).zip</a></em></strong></p></td></tr></tbody></table>

I've inspected your uploaded `cin-checker-render-ready(1).zip`, including the frontend, backend, validation logic, registry integration, README and automated tests.

**The project is in good shape for your interview demonstration.** There are also a few important things you should understand before recording.

## 1. What I verified

**Automated tests** | <badge color="success">Passed</badge>

**21 / 21**
All 21 automated tests passed using Node.js 22.

---

**Local server startup** | <badge color="success">Passed</badge>

**Homepage loading** | <badge color="success">Passed</badge>

**JavaScript and CSS serving** | <badge color="success">Passed</badge>

**Validation API** | <badge color="success">Passed</badge>

**Live OGD registry connection** | <badge color="warning">Not verified</badge>

There is no separate frontend build process. This is a dependency-free Node.js application.

## 2. Understand your application architecture

This is the actual flow implemented in your project:

Relative throughput: 100%
**User interface**

    `public/index.html` and `public/js/app.js`

    <caption>Accepts multiple CINs and LLPINs</caption>

<icon name="arrow-down" color="secondary" size="lg"/>
Relative throughput: 100%
**Backend API**

    `server.js`

    <caption>Receives the batch and applies request limits</caption>

<icon name="arrow-down" color="secondary" size="lg"/>
Relative throughput: 100%
**Classification and validation**

    `classifier.js`, `cin.js`, `llpin.js`

    <caption>Identifies the type and checks its structure</caption>

<icon name="arrow-down" color="secondary" size="lg"/>
Relative throughput: 100%
**Batch processing and registry**

    `batch.js`, `registry.js`

    <caption>Queries OGD where configured; provides MCA fallback for LLPIN</caption>

<icon name="arrow-down" color="secondary" size="lg"/>
Relative throughput: 100%
**Results displayed**

    <caption>Structural validity, decoded information, registry information and warnings</caption>

## 3. A particularly good example to demonstrate

Use this three-line example:

```text
L27100MH1907PLC000260
ABC-12
AAB-4321
```

It demonstrates three different situations:

| Input | Expected behaviour |
|---|---|
| L27100MH1907PLC000260 | Structurally valid CIN; decodes to listed, Maharashtra, 1907, PLC |
| ABC-12 | Invalid LLPIN; explains the expected format |
| AAB-4321 | Structurally valid LLPIN; registry lookup attempted if configured |

This is a stronger demonstration than entering three valid CINs because it shows that your application handles different situations independently.

## 4. Your strongest engineering decisions

These are genuine decisions visible in the source code.

| Decision | Why it matters |
|---|---|
| Separate structural validation from registry lookup | A valid-looking identifier is not automatically registered. |
| Process each line independently | One malformed entry does not stop the batch. |
| Preserve duplicate entries | Users can see their original input while avoiding repeated registry requests. |
| Keep API keys on the backend | Credentials are not exposed in browser JavaScript. |
| Avoid inventing missing company information | Unknown reference codes produce warnings. |
| Provide an MCA fallback for LLPIN | An OGD no-match does not establish that an LLP does not exist. |

These are worth discussing in the interview.

## 5. An important limitation you must explain

<badge color="warning">Important</badge>

Your project does not have a fully verified live MCA database connection.

The CIN lookup uses an OGD snapshot. Your README distinguishes the catalogue update date from the stated underlying data coverage.

The LLP lookup is experimental because the configured resource is documented as Company Master Data. If an exact LLP match is unavailable, the application directs the user to the official MCA portal.

Also, the local tests use simulated API responses. Passing all 21 tests does not establish that the live API is working.

**Do not tell the interviewers that every valid CIN or LLPIN returns its official registered name.** Explain the distinction between structural validation and registry verification.

## 6. Finding your genuine AI mistake

One thing I cannot establish from this ZIP is which mistake was actually made by AI during development. The project contains the finished implementation, not the development conversation.

I would not invent an example.

Look through your development conversations for an occasion when AI:
- Assumed an API resource contained data it did not contain.
- Misinterpreted a CIN or LLPIN format.
- Produced an incorrect company-data lookup.
- Made an assumption about dataset freshness.

That would be a particularly useful example because it connects directly to your project's actual technical challenges.

## 7. What I recommend fixing or checking before recording

1. Configure the OGD API key on your deployment host and verify the live endpoint independently.
2. Prepare the three-line demonstration above.
3. Have a real OGD match available if possible, so you can demonstrate company-name retrieval.
4. Be prepared to explain that the state-code reference mapping is deliberately partial.
5. If the API key you shared in an earlier project conversation is still active, revoke it and generate a replacement.

---

## My overall assessment

<badge color="success">Ready for a recorded demonstration, subject to live API verification</badge>

Your strongest interview story is not that you built a CIN validation form.

It is that you built a system which distinguishes:

- Whether an identifier has the correct format.
- What information can be decoded from its structure.
- Whether an exact registry record can actually be retrieved.
- When the available data is insufficient to make a claim.

**That distinction demonstrates good engineering judgement.**

I would make the next step a rehearsal using the actual application, rather than spending more time changing the interface.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><ul>&#10;<li>explain one design or architecture decision and an alternative I did not choose;</li>&#10;</ul></td></tr></tbody></table>

A strong example from your CIN Checker is your decision to **separate identifier validation from registry lookup**, rather than treating them as one operation.

### 1. Design decision I made

I designed the application to perform two separate checks:

- **Structural validation:** Does the CIN or LLPIN follow the expected format? Can we decode its components?
- **Registry lookup:** Can we find an exact matching record in the available company database?

For example, a CIN can have the correct 21-character structure but still not have a matching company record in the available dataset.

I wanted the application to distinguish these situations rather than incorrectly telling the user that every correctly formatted CIN represents a registered company.

### 2. Alternative I did not choose

One alternative was to make a single database lookup responsible for everything.

The application would send the identifier to the database and simply display either the company information or an invalid result.

I decided against this because:

- A database might not contain every valid company.
- The dataset might be outdated.
- An API failure could be confused with an invalid CIN.
- Users would not receive useful structural feedback when a registry record was unavailable.

### 3. Why I chose my approach

By separating these operations, I can tell the user whether the identifier is structurally valid, whether its information can be decoded, and whether a matching registry record was found.

It also makes the application easier to test because I can test the validation logic independently of the external API.

### 4. Show this in your application

Use these two examples:

| Input | What to demonstrate |
|---|---|
| `L17110MH1973PLC019786` | A structurally valid CIN with decoded information and a registry lookup attempt. |
| `ABC-12` | An invalid LLPIN with a clear structural error. |

**Your key takeaway for the interview:**

You chose not to equate a failed database lookup with an invalid identifier. You separated what your application can prove from what the external data source can confirm.

This is a genuine architectural decision reflected in your `cin.js`, `llpin.js`, `batch.js` and `registry.js` files.

<table style="border-collapse:collapse;border:0;width:auto;max-width:100%;margin:0 0 16px"><tbody><tr><td style="border:0;border-radius:8px;padding:10px 16px 2px;text-align:left;background:rgba(59,130,246,.15)"><ul>&#10;<li>explain the main parts of the system and how they connect</li>&#10;</ul></td></tr></tbody></table>

Your CIN Checker has five main parts. The easiest way to explain them is to follow what happens when a customer pastes a CIN or LLPIN into the application.

## 1. Main parts of the system

<icon name="monitor" color="#3B82F6" size="xl"/>
**1. Frontend – User interface**

Files: `public/index.html`, `public/js/app.js`

- Accepts CINs and LLPINs, one per line.
- Sends the entered identifiers to the backend.
- Displays validation results, company information and errors.

<icon name="arrow-down" color="secondary" size="lg"/>

*HTTP request*

---

<icon name="server" color="#3B82F6" size="xl"/>
**2. Backend – Request handling**

File: `server.js`

- Receives the frontend request.
- Applies request limits and handles the API endpoint.
- Passes the identifiers to the batch-processing logic.

<icon name="arrow-down" color="secondary" size="lg"/>

---

<icon name="scan-search" color="#3B82F6" size="xl"/>
**3. Classification and validation**

Files: `classifier.js`, `cin.js`, `llpin.js`

- Identifies whether the input is a CIN or LLPIN.
- Checks the identifier's structure.
- Decodes available information from the identifier.
- Reports formatting errors.

<icon name="arrow-down" color="secondary" size="lg"/>

---

<icon name="database" color="#3B82F6" size="xl"/>
**4. Batch processing and registry lookup**

Files: `batch.js`, `registry.js`

- Processes multiple identifiers.
- Checks the available company dataset through OGD.
- Handles registry lookup failures and missing matches.
- Provides an MCA fallback route for LLPIN verification.

<icon name="arrow-down" color="secondary" size="lg"/>

---

<icon name="table" color="#16A34A" size="xl"/>
**5. Results**

- Returns the results to the frontend.
- Displays validity, decoded information, company details where available, and warnings.

## 2. Trace one CIN through the system

Take this example:

`L27100MH1907PLC000260`

Here is what happens:

| Step | Component | What happens |
|---|---|---|
| 1 | Frontend | User pastes the CIN. |
| 2 | Backend | `server.js` receives the request. |
| 3 | Classifier | Identifies the input as a CIN. |
| 4 | CIN validator | Checks the format and extracts information. |
| 5 | Registry | Attempts to find a matching company record. |
| 6 | Batch processor | Combines the validation and lookup information. |
| 7 | Frontend | Displays the result to the user. |

The decoded information includes:

- `L` – Listed company.
- `27100` – Industry/activity code.
- `MH` – Maharashtra.
- `1907` – Incorporation year.
- `PLC` – Public Limited Company.
- `000260` – Registration number.

Importantly, structural validity does not guarantee that a registry record exists.

## 3. What could go wrong?

You should be able to explain these four scenarios:

| Problem | Expected handling |
|---|---|
| User enters an incorrectly formatted CIN | Show a structural validation error. |
| User enters a correctly formatted but unmatched CIN | Show that no registry match was found, without automatically declaring it invalid. |
| OGD API is unavailable | Handle the lookup failure and communicate the limitation. |
| User pastes 20 identifiers | Process them individually so one invalid entry does not invalidate the entire batch. |

## 4. How I would explain the architecture in the interview

Use these as talking points rather than memorising a speech:

- The frontend is responsible for collecting input and displaying results.
- The backend receives requests and coordinates processing.
- The classifier decides whether an identifier is a CIN or LLPIN.
- Separate validation modules check their respective formats.
- The registry module handles external company-data lookups.
- The batch module brings everything together and returns individual results.

**The important architectural principle:** I kept the validation logic separate from the external registry integration. This means the application can still validate and decode an identifier even when the external database is unavailable.

## 5. How to demonstrate your understanding

While sharing your screen, show this sequence:

1. Open the application.
2. Paste one valid-looking CIN.
3. Show its decoded information.
4. Paste one malformed LLPIN.
5. Show the error message.
6. Explain what happens when the registry cannot find a matching record.

That will demonstrate both the user experience and how the underlying components work together.

---

If you want, I can:

- Explain the design decision made
- Describe how system parts connect
- Demonstrate structure vs. registry validation
