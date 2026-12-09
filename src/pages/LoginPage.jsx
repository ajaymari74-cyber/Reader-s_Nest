import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  ShieldCheck,
  User,
} from 'lucide-react';
import { useState } from 'react';
import { DEMO_ACCOUNTS } from '../data/booksData';
import './LoginPage.css';

export default function LoginPage({
  initialRole = 'writer',
  onLoginSuccess,
  onNavigate,
}) {
  const [selectedRole, setSelectedRole] = useState(initialRole);
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const activeAccount =
    selectedRole === 'owner' ? DEMO_ACCOUNTS.owner : DEMO_ACCOUNTS.writer;

  const handleRoleSwitch = (role) => {
    setSelectedRole(role);
    setLoginId('');
    setPassword('');
    setErrorMsg('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedId = loginId.trim();

    if (
      trimmedId === activeAccount.id &&
      password === activeAccount.password
    ) {
      setErrorMsg('');
      onLoginSuccess(activeAccount);
      return;
    }

    setErrorMsg(
      `Invalid credentials for ${activeAccount.displayName}. Use Login ID "${activeAccount.id}" and Password "${activeAccount.password}".`
    );
  };

  return (
    <div className="rn-login-shell">
      <header className="border-b border-sand-200 bg-paper/95 backdrop-blur-md">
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

      <div className="shell flex flex-1 items-center py-8 sm:py-12">
        <div className="mx-auto w-full max-w-5xl">
          <div className="mb-6 text-center">
            <h1 className="display-md text-ink-950">
              Author &amp; Editorial Portal Sign In
            </h1>
            <p className="mx-auto mt-1.5 max-w-lg text-sm text-ink-600">
              Sign in as an Author to track chapter approvals and payments, or
              as the Editorial Board to review manuscripts.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            {/* Left: Main Login Form */}
            <div className="rn-login-card p-5 sm:p-8 lg:col-span-7">
              <span className="eyebrow">Portal Access</span>
              <h2 className="mt-2 font-serif text-xl font-semibold text-ink-950 sm:text-2xl">
                Select your account role
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => handleRoleSwitch('writer')}
                  className={`rn-login-role-tab flex items-center gap-3 rounded-xl p-3.5 text-left ${
                    selectedRole === 'writer' ? 'rn-login-role-tab--active' : ''
                  }`}
                >
                  <BookOpenCheck
                    className={`h-5 w-5 shrink-0 ${
                      selectedRole === 'writer'
                        ? 'text-brass-300'
                        : 'text-brass-700'
                    }`}
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block text-[13px] font-bold">
                      Author / Contributor
                    </span>
                    <span
                      className={`block text-[11.5px] ${
                        selectedRole === 'writer'
                          ? 'text-sand-200'
                          : 'text-ink-500'
                      }`}
                    >
                      Chapter Tracking &amp; Payment
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleRoleSwitch('owner')}
                  className={`rn-login-role-tab flex items-center gap-3 rounded-xl p-3.5 text-left ${
                    selectedRole === 'owner' ? 'rn-login-role-tab--active' : ''
                  }`}
                >
                  <ShieldCheck
                    className={`h-5 w-5 shrink-0 ${
                      selectedRole === 'owner'
                        ? 'text-brass-300'
                        : 'text-brass-700'
                    }`}
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block text-[13px] font-bold">
                      Editorial Board
                    </span>
                    <span
                      className={`block text-[11.5px] ${
                        selectedRole === 'owner'
                          ? 'text-sand-200'
                          : 'text-ink-500'
                      }`}
                    >
                      Review &amp; Approve Chapters
                    </span>
                  </div>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="portal-login-id" className="field-label">
                    Login ID ({activeAccount.displayName}) *
                  </label>
                  <div className="relative">
                    <User
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-400"
                      aria-hidden="true"
                    />
                    <input
                      id="portal-login-id"
                      type="text"
                      required
                      value={loginId}
                      onChange={(event) => setLoginId(event.target.value)}
                      placeholder={
                        selectedRole === 'owner'
                          ? 'Enter admin'
                          : 'Enter user1'
                      }
                      className="field h-11 pl-10"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="portal-password" className="field-label">
                    Password *
                  </label>
                  <div className="relative">
                    <Lock
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-400"
                      aria-hidden="true"
                    />
                    <input
                      id="portal-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder={
                        selectedRole === 'owner'
                          ? 'Enter admin123'
                          : 'Enter user123'
                      }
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
                  Sign In to {activeAccount.displayName}
                  <ArrowRight className="h-4 w-4 text-brass-300" />
                </button>
              </form>
            </div>

            {/* Right: Instant Demo Credentials */}
            <div className="rn-login-card p-5 sm:p-6 lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-brass-700 uppercase">
                <KeyRound className="h-4 w-4" aria-hidden="true" />
                Demo Account Credentials
              </div>

              <div className="rn-demo-cred-box mt-4 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-ink-950">
                    <BookOpenCheck className="h-4 w-4 text-brass-700" />
                    Author / Contributor
                  </span>
                  <span className="rounded bg-emerald-100 px-2 py-0.5 text-[10.5px] font-bold text-emerald-800">
                    Submissions
                  </span>
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-lg border border-sand-200 bg-paper px-2.5 py-1.5">
                    <span className="block text-[10px] text-ink-500 uppercase">
                      Login ID
                    </span>
                    <span className="font-mono font-bold text-ink-950">
                      {DEMO_ACCOUNTS.writer.id}
                    </span>
                  </div>
                  <div className="rounded-lg border border-sand-200 bg-paper px-2.5 py-1.5">
                    <span className="block text-[10px] text-ink-500 uppercase">
                      Password
                    </span>
                    <span className="font-mono font-bold text-ink-950">
                      {DEMO_ACCOUNTS.writer.password}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onLoginSuccess(DEMO_ACCOUNTS.writer)}
                  className="btn btn-accent mt-3 h-10 w-full text-[12.5px]"
                >
                  Sign In as Author ({DEMO_ACCOUNTS.writer.id})
                </button>
              </div>

              <div className="rn-demo-cred-box mt-4 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-ink-950">
                    <ShieldCheck className="h-4 w-4 text-ink-900" />
                    Editorial Board
                  </span>
                  <span className="rounded bg-brass-100 px-2 py-0.5 text-[10.5px] font-bold text-brass-700">
                    Approval Desk
                  </span>
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-lg border border-sand-200 bg-paper px-2.5 py-1.5">
                    <span className="block text-[10px] text-ink-500 uppercase">
                      Login ID
                    </span>
                    <span className="font-mono font-bold text-ink-950">
                      {DEMO_ACCOUNTS.owner.id}
                    </span>
                  </div>
                  <div className="rounded-lg border border-sand-200 bg-paper px-2.5 py-1.5">
                    <span className="block text-[10px] text-ink-500 uppercase">
                      Password
                    </span>
                    <span className="font-mono font-bold text-ink-950">
                      {DEMO_ACCOUNTS.owner.password}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onLoginSuccess(DEMO_ACCOUNTS.owner)}
                  className="btn btn-primary mt-3 h-10 w-full text-[12.5px]"
                >
                  Sign In as Editorial Admin ({DEMO_ACCOUNTS.owner.id})
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="border-t border-sand-200 bg-paper py-4 text-center text-xs text-ink-500">
        © 2026 Readers Nest Publication
      </footer>
    </div>
  );
}
