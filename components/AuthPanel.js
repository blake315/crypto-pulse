'use client';

import { useEffect, useState } from 'react';

/**
 * Sign in / create account panel for the entry page.
 *
 * This is still the same soft gate as the rest of the demo site — there is no
 * real backend. Accounts are persisted to localStorage (per browser) and the
 * auth "cookie" simply unlocks the gated blog pages (see `proxy.ts`). Swap in a
 * real auth provider before going live; the UI already mirrors a real flow.
 */
const AUTH_COOKIE = 'crypto-pulse-auth';
const USERS_KEY = 'crypto-pulse-users';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
  'w-full rounded-lg border border-white/10 bg-ink-950/45 px-3.5 py-2 text-fg placeholder:text-fg-faint outline-none transition-colors focus:border-brand';

function setAuthCookie() {
  // 7 days, same shape the BrandTap bypass uses.
  document.cookie = `${AUTH_COOKIE}=1; path=/; max-age=604800; samesite=lax`;
}

/** Return the ?next= target the proxy left, or "/" as a safe fallback. */
function resolveNext() {
  const params = new URLSearchParams(window.location.search);
  const next = params.get('next');
  return next && next.startsWith('/') && !next.startsWith('//') ? next : '/';
}

function readUsers() {
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    const users = raw ? JSON.parse(raw) : [];
    return Array.isArray(users) ? users : [];
  } catch {
    return [];
  }
}

function writeUsers(users) {
  try {
    window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return true;
  } catch {
    // Storage may be blocked (private mode, etc.); the cookie still signs the
    // visitor in, the account just won't persist across sessions.
    return false;
  }
}

async function hashPassword(password) {
  const input = `crypto-pulse:${password}`;
  try {
    if (window.crypto?.subtle) {
      const data = new TextEncoder().encode(input);
      const digest = await window.crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
    }
  } catch {
    // Fall through to the non-crypto fallback below.
  }
  // djb2 fallback for non-secure contexts where crypto.subtle is unavailable.
  let h = 5381;
  for (let i = 0; i < input.length; i += 1) h = ((h << 5) + h + input.charCodeAt(i)) >>> 0;
  return `djb2:${h.toString(16)}`;
}

function Tab({ active, onClick, children }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`rounded-lg px-3 py-2 text-sm font-bold transition-colors ${
        active ? 'bg-brand text-ink-950' : 'text-fg-muted hover:bg-ink-850 hover:text-fg'
      }`}
    >
      {children}
    </button>
  );
}

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="font-medium text-fg">{label}</span>
      {children}
    </label>
  );
}

const TAB_LIST_CLASS =
  'mt-5 grid grid-cols-2 gap-1 rounded-xl border border-white/10 bg-ink-950/45 p-1';
const PADDING_CLASS = 'flex h-full flex-col rounded-2xl border border-white/10 bg-ink-900/50 p-6 shadow-card backdrop-blur-xl sm:p-8';

