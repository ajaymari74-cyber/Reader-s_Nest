import {
  AlertCircle,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  ChevronRight,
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
    <div className="rn-writer-login-page">
      <div className="page-header-banner">
        <div className="shell">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-[12px] font-medium text-sand-300"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="transition-colors hover:text-white"
            >
              Home
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-sand-400" aria-hidden="true" />
            <span className="text-brass-300">Book Writer Login</span>
          </nav>

          <div className="mt-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-brass-300">
              <BookOpenCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Author &amp; Chapter Uploader Portal
            </div>
            <h1 className="display-lg mt-3 text-white">
              Book Chapter Uploader Login
            </h1>
            <p className="mt-2.5 text-[15px] leading-relaxed text-sand-200">
              Sign in as a book chapter writer to view live owner approval
              status for your uploaded PDFs and access the payment page once
              approved.
            </p>
          </div>
        </div>
      </div>

      <section className="py-7 sm:py-14">
        <div className="shell">
          <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
            {/* Left: Writer Sign-In Form */}
            <div className="rn-writer-login-card p-5 sm:p-8 lg:col-span-7">
              {/* Role Switcher Strip (Mobile & Desktop) */}
              <div className="mb-5 grid grid-cols-2 gap-2 rounded-xl border border-sand-200 bg-sand-50 p-1">
                <button
                  type="button"
                  onClick={() => onNavigate('writer-login')}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-paper px-2 text-xs font-bold text-ink-950 shadow-2xs ring-1 ring-sand-200"
                >
                  <BookOpenCheck className="h-3.5 w-3.5 text-brass-700" />
                  <span>Writer Login</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('owner-login')}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-ink-600 transition-colors hover:text-ink-950"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Owner Login</span>
                </button>
              </div>

              <span className="eyebrow">Writer Account</span>
              <h2 className="mt-2 font-serif text-xl font-semibold text-ink-950 sm:text-2xl">
                Sign in to track your chapters
              </h2>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="writer-login-id" className="field-label">
                    Writer Login ID *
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
                      className="field pl-10"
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
                      className="field pr-10 pl-10"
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

              <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-sand-200 pt-5 text-center text-xs text-ink-600 sm:flex-row sm:text-left">
                <span>Are you the Website Owner?</span>
                <button
                  type="button"
                  onClick={() => onNavigate('owner-login')}
                  className="inline-flex items-center gap-1.5 font-semibold text-ink-950 transition-colors hover:text-brass-700"
                >
                  <ShieldCheck className="h-4 w-4 text-brass-700" />
                  Go to Website Owner Login →
                </button>
              </div>
            </div>

            {/* Right: Writer Demo Credentials & Features */}
            <div className="rn-writer-info-card p-6 sm:p-7 lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-brass-700 uppercase">
                <KeyRound className="h-4 w-4" aria-hidden="true" />
                Demo Writer Credentials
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
                Quick Dummy Login (user1)
              </button>

              <ul className="mt-6 space-y-2.5 border-t border-sand-200 pt-5 text-[13px] text-ink-700">
                {[
                  'Upload PDF or Word chapters to any of the 10 open books',
                  'Track Website Owner approval status in real time',
                  'Unlock the ₹1,000 / ₹2,000 payment page after approval',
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
      </section>
    </div>
  );
}
