import http from 'node:http';
import net from 'node:net';
import tls from 'node:tls';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
loadEnvFile(resolve(__dirname, 'contact.env'));

const serverPort = Number(process.env.CONTACT_API_PORT || 3001);
const jsonLimitBytes = Number(process.env.CONTACT_JSON_LIMIT || 64 * 1024);
const allowedOrigins = (process.env.CONTACT_ALLOWED_ORIGINS || 'http://localhost:4200,http://127.0.0.1:4200,http://localhost:4300,http://127.0.0.1:4300')
  .split(',')
  .map(origin => origin.trim())
  .filter(Boolean);

const server = http.createServer(async (req, res) => {
  setCorsHeaders(req, res);

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method !== 'POST' || req.url !== '/api/contact') {
    sendJson(res, 404, { status: 'error', message: 'Not found.' });
    return;
  }

  try {
    const payload = await readJson(req);
    const form = validateContactForm(payload);

    await sendContactEmail(form);
    sendJson(res, 200, { status: 'success' });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    const message = statusCode >= 500 ? 'The contact message could not be sent.' : error.message;
    console.error(error);
    sendJson(res, statusCode, { status: 'error', message });
  }
});

server.listen(serverPort, '127.0.0.1', () => {
  console.log(`Contact API listening at http://127.0.0.1:${serverPort}`);
});

function loadEnvFile(filePath) {
  if (!existsSync(filePath)) {
    return;
  }

  const lines = readFileSync(filePath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!match || process.env[match[1]]) {
      continue;
    }

    process.env[match[1]] = match[2].replace(/^["']|["']$/g, '');
  }
}

function setCorsHeaders(req, res) {
  const origin = req.headers.origin;
  if (origin && allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }

  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

function readJson(req) {
  return new Promise((resolveJson, rejectJson) => {
    let body = '';

    req.on('data', chunk => {
      body += chunk;

      if (Buffer.byteLength(body, 'utf8') > jsonLimitBytes) {
        rejectJson(httpError(413, 'Request body is too large.'));
        req.destroy();
      }
    });

    req.on('end', () => {
      try {
        resolveJson(JSON.parse(body || '{}'));
      } catch {
        rejectJson(httpError(400, 'Invalid JSON body.'));
      }
    });

    req.on('error', rejectJson);
  });
}

function validateContactForm(payload) {
  const form = {
    name: cleanText(payload.name),
    email: cleanText(payload.email),
    phone: cleanText(payload.phone),
    message: cleanText(payload.message)
  };

  if (form.name.length < 2) {
    throw httpError(400, 'Invalid name.');
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    throw httpError(400, 'Invalid email.');
  }

  if (form.phone && !/^[0-9+\-\s()]+$/.test(form.phone)) {
    throw httpError(400, 'Invalid phone.');
  }

  if (form.message.length < 20) {
    throw httpError(400, 'Message is too short.');
  }

  return form;
}

function cleanText(value) {
  return String(value ?? '').replace(/\r/g, '').trim();
}

async function sendContactEmail(form) {
  const smtpHost = requireEnv('SMTP_HOST');
  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpUser = process.env.SMTP_USER || '';
  const smtpPass = process.env.SMTP_PASS || '';
  const smtpSecure = String(process.env.SMTP_SECURE || '').toLowerCase() === 'true' || smtpPort === 465;
  const from = process.env.SMTP_FROM || smtpUser;
  const to = process.env.CONTACT_TO || 'info@rodware.net';

  if (!from) {
    throw httpError(500, 'SMTP_FROM or SMTP_USER must be configured.');
  }

  const subject = 'Rodware website contact';
  const text = [
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    `Phone: ${form.phone || '-'}`,
    '',
    form.message
  ].join('\r\n');

  const email = [
    `From: ${formatAddress('Rodware Website', from)}`,
    `To: ${formatAddress('Rodware Contact', to)}`,
    `Reply-To: ${formatAddress(form.name, form.email)}`,
    `Subject: ${subject}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    '',
    text
  ].join('\r\n');

  const smtp = new SmtpClient({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure
  });

  await smtp.connect();
  try {
    await smtp.ehlo();

    if (!smtpSecure && smtp.hasCapability('STARTTLS')) {
      await smtp.command('STARTTLS', [220]);
      await smtp.upgradeToTls();
      await smtp.ehlo();
    }

    if (smtpUser || smtpPass) {
      await smtp.command('AUTH LOGIN', [334]);
      await smtp.command(Buffer.from(smtpUser).toString('base64'), [334], false);
      await smtp.command(Buffer.from(smtpPass).toString('base64'), [235], false);
    }

    await smtp.command(`MAIL FROM:<${from}>`, [250]);
    await smtp.command(`RCPT TO:<${to}>`, [250, 251]);
    await smtp.command('DATA', [354]);
    await smtp.command(`${escapeData(email)}\r\n.\r\n`, [250], false);
    await smtp.command('QUIT', [221]);
  } finally {
    smtp.close();
  }
}

function requireEnv(name) {
  if (!process.env[name]) {
    throw httpError(500, `${name} must be configured.`);
  }

  return process.env[name];
}

function formatAddress(name, email) {
  const safeName = String(name).replace(/["\r\n]/g, '');
  return `"${safeName}" <${email}>`;
}

function escapeData(value) {
  return value.replace(/^\./gm, '..');
}

function sendJson(res, statusCode, body) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=UTF-8' });
  res.end(JSON.stringify(body));
}

function httpError(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

class SmtpClient {
  constructor({ host, port, secure }) {
    this.host = host;
    this.port = port;
    this.secure = secure;
    this.socket = null;
    this.buffer = '';
    this.pendingLines = [];
    this.capabilities = new Set();
  }

  async connect() {
    this.socket = this.secure
      ? tls.connect({ host: this.host, port: this.port, servername: this.host })
      : net.connect({ host: this.host, port: this.port });

    this.socket.setEncoding('utf8');
    this.socket.setTimeout(30000);
    this.socket.on('data', data => this.collectLines(data));

    await once(this.socket, this.secure ? 'secureConnect' : 'connect');
    await this.readResponse([220]);
  }

  async upgradeToTls() {
    this.socket.removeAllListeners('data');
    this.socket = tls.connect({ socket: this.socket, servername: this.host });
    this.socket.setEncoding('utf8');
    this.socket.setTimeout(30000);
    this.socket.on('data', data => this.collectLines(data));
    await once(this.socket, 'secureConnect');
  }

  async ehlo() {
    const response = await this.command(`EHLO ${process.env.SMTP_CLIENT_NAME || 'localhost'}`, [250]);
    this.capabilities = new Set(response.lines.slice(1).map(line => line.trim().split(/\s+/)[0].toUpperCase()));
  }

  hasCapability(name) {
    return this.capabilities.has(name.toUpperCase());
  }

  async command(commandText, expectedCodes, appendNewline = true) {
    this.socket.write(appendNewline ? `${commandText}\r\n` : commandText);
    return this.readResponse(expectedCodes);
  }

  readResponse(expectedCodes) {
    return new Promise((resolveResponse, rejectResponse) => {
      const poll = () => {
        const response = this.parseResponse();
        if (!response) {
          setTimeout(poll, 10);
          return;
        }

        if (!expectedCodes.includes(response.code)) {
          rejectResponse(new Error(`SMTP error ${response.code}: ${response.lines.join(' ')}`));
          return;
        }

        resolveResponse(response);
      };

      poll();
    });
  }

  parseResponse() {
    if (!this.pendingLines.length) {
      return null;
    }

    const lines = [];
    let code = null;

    for (let index = 0; index < this.pendingLines.length; index++) {
      const line = this.pendingLines[index];
      const match = line.match(/^(\d{3})([\s-])(.*)$/);
      if (!match) {
        continue;
      }

      code = Number(match[1]);
      lines.push(match[3]);

      if (match[2] === ' ') {
        this.pendingLines.splice(0, index + 1);
        return { code, lines };
      }
    }

    return null;
  }

  collectLines(data) {
    this.buffer += data;
    const lines = this.buffer.split(/\r?\n/);
    this.buffer = lines.pop() || '';
    this.pendingLines.push(...lines.filter(Boolean));
  }

  close() {
    if (this.socket && !this.socket.destroyed) {
      this.socket.end();
    }
  }
}

function once(emitter, eventName) {
  return new Promise((resolveOnce, rejectOnce) => {
    const onEvent = (...args) => {
      cleanup();
      resolveOnce(args);
    };
    const onError = error => {
      cleanup();
      rejectOnce(error);
    };
    const onTimeout = () => {
      cleanup();
      rejectOnce(new Error('SMTP connection timed out.'));
    };
    const cleanup = () => {
      emitter.off(eventName, onEvent);
      emitter.off('error', onError);
      emitter.off('timeout', onTimeout);
    };

    emitter.once(eventName, onEvent);
    emitter.once('error', onError);
    emitter.once('timeout', onTimeout);
  });
}