export default function AuthPanel() {
  const [mode, setMode] = useState('signin');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [pending, setPending] = useState(false);
  const [registerDone, setRegisterDone] = useState(false);

  function switchMode(next) {
    setMode(next);
    setError('');
    setShowPassword(false);
  }

  function closeSuccessModal() {
    setRegisterDone(false);
    switchMode('signin');
  }

  useEffect(() => {
    if (!registerDone) return;
    function onKey(e) {
      if (e.key === 'Escape') closeSuccessModal();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [registerDone]);

  async function handleSubmit(e) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const email = String(form.get('email') || '').trim().toLowerCase();

    if (!EMAIL_RE.test(email)) {
      setError('Enter a valid email address.');
      return;
    }

    if (mode === 'signin') {
      const password = String(form.get('password') || '');
      if (!password) {
        setError('Enter your password.');
        return;
      }

      const user = readUsers().find((u) => u.email === email);
      if (!user) {
        setError('No account found for this email. Create one to get started.');
        return;
      }
      if (user.status === 'pending') {
        setError('Your account is awaiting approval by the site owner. Please check back soon.');
        return;
      }

      setPending(true);
      try {
        const pass = await hashPassword(password);
        if (user.pass !== pass) {
          setError('Incorrect password. Please try again.');
          return;
        }
        setAuthCookie();
        window.location.assign(resolveNext());
      } finally {
        setPending(false);
      }
      return;
    }

    // Create account
    const name = String(form.get('name') || '').trim();
    const password = String(form.get('password') || '');
    const confirm = String(form.get('confirm') || '');

    if (name.length < 2) {
      setError('Enter your name (at least 2 characters).');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }

    let users = readUsers();
    if (users.some((u) => u.email === email)) {
      setError('An account with this email already exists. Sign in instead.');
      return;
    }

    setPending(true);
    try {
      const pass = await hashPassword(password);
      users = [...users, { name, email, pass, createdAt: Date.now(), status: 'pending' }];
      writeUsers(users);
      // Registration does not authorize entry — the account waits for owner
      // approval, so no auth cookie is set and no redirect happens here.
      formEl.reset();
      setRegisterDone(true);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="h-full w-full">
      <div className={PADDING_CLASS}>
        <div className="flex items-center gap-2">
          <span className="glow-dot h-2.5 w-2.5 rounded-full bg-brand shadow-glow" />
          <span className="text-sm font-semibold uppercase tracking-[0.16em] text-fg-muted">
            Account
          </span>
        </div>

        <h2 className="mt-4 text-2xl font-bold tracking-tight text-fg">
          {mode === 'signin' ? 'Welcome back' : 'Create your account'}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-fg-muted">
          {mode === 'signin'
            ? 'Sign in to keep reading the market briefs.'
            : 'Register to join Crypto Pulse and keep reading.'}
        </p>

        {mode === 'signup' && (
          <p className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-brand/30 bg-brand/10 px-2.5 py-1 text-xs font-medium text-brand-soft">
            New sign-ups are pending owner approval
          </p>
        )}

        <div
          role="tablist"
          aria-label="Account mode"
          className={TAB_LIST_CLASS}
        >
          <Tab active={mode === 'signin'} onClick={() => switchMode('signin')}>
            Sign in
          </Tab>
          <Tab active={mode === 'signup'} onClick={() => switchMode('signup')}>
            Create account
          </Tab>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
          {mode === 'signup' && (
            <Field label="Name">
              <input
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Your name"
                className={inputClass}
              />
            </Field>
          )}

          <Field label="Email">
            <input
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              className={inputClass}
            />
          </Field>

          <Field label="Password">
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                placeholder={mode === 'signin' ? '••••••••' : 'At least 8 characters'}
                className={`${inputClass} pr-14`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center px-3 text-xs font-semibold text-fg-faint transition-colors hover:text-fg"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'HIDE' : 'SHOW'}
              </button>
            </div>
          </Field>

          {mode === 'signup' && (
            <Field label="Confirm password">
              <input
                type={showPassword ? 'text' : 'password'}
                name="confirm"
                autoComplete="new-password"
                placeholder="Repeat your password"
                className={inputClass}
              />
            </Field>
          )}

          {error && (
            <p
              role="alert"
              className="rounded-lg border border-bear/30 bg-bear/10 px-3 py-2 text-xs font-medium text-bear"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="mt-1 inline-flex w-full items-center justify-center rounded-lg bg-brand px-4 py-2.5 text-sm font-bold text-ink-950 transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {pending ? 'Please wait…' : mode === 'signin' ? 'Sign in' : 'Create account'}
          </button>
        </form>

        <div className="mt-5 space-y-3 border-t border-line/60 pt-4 text-center">
          <p className="text-xs leading-relaxed text-fg-muted">
            {mode === 'signin' ? (
              <>
                New to Crypto Pulse?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('signup')}
                  className="font-semibold text-brand transition-colors hover:text-brand-soft"
                >
                  Create an account
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('signin')}
                  className="font-semibold text-brand transition-colors hover:text-brand-soft"
                >
                  Sign in
                </button>
              </>
            )}
          </p>
          <p className="text-[11px] leading-relaxed text-fg-faint">
            Demo build: registrations are stored in this browser and await owner approval.
          </p>
        </div>

        <div className="flex-1" aria-hidden="true" />
      </div>

      {registerDone && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="register-success-title"
        >
          <div className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm" onClick={closeSuccessModal} />
          <div className="relative w-full max-w-sm rounded-2xl border border-line bg-ink-850 p-6 shadow-card">
            <div className="flex items-start justify-between gap-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-bull/15 text-lg font-bold text-bull">
                ✓
              </span>
              <button
                type="button"
                onClick={closeSuccessModal}
                className="-mr-1 -mt-1 rounded-lg p-1 text-fg-faint transition-colors hover:text-fg"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <h3 id="register-success-title" className="mt-4 text-xl font-bold tracking-tight text-fg">
              Registration successful
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-fg-muted">
              Thank you for registering. Your account is now pending approval by the site
              owner. Once it&apos;s reviewed and approved, you&apos;ll be able to sign in.
            </p>

            <button
              type="button"
              onClick={closeSuccessModal}
              className="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-brand px-4 py-2.5 text-sm font-bold text-ink-950 transition-transform hover:scale-[1.02]"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
