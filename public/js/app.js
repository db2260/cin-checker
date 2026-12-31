import { getHealth, submitIdentifiers } from './api.js';

const input = document.querySelector('#identifiers');
const lineCount = document.querySelector('#line-count');
const validateButton = document.querySelector('#validate-button');
const clearButton = document.querySelector('#clear-button');
const serviceStatus = document.querySelector('#service-status');
const resultsState = document.querySelector('#results-state');
const resultsList = document.querySelector('#results-list');
const MAX_IDENTIFIERS = 100;
let activeController = null;
let requestVersion = 0;

function getLines() {
  return input.value.split(/\r?\n/).map((line, index) => ({ value: line.trim(), lineNumber: index + 1 })).filter((line) => line.value);
}

function updateLineCount() {
  const count = getLines().length;
  lineCount.textContent = `${count} ${count === 1 ? 'identifier' : 'identifiers'}`;
  lineCount.classList.toggle('count-over-limit', count > MAX_IDENTIFIERS);
  validateButton.disabled = Boolean(activeController) || count === 0 || count > MAX_IDENTIFIERS;
}

function showMessage(title, message) {
  resultsState.hidden = false;
  resultsState.replaceChildren();
  const heading = document.createElement('h3');
  heading.textContent = title;
  const paragraph = document.createElement('p');
  paragraph.textContent = message;
  resultsState.append(heading, paragraph);
}

function addDetail(parent, label, value) {
  if (value === null || value === undefined || value === '') return;
  const item = document.createElement('p');
  const strong = document.createElement('strong');
  strong.textContent = `${label}: `;
  item.append(strong, document.createTextNode(String(value)));
  parent.append(item);
}

function renderResult(result) {
  const card = document.createElement('article');
  card.className = 'result-card';
  const top = document.createElement('div');
  top.className = 'result-card-top';
  const identifier = document.createElement('h3');
  identifier.textContent = result.validation.normalized || result.input;
  const status = document.createElement('span');
  status.className = `result-status ${result.validation.isValid ? 'is-valid' : 'is-invalid'}`;
  status.textContent = result.validation.isValid ? 'Format valid' : 'Invalid format';
  top.append(identifier, status);
  card.append(top);
  addDetail(card, 'Input line', result.lineNumber);
  if (result.duplicateOfLine) {
    const duplicate = document.createElement('p');
    duplicate.className = 'result-warning';
    duplicate.textContent = `Duplicate of line ${result.duplicateOfLine}; registry lookup was reused.`;
    card.append(duplicate);
  }

  if (result.validation.errors?.length) {
    const errors = document.createElement('ul');
    errors.className = 'message-list errors';
    for (const error of result.validation.errors) {
      const item = document.createElement('li');
      item.textContent = error.message;
      errors.append(item);
    }
    card.append(errors);
  }

  const details = document.createElement('div');
  details.className = 'result-details';
  const c = result.validation.components;
  const record = result.registry.record;
  if (c) {
    addDetail(details, 'Entity type', 'Company');
    addDetail(details, 'Listed / unlisted', c.listingStatusLabel);
    addDetail(details, 'State', c.state ? `${c.state} (${c.stateCode})` : c.stateCode);
    addDetail(details, 'Year of incorporation', c.incorporationYear);
    addDetail(details, 'Company type', c.companyType ? `${c.companyType} (${c.companyTypeCode})` : `Unmapped code: ${c.companyTypeCode}`);
    addDetail(details, 'NIC code', c.nicCode);
    addDetail(details, 'ROC registration number', c.registrationNumber);
  } else if (result.classification.entityType === 'LLPIN') {
    addDetail(details, 'Entity type', 'Limited Liability Partnership');
    addDetail(details, 'Listed / unlisted', 'Not applicable to LLPIN');
    addDetail(details, 'State', record?.state || 'Not encoded in LLPIN');
    addDetail(details, 'Year of incorporation', record?.incorporationDate ? new Date(record.incorporationDate).getUTCFullYear() : 'Not encoded in LLPIN');
    addDetail(details, 'Company type', 'LLP');
  }
  if (record && result.classification.entityType === 'LLPIN') {
    addDetail(details, 'Official LLP name', record.name || 'Not supplied by OGD');
    addDetail(details, 'LLP status', record.status || 'Not supplied by OGD');
    addDetail(details, 'State', record.state || 'Not supplied by OGD');
    addDetail(details, 'Incorporation date', record.incorporationDate || 'Not supplied by OGD');
    addDetail(details, 'Registered office', record.registeredOfficeAddress);
  } else if (record) {
    addDetail(details, 'Official name in OGD snapshot', record.name);
    addDetail(details, 'Registry status in snapshot', record.status);
    addDetail(details, 'Registry state', record.state || c?.state || 'Not supplied');
    addDetail(details, 'Registry listing status', record.listingStatus);
    addDetail(details, 'Registry company class', record.companyClass);
    addDetail(details, 'Registry company category', record.category);
    addDetail(details, 'Registry sub-category', record.subCategory);
    addDetail(details, 'Registration date', record.registrationDate);
    addDetail(details, 'Registrar of Companies', record.roc);
  } else if (result.validation.isValid) {
    addDetail(details, result.classification.entityType === 'LLPIN' ? 'LLP name' : 'Registered name', 'Not retrieved');
  }
  if (details.childElementCount) card.append(details);

  for (const warning of result.validation.warnings || []) {
    const p = document.createElement('p');
    p.className = 'result-warning';
    p.textContent = warning.message;
    card.append(p);
  }

  const registry = document.createElement('div');
  registry.className = 'registry-result';
  const registryHeading = document.createElement('h4');
  registryHeading.textContent = `Registry lookup: ${result.registry.status.replaceAll('_', ' ')}`;
  registry.append(registryHeading);
  const registryMessage = document.createElement('p');
  registryMessage.textContent = result.registry.message || '';
  registry.append(registryMessage);
  if (result.registry.verificationInstructions) {
    const instructions = document.createElement('p');
    instructions.textContent = result.registry.verificationInstructions;
    registry.append(instructions);
  }
  if (result.registry.verificationUrl) {
    const link = document.createElement('a');
    link.href = result.registry.verificationUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'portal-link';
    link.textContent = result.registry.verificationLabel || 'Open official MCA portal';
    registry.append(link);
  }
  if (result.registry.catalogueUpdatedAt) addDetail(registry, 'OGD catalogue updated', result.registry.catalogueUpdatedAt);
  if (result.registry.datasetUpdatedAt) addDetail(registry, 'API metadata updated', result.registry.datasetUpdatedAt);
  if (result.registry.coverageNote) addDetail(registry, 'Dataset coverage', result.registry.coverageNote);
  card.append(registry);
  return card;
}

input.addEventListener('input', updateLineCount);

clearButton.addEventListener('click', () => {
  requestVersion += 1;
  if (activeController) activeController.abort();
  activeController = null;
  input.value = '';
  resultsList.replaceChildren();
  showMessage('Your results will appear here', 'Enter CINs or LLPINs above, one per line. Structural validation and registry lookup are shown separately.');
  updateLineCount();
  input.focus();
});

validateButton.addEventListener('click', async () => {
  if (activeController) return;
  const identifiers = input.value.split(/\r?\n/);
  const nonBlankCount = identifiers.filter((line) => line.trim()).length;
  if (nonBlankCount === 0) {
    showMessage('No identifiers entered', 'The input is empty or contains only blank lines. Paste at least one CIN or LLPIN.');
    return;
  }
  if (nonBlankCount > MAX_IDENTIFIERS) {
    showMessage('Batch limit exceeded', `You entered ${nonBlankCount} identifiers. Please split the list into batches of no more than ${MAX_IDENTIFIERS}. Nothing has been submitted.`);
    return;
  }

  const version = ++requestVersion;
  activeController = new AbortController();
  validateButton.disabled = true;
  validateButton.textContent = 'Checking…';
  clearButton.disabled = true;
  resultsList.replaceChildren();
  showMessage('Checking identifiers', `Processing ${nonBlankCount} entries. This may take a moment.`);
  try {
    const payload = await submitIdentifiers(identifiers, { signal: activeController.signal });
    if (version !== requestVersion) return;
    resultsState.hidden = true;
    for (const result of payload.results) resultsList.append(renderResult(result));
  } catch (error) {
    if (error.name === 'AbortError' || version !== requestVersion) return;
    showMessage('Unable to complete check', error.message);
  } finally {
    if (version === requestVersion) {
      activeController = null;
      clearButton.disabled = false;
      validateButton.textContent = 'Validate identifiers';
      updateLineCount();
    }
  }
});

getHealth()
  .then((health) => {
    serviceStatus.textContent = health.companyRegistry === 'configured'
      ? 'Backend online · OGD connection configured'
      : 'Backend online · OGD setup pending';
  })
  .catch(() => { serviceStatus.textContent = 'Backend unavailable'; });

updateLineCount();
