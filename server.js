import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateIdentifierBatch } from './src/batch.js';
import { lookupCompanyByCIN, lookupLLPByLLPIN, OGD_RESOURCE_ID } from './src/registry.js';

const ROOT = fileURLToPath(new URL('.', import.meta.url));
const PUBLIC_DIR = join(ROOT, 'public');
const PORT = Number(process.env.PORT || 3000);
const MAX_BODY_BYTES = 1024 * 1024;
const MAX_IDENTIFIERS = 100;

const MIME_TYPES = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml'
};

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  response.end(JSON.stringify(payload));
}

async function readJsonBody(request) {
  let size = 0;
  const chunks = [];
  for await (const chunk of request) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) throw Object.assign(new Error('Request body is too large.'), { statusCode: 413 });
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw Object.assign(new Error('Request body must be valid JSON.'), { statusCode: 400 });
  }
}

async function validateIdentifiers(identifiers) {
  return validateIdentifierBatch(identifiers, {
    company: lookupCompanyByCIN,
    llp: lookupLLPByLLPIN
  });
}

async function serveStatic(pathname, response) {
  const requestedPath = pathname === '/' ? '/index.html' : pathname;
  const safePath = normalize(requestedPath).replace(/^([/\\]*\.\.[/\\])+/, '');
  const filePath = join(PUBLIC_DIR, safePath);
  if (!filePath.startsWith(`${PUBLIC_DIR}/`) && filePath !== join(PUBLIC_DIR, 'index.html')) {
    response.writeHead(403);
    response.end('Forbidden');
    return;
  }
  try {
    const content = await readFile(filePath);
    response.writeHead(200, {
      'Content-Type': MIME_TYPES[extname(filePath)] || 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff'
    });
    response.end(content);
  } catch {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
  }
}

const server = createServer(async (request, response) => {
  let url;
  try {
    url = new URL(request.url || '/', `http://${request.headers.host || 'localhost'}`);
  } catch {
    sendJson(response, 400, { error: 'BAD_URL', message: 'Invalid request URL.' });
    return;
  }

  if (request.method === 'GET' && url.pathname === '/api/v1/health') {
    sendJson(response, 200, {
      status: 'ok',
      application: 'cin-llpin-checker',
      validation: 'implemented',
      companyRegistry: process.env.OGD_API_KEY ? 'configured' : 'api-key-required',
      companyRegistryResource: OGD_RESOURCE_ID,
      llpRegistry: process.env.OGD_API_KEY ? 'ogd-exact-lookup-attempt-enabled-with-mca-fallback' : 'api-key-required'
    });
    return;
  }

  if (request.method === 'POST' && url.pathname === '/api/v1/validate') {
    try {
      const body = await readJsonBody(request);
      if (!Array.isArray(body.identifiers)) {
        sendJson(response, 400, { error: 'IDENTIFIERS_REQUIRED', message: 'Send identifiers as an array of strings.' });
        return;
      }
      if (!body.identifiers.every((item) => typeof item === 'string')) {
        sendJson(response, 400, { error: 'INVALID_IDENTIFIER_TYPE', message: 'Every identifier must be a string.' });
        return;
      }
      const nonBlankCount = body.identifiers.filter((item) => item.trim()).length;
      if (nonBlankCount === 0) {
        sendJson(response, 400, { error: 'EMPTY_INPUT', message: 'Enter at least one nonblank CIN or LLPIN.' });
        return;
      }
      if (nonBlankCount > MAX_IDENTIFIERS) {
        sendJson(response, 413, { error: 'BATCH_TOO_LARGE', message: `A maximum of ${MAX_IDENTIFIERS} identifiers is allowed per request.` });
        return;
      }
      const results = await validateIdentifiers(body.identifiers);
      sendJson(response, 200, { results, count: results.length });
    } catch (error) {
      sendJson(response, error.statusCode || 500, {
        error: error.statusCode ? 'INVALID_REQUEST' : 'INTERNAL_ERROR',
        message: error.statusCode ? error.message : 'The validation request could not be completed.'
      });
    }
    return;
  }

  if (request.method === 'GET') {
    let pathname;
    try { pathname = decodeURIComponent(url.pathname); }
    catch { response.writeHead(400); response.end('Bad path'); return; }
    await serveStatic(pathname, response);
    return;
  }

  response.writeHead(405, { Allow: 'GET, POST' });
  response.end('Method not allowed');
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`CIN & LLPIN Checker listening at http://localhost:${PORT}`);
});
