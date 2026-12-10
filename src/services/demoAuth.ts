type LocalAccount = { name: string; email: string; role: 'jobseeker' | 'recruiter'; salt: string; verifier: string };
const ACCOUNTS_KEY = 'careerly-demo-accounts';

function accounts(): LocalAccount[] {
  try { return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '[]') as LocalAccount[]; }
  catch { return []; }
}

function toHex(bytes: Uint8Array) { return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join(''); }

async function passwordVerifier(password: string, salt: string) {
  const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: Uint8Array.from(salt.match(/.{2}/g) || [], byte => parseInt(byte, 16)), iterations: 120_000 }, material, 256);
  return toHex(new Uint8Array(bits));
}

export async function registerDemoAccount(name: string, email: string, password: string, role: LocalAccount["role"]) {
  const normalizedEmail = email.trim().toLowerCase();
  if (accounts().some(account => account.email === normalizedEmail)) throw new Error('An account with this email already exists on this device.');
  const salt = toHex(crypto.getRandomValues(new Uint8Array(16)));
  const account: LocalAccount = { name: name.trim(), email: normalizedEmail, role, salt, verifier: await passwordVerifier(password, salt) };
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify([...accounts(), account]));
}

export async function loginDemoAccount(email: string, password: string, remember: boolean) {
  const normalizedEmail = email.trim().toLowerCase();
  const account = accounts().find(item => item.email === normalizedEmail);
  if (!account || await passwordVerifier(password, account.salt) !== account.verifier) throw new Error('Email or password is incorrect.');
  const session = { name: account.name, role: account.role };
  if (remember) {
    localStorage.setItem('careerly-user', JSON.stringify(session));
    localStorage.setItem('careerly-authenticated', 'true');
  } else {
    sessionStorage.setItem('careerly-user', JSON.stringify(session));
    sessionStorage.setItem('careerly-authenticated', 'true');
  }
  sessionStorage.setItem('careerly-remember-session', remember ? 'true' : 'false');
  return session;
}

export function logoutDemoAccount() {
  localStorage.removeItem('careerly-user');
  sessionStorage.removeItem('careerly-user');
  localStorage.removeItem('careerly-authenticated');
  sessionStorage.removeItem('careerly-authenticated');
  sessionStorage.removeItem('careerly-remember-session');
}


