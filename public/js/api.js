/** Frontend API boundary. */
export async function submitIdentifiers(identifiers, options = {}) {
  const response = await fetch('/api/v1/validate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identifiers }),
    signal: options.signal
  });
  const payload = await response.json();
  if (!response.ok) {
    const error = new Error(payload.message || 'The validation service is not ready.');
    error.code = payload.error || 'API_ERROR';
    error.status = response.status;
    throw error;
  }
  return payload;
}

export async function getHealth() {
  const response = await fetch('/api/v1/health');
  if (!response.ok) throw new Error('Health check failed.');
  return response.json();
}
