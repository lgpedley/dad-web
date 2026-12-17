/* Dad's Daily Worker: serves the site from ./public plus a small login + sync API.

   Accounts are a username and password. Grace and Dad share one account, so
   whatever one of them adds (foods, walks, checkmarks) shows up for the other.

   Everything is kept in one SQLite-backed Durable Object ("Store"), which needs
   no setup in the Cloudflare dashboard: `wrangler deploy` creates it.

   Storage keys inside the Store:
     user:<username>  -> { username, salt, hash, created }
     data:<username>  -> { data, savedAt }
     sess:<sha256 of token> -> { username, expiresAt }
     fail:<username>  -> { count, until }

   API (JSON):
     POST /api/signup  { username, password } -> { token, username, data, savedAt }
     POST /api/login   { username, password } -> { token, username, data, savedAt }
     POST /api/logout  (Bearer token)
     GET  /api/data    (Bearer token)  -> { data, savedAt }
     PUT  /api/data    (Bearer token)  { data } -> { savedAt }
*/
import { DurableObject } from 'cloudflare:workers';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      const stub = env.STORE.get(env.STORE.idFromName('main'));
      return stub.fetch(request);
    }
    return env.ASSETS.fetch(request);
  }
};

const JSON_HEADERS = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };
const reply = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: JSON_HEADERS });

const SESSION_MS = 365 * 24 * 60 * 60 * 1000; // stay logged in for a year, so Dad isn't asked again
const PBKDF2_ROUNDS = 100000;                  // the most Workers allows
const MAX_FAILS = 8;                           // wrong passwords before a 15 minute lockout
const MAX_BYTES = 512 * 1024;

const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
const sha256hex = async s => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
const randomHex = n => { const a = new Uint8Array(n); crypto.getRandomValues(a); return hex(a); };
async function hashPassword(password, saltHex) {
  const salt = new Uint8Array(saltHex.match(/../g).map(h => parseInt(h, 16)));
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: PBKDF2_ROUNDS }, base, 256));
}
function sameString(a, b) { // constant-time compare
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
const cleanUser = u => String(u || '').trim().toLowerCase();
const validUser = u => /^[a-z0-9._-]{3,30}$/.test(u);

export class Store extends DurableObject {
  async fetch(request) {
    const path = new URL(request.url).pathname;
    try {
      if (path === '/api/signup' && request.method === 'POST') return await this.signup(request);
      if (path === '/api/login' && request.method === 'POST') return await this.login(request);
      if (path === '/api/logout' && request.method === 'POST') return await this.logout(request);
      if (path === '/api/data') return await this.dataRoute(request);
      return reply({ error: 'not-found' }, 404);
    } catch (e) {
      return reply({ error: 'server' }, 500);
    }
  }

  async body(request) {
    const text = await request.text();
    if (text.length > MAX_BYTES) throw new Error('too big');
    return JSON.parse(text || '{}');
  }

  async startSession(username) {
    const token = randomHex(32);
    await this.ctx.storage.put('sess:' + await sha256hex(token), { username, expiresAt: Date.now() + SESSION_MS });
    const saved = (await this.ctx.storage.get('data:' + username)) || { data: null, savedAt: 0 };
    return reply({ token, username, data: saved.data, savedAt: saved.savedAt });
  }

  async signup(request) {
    const { username: raw, password } = await this.body(request);
    const username = cleanUser(raw);
    if (!validUser(username)) return reply({ error: 'bad-username' }, 400);
    if (typeof password !== 'string' || password.length < 6 || password.length > 200) return reply({ error: 'bad-password' }, 400);
    if (await this.ctx.storage.get('user:' + username)) return reply({ error: 'taken' }, 409);
    const salt = randomHex(16);
    await this.ctx.storage.put('user:' + username, { username, salt, hash: await hashPassword(password, salt), created: Date.now() });
    return this.startSession(username);
  }

  async login(request) {
    const { username: raw, password } = await this.body(request);
    const username = cleanUser(raw);
    const failKey = 'fail:' + username;
    const fail = (await this.ctx.storage.get(failKey)) || { count: 0, until: 0 };
    if (fail.until > Date.now()) return reply({ error: 'locked' }, 429);
    const user = validUser(username) && await this.ctx.storage.get('user:' + username);
    const ok = user && typeof password === 'string' && sameString(await hashPassword(password, user.salt), user.hash);
    if (!ok) {
      const count = fail.count + 1;
      await this.ctx.storage.put(failKey, count >= MAX_FAILS ? { count: 0, until: Date.now() + 15 * 60 * 1000 } : { count, until: 0 });
      return reply({ error: 'wrong' }, 401);
    }
    if (fail.count) await this.ctx.storage.delete(failKey);
    return this.startSession(username);
  }

  async session(request) {
    const m = (request.headers.get('authorization') || '').match(/^Bearer ([a-f0-9]{64})$/);
    if (!m) return null;
    const key = 'sess:' + await sha256hex(m[1]);
    const s = await this.ctx.storage.get(key);
    if (!s) return null;
    if (s.expiresAt < Date.now()) { await this.ctx.storage.delete(key); return null; }
    return { ...s, key };
  }

  async logout(request) {
    const s = await this.session(request);
    if (s) await this.ctx.storage.delete(s.key);
    return reply({ ok: true });
  }

  async dataRoute(request) {
    const s = await this.session(request);
    if (!s) return reply({ error: 'expired' }, 401);
    const key = 'data:' + s.username;
    if (request.method === 'GET') {
      const saved = (await this.ctx.storage.get(key)) || { data: null, savedAt: 0 };
      return reply(saved);
    }
    if (request.method === 'PUT') {
      const { data } = await this.body(request);
      if (!data || typeof data !== 'object') return reply({ error: 'bad-body' }, 400);
      const savedAt = Date.now();
      await this.ctx.storage.put(key, { data, savedAt });
      return reply({ savedAt });
    }
    return reply({ error: 'method' }, 405);
  }
}
