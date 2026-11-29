import * as net from 'node:net';
import * as tls from 'node:tls';

export const OMDAA_MAIL_DEFAULTS = {
  imapHost: 'mail.omdaa.com',
  imapPort: 993,
  smtpHost: 'mail.omdaa.com',
  smtpPort: 587,
  tlsServername: 'mail.omdaa.com',
};

export async function testSmtpConnect(
  host: string,
  port: number,
  timeoutMs = 12_000,
): Promise<{ ok: boolean; greeting?: string; error?: string }> {
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      socket.destroy();
      resolve({ ok: false, error: 'timeout' });
    }, timeoutMs);
    const socket = net.connect(port, host, () => {
      socket.once('data', (buf) => {
        clearTimeout(timer);
        const greeting = buf.toString().trim();
        socket.destroy();
        resolve({ ok: greeting.startsWith('220'), greeting });
      });
    });
    socket.on('error', (err) => {
      clearTimeout(timer);
      resolve({ ok: false, error: err.message });
    });
  });
}

export async function testImapLogin(
  host: string,
  port: number,
  user: string,
  pass: string,
  secure = true,
): Promise<{ ok: boolean; error?: string }> {
  const { ImapFlow } = await import('imapflow');
  const client = new ImapFlow({
    host,
    port,
    secure,
    servername: OMDAA_MAIL_DEFAULTS.tlsServername,
    auth: { user, pass },
    logger: false,
    connectionTimeout: 15000,
    greetingTimeout: 10000,
    tls: { rejectUnauthorized: false, servername: OMDAA_MAIL_DEFAULTS.tlsServername },
  });
  try {
    await client.connect();
    const lock = await client.getMailboxLock('INBOX');
    lock.release();
    await client.logout();
    return { ok: true };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  } finally {
    try {
      await client.close();
    } catch {
      /* noop */
    }
  }
}

/** Quick TLS reachability (no auth) — useful in CI without secrets */
export async function testTlsReachable(host: string, port: number): Promise<{ ok: boolean; error?: string }> {
  return new Promise((resolve) => {
    const sock = tls.connect(
      { host, port, servername: OMDAA_MAIL_DEFAULTS.tlsServername, rejectUnauthorized: false },
      () => {
        sock.destroy();
        resolve({ ok: true });
      },
    );
    sock.on('error', (err) => resolve({ ok: false, error: err.message }));
    sock.setTimeout(10000, () => {
      sock.destroy();
      resolve({ ok: false, error: 'timeout' });
    });
  });
}