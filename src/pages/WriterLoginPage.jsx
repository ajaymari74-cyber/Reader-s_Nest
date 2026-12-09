import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  ShieldCheck,
  User,
} from 'lucide-react';
import { useState } from 'react';
import { DEMO_ACCOUNTS } from '../data/booksData';
import './WriterLoginPage.css';

export default function WriterLoginPage({ onLoginSuccess, onNavigate }) {
  const account = DEMO_ACCOUNTS.writer;
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (loginId.trim() === account.id && password === account.password) {
      setErrorMsg('');
      onLoginSuccess(account);
      return;
    }
    setErrorMsg(
      `Invalid Writer credentials. Use Login ID "${account.id}" and Password "${account.password}".`
    );
  };

  return (
    <div className="rn-auth-shell">
      {/* Standalone Top Auth Header */}
      <header className="rn-auth-topbar">
        <div className="shell flex h-[68px] items-center justify-between gap-4 sm:h-[76px]">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center rounded-lg py-1 transition-opacity hover:opacity-85"
            aria-label="Readers Nest Publication — Return to Home"
          >
            <img
              src="/Readers_Nest_logo.png"
              alt="Readers Nest Publication"
              className="h-11 w-auto object-contain sm:h-14"
            />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="btn btn-secondary btn-sm gap-1.5 rounded-full"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Website</span>
          </button>
        </div>
      </header>

      {/* Centered Standalone Login Stage */}
      <div className="shell flex flex-1 items-center py-8 sm:py-12">
        <div className="mx-auto w-full max-w-4xl">
          <div className="mb-6 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-sand-300 bg-paper px-3.5 py-1 text-xs font-semibold text-ink-800 shadow-2xs">
              <BookOpenCheck className="h-3.5 w-3.5 text-brass-700" aria-hidden="true" />
              Author Portal
            </span>
            <h1 className="display-md mt-3 text-ink-950">
              Author &amp; Contributor Sign In
            </h1>
            <p className="mx-auto mt-1.5 max-w-lg text-sm text-ink-600">
              Sign in to track your uploaded chapters, view Editorial Board
              approval, and access your payment page.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Left: Sign-In Form */}
            <div className="rn-writer-login-card flex flex-col justify-between p-5 sm:p-8 lg:col-span-7">
              <div>
                {/* Role Switcher */}
                <div className="mb-6 grid grid-cols-2 gap-2 rounded-xl border border-sand-200 bg-sand-50 p-1">
                  <button
                    type="button"
                    onClick={() => onNavigate('writer-login')}
                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-paper px-2 text-xs font-bold text-ink-950 shadow-2xs ring-1 ring-sand-200"
                  >
                    <BookOpenCheck className="h-3.5 w-3.5 text-brass-700" />
                    <span>Author Sign In</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('owner-login')}
                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-ink-600 transition-colors hover:text-ink-950"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>Editorial Board</span>
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="writer-login-id" className="field-label">
                      Author Login ID *
                    </label>
                    <div className="relative">
                      <User
                        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-400"
                        aria-hidden="true"
                      />
                      <input
                        id="writer-login-id"
                        type="text"
                        required
                        value={loginId}
                        onChange={(event) => setLoginId(event.target.value)}
                        placeholder="Enter user1"
                        className="field h-11 pl-10"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="writer-password" className="field-label">
                      Password *
                    </label>
                    <div className="relative">
                      <Lock
                        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-400"
                        aria-hidden="true"
                      />
                      <input
                        id="writer-password"
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        placeholder="Enter user123"
                        className="field h-11 pr-10 pl-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={
                          showPassword ? 'Hide password' : 'Show password'
                        }
                        className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-ink-500 hover:text-ink-950"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <button type="submit" className="btn btn-primary btn-lg w-full">
                    Sign In to Chapter Tracking
                    <ArrowRight className="h-4 w-4 text-brass-300" />
                  </button>
                </form>
              </div>

              <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-sand-200 pt-4 text-center text-xs text-ink-600 sm:flex-row sm:text-left">
                <span>Editorial Board Member?</span>
                <button
                  type="button"
                  onClick={() => onNavigate('owner-login')}
                  className="inline-flex items-center gap-1.5 font-semibold text-ink-950 transition-colors hover:text-brass-700"
                >
                  <ShieldCheck className="h-4 w-4 text-brass-700" />
                  Switch to Editorial Sign In →
                </button>
              </div>
            </div>

            {/* Right: Demo Credentials & Quick Login */}
            <div className="rn-writer-info-card flex flex-col justify-between p-5 sm:p-7 lg:col-span-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-brass-700 uppercase">
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                  Demo Author Credentials
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-xl border border-sand-200 bg-paper p-3">
                    <span className="block text-[10px] font-semibold text-ink-500 uppercase">
                      Login ID
                    </span>
                    <span className="mt-0.5 block font-mono text-sm font-bold text-ink-950">
                      {account.id}
                    </span>
                  </div>
                  <div className="rounded-xl border border-sand-200 bg-paper p-3">
                    <span className="block text-[10px] font-semibold text-ink-500 uppercase">
                      Password
                    </span>
                    <span className="mt-0.5 block font-mono text-sm font-bold text-ink-950">
                      {account.password}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onLoginSuccess(account)}
                  className="btn btn-accent mt-4 h-11 w-full text-[13px]"
                >
                  Sign In as Author ({account.id})
                </button>
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-sand-200 pt-5 text-[12.5px] text-ink-700">
                {[
                  'Upload PDF or Word chapters to open volumes',
                  'Track Editorial Board approval status live',
                  'Unlock ₹1,000 / ₹2,000 payment page on approval',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-moss-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Auth Footer */}
      <footer className="border-t border-sand-200 bg-paper py-4 text-center text-xs text-ink-500">
        © 2026 Readers Nest Publication · Author Portal
      </footer>
    </div>
  );
}
