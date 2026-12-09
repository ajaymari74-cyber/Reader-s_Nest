import {
  AlertCircle,
  ArrowRight,
  BookOpenCheck,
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
      `Invalid credentials for ${activeAccount.displayName}. Expected Login ID: "${activeAccount.id}" and Password: "${activeAccount.password}".`
    );
  };

  const handleDummyLogin = (account) => {
    setErrorMsg('');
    onLoginSuccess(account);
  };

  return (
    <div className="rn-login-page">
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
            <span className="text-brass-300">Portal Login</span>
          </nav>

          <div className="mt-4 max-w-2xl">
            <h1 className="display-lg text-white">
              Author &amp; Website Owner Portal Login
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-sand-200">
              Sign in as a Book Chapter Uploader to track approvals and complete
              payment, or sign in as the Website Owner to approve submitted
              chapters.
            </p>
          </div>
        </div>
      </div>

      <section className="py-10 sm:py-16">
        <div className="shell">
          <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left: Main Login Form */}
            <div className="rn-login-card p-6 sm:p-8 lg:col-span-7">
              <span className="eyebrow">Portal Access</span>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-ink-950">
                Choose your account role
              </h2>

              {/* Two Role Tabs */}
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
                      Book Chapter Uploader
                    </span>
                    <span
                      className={`block text-[11.5px] ${
                        selectedRole === 'writer'
                          ? 'text-sand-200'
                          : 'text-ink-500'
                      }`}
                    >
                      Writer · Tracking &amp; Payment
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
                      Website Owner (Admin)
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
                      className="field pl-10"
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

                <button
                  type="submit"
                  className="btn btn-primary btn-lg w-full"
                >
                  Sign In to {activeAccount.displayName}
                  <ArrowRight className="h-4 w-4 text-brass-300" />
                </button>
              </form>
            </div>

            {/* Right: Instant Dummy Login Options */}
            <div className="space-y-4 lg:col-span-5">
              <div className="rn-login-card p-6">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-brass-700 uppercase">
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                  Quick Dummy Login Access
                </div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink-600">
                  Use these test credentials or click directly to preview the
                  upload, owner approval, and payment workflow.
                </p>

                {/* Book Writer Card */}
                <div className="rn-demo-cred-box mt-4 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-ink-950">
                      <BookOpenCheck className="h-4 w-4 text-brass-700" />
                      Book Chapter Writer
                    </span>
                    <span className="rounded bg-emerald-100 px-2 py-0.5 text-[10.5px] font-bold text-emerald-800">
                      Uploader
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
                    onClick={() => handleDummyLogin(DEMO_ACCOUNTS.writer)}
                    className="btn btn-accent mt-3 h-10 w-full text-[12.5px]"
                  >
                    Quick Login as Writer (user1)
                  </button>
                </div>

                {/* Website Owner Card */}
                <div className="rn-demo-cred-box mt-4 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-ink-950">
                      <ShieldCheck className="h-4 w-4 text-ink-900" />
                      Website Owner (Admin)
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
                    onClick={() => handleDummyLogin(DEMO_ACCOUNTS.owner)}
                    className="btn btn-primary mt-3 h-10 w-full text-[12.5px]"
                  >
                    Quick Login as Website Owner (admin)
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
