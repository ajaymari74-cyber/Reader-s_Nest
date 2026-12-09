import {
  CheckCircle2,
  ChevronRight,
  CreditCard,
  FileText,
  IndianRupee,
  Lock,
  LogOut,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import PaymentCheckoutModal from '../components/PaymentCheckoutModal';
import './OwnerDashboardPage.css';

const FILTER_TABS = ['All', 'Pending Review', 'Approved', 'Paid', 'Rejected'];

export default function OwnerDashboardPage({
  currentUser,
  submissions,
  onNavigate,
  onOpenLogin,
  onLogout,
  onApprove,
  onReject,
  onCompletePayment,
}) {
  const [filterStatus, setFilterStatus] = useState('All');
  const [previewSubmission, setPreviewSubmission] = useState(null);

  if (!currentUser || currentUser.role !== 'owner') {
    return (
      <div className="rn-owner-page py-16 sm:py-24">
        <div className="shell">
          <div className="rn-owner-card mx-auto max-w-lg p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-ink-950 text-brass-300">
              <Lock className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="mt-4 font-serif text-2xl font-semibold text-ink-950">
              Editorial Board Sign In Required
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">
              Sign in with Editorial Board credentials (<strong>admin</strong> /{' '}
              <strong>admin123</strong>) to review and approve submitted book
              chapters.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={() => onOpenLogin('owner')}
                className="btn btn-primary"
              >
                Go to Editorial Login
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="btn btn-secondary"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const pendingCount = submissions.filter(
    (s) => s.status === 'Pending Review'
  ).length;
  const approvedUnpaidCount = submissions.filter(
    (s) => s.status === 'Approved' && !s.isPaid
  ).length;
  const paidRevenue = submissions
    .filter((s) => s.isPaid)
    .reduce((sum, s) => sum + s.feeAmount, 0);

  const filteredSubmissions = submissions.filter((item) => {
    if (filterStatus === 'All') return true;
    if (filterStatus === 'Paid') return Boolean(item.isPaid);
    return item.status === filterStatus;
  });

  const activePreview = previewSubmission
    ? submissions.find((s) => s.id === previewSubmission.id) ||
      previewSubmission
    : null;

  return (
    <div className="rn-owner-page">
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
            <ChevronRight className="h-3.5 w-3.5 text-sand-400" />
            <span className="text-brass-300">Editorial Approval Desk</span>
          </nav>

          <div className="mt-4 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-semibold text-brass-300">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Signed in as {currentUser.id} ({currentUser.displayName})
              </div>
              <h1 className="display-lg mt-3 text-white">
                Editorial Approval &amp; Settlement Desk
              </h1>
              <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-sand-200">
                Approving a submitted chapter reserves its slot in the edited
                volume and unlocks the payment page inside the author’s
                submission portal.
              </p>
            </div>

            <button
              type="button"
              onClick={onLogout}
              className="btn btn-outline-light h-10 self-start rounded-full px-5 text-xs sm:text-sm lg:self-auto"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Sign Out
            </button>
          </div>
        </div>
      </div>

      <section className="py-10 sm:py-14">
        <div className="shell">
          {/* KPI Strip */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            <div className="rounded-xl border border-sand-200 bg-paper p-4 shadow-2xs">
              <span className="block text-[11px] font-bold tracking-wider text-ink-500 uppercase">
                Total Submissions
              </span>
              <span className="mt-1 block font-serif text-2xl font-bold text-ink-950">
                {submissions.length}
              </span>
            </div>
            <div className="rounded-xl border border-brass-200 bg-brass-50 p-4 shadow-2xs">
              <span className="block text-[11px] font-bold tracking-wider text-brass-700 uppercase">
                Pending Approval
              </span>
              <span className="mt-1 block font-serif text-2xl font-bold text-ink-950">
                {pendingCount}
              </span>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 shadow-2xs">
              <span className="block text-[11px] font-bold tracking-wider text-emerald-800 uppercase">
                Approved (Unpaid)
              </span>
              <span className="mt-1 block font-serif text-2xl font-bold text-emerald-950">
                {approvedUnpaidCount}
              </span>
            </div>
            <div className="rounded-xl border border-sand-200 bg-paper p-4 shadow-2xs">
              <span className="block text-[11px] font-bold tracking-wider text-ink-500 uppercase">
                Collected Revenue
              </span>
              <span className="mt-1 block font-serif text-2xl font-bold text-ink-950">
                ₹{paidRevenue.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="no-scrollbar mt-7 flex items-center gap-2 overflow-x-auto border-b border-sand-200 pb-3">
            {FILTER_TABS.map((tab) => {
              const active = filterStatus === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilterStatus(tab)}
                  className={`shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-ink-950 text-white'
                      : 'border border-sand-300 bg-paper text-ink-700 hover:bg-sand-50'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Submissions List */}
          <div className="mt-6 space-y-4">
            {filteredSubmissions.map((item) => {
              const isPending = item.status === 'Pending Review';
              const isApproved = item.status === 'Approved';
              const isPaid = Boolean(item.isPaid);

              return (
                <article key={item.id} className="rn-owner-card p-5 sm:p-6">
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                    <div className="flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-ink-950 px-2 py-0.5 font-mono text-xs font-semibold text-brass-300">
                          {item.id}
                        </span>
                        <span className="rounded bg-sand-50 px-2 py-0.5 text-xs font-semibold text-ink-700 ring-1 ring-sand-200">
                          Slot {String(item.slotNumber).padStart(2, '0')}
                        </span>
                        <span className="rounded bg-sand-50 px-2 py-0.5 text-xs font-medium text-ink-600">
                          Account: {item.submittedBy}
                        </span>

                        {isPending && (
                          <span className="rounded bg-brass-100 px-2.5 py-0.5 text-xs font-bold text-brass-700">
                            Pending Review
                          </span>
                        )}
                        {isApproved && (
                          <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {isPaid
                              ? `Paid (${item.paymentTxnId})`
                              : 'Approved · Payment Unlocked for Author'}
                          </span>
                        )}
                        {item.status === 'Rejected' && (
                          <span className="inline-flex items-center gap-1 rounded bg-rose-100 px-2.5 py-0.5 text-xs font-bold text-rose-800">
                            <XCircle className="h-3.5 w-3.5" />
                            Rejected
                          </span>
                        )}
                      </div>

                      <h2 className="font-serif text-lg font-semibold text-ink-950 sm:text-xl">
                        {item.chapterTitle}
                      </h2>
                      <p className="text-xs font-semibold text-brass-700">
                        Volume: {item.bookTitle}
                      </p>

                      <div className="flex flex-wrap gap-x-5 gap-y-1 pt-1 text-xs text-ink-600">
                        <span>
                          <strong className="text-ink-900">Author:</strong>{' '}
                          {item.authorName} ({item.designationCollege})
                        </span>
                        {item.hasCoAuthor && (
                          <span className="rounded bg-brass-50 px-2 py-0.5 font-semibold text-brass-700 ring-1 ring-brass-200">
                            Co-Author: {item.coAuthorName}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-ink-500">
                        <span>{item.email}</span>
                        <span>{item.whatsapp}</span>
                        <span className="inline-flex items-center gap-1 font-medium text-ink-700">
                          <FileText className="h-3.5 w-3.5 text-brass-700" />
                          {item.fileName} ({item.fileSize})
                        </span>
                      </div>
                    </div>

                    {/* Fee & Owner Actions */}
                    <div className="flex shrink-0 flex-col items-start gap-3 border-t border-sand-200 pt-3 lg:items-end lg:border-t-0 lg:pt-0">
                      <div className="text-left lg:text-right">
                        <span className="block text-[11px] font-bold text-ink-500 uppercase">
                          Chapter Fee
                        </span>
                        <span className="inline-flex items-center font-serif text-2xl font-bold text-ink-950">
                          <IndianRupee className="h-4 w-4 text-brass-700" />
                          {item.feeAmount.toLocaleString('en-IN')}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {isPending && (
                          <>
                            <button
                              type="button"
                              onClick={() => onApprove(item.id)}
                              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-emerald-600 px-4 text-xs font-bold text-white transition-colors hover:bg-emerald-700"
                            >
                              <CheckCircle2 className="h-4 w-4" />
                              Approve &amp; Unlock Payment
                            </button>
                            <button
                              type="button"
                              onClick={() => onReject(item.id)}
                              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                            >
                              <XCircle className="h-4 w-4" />
                              Reject
                            </button>
                          </>
                        )}

                        {isApproved && (
                          <button
                            type="button"
                            onClick={() => setPreviewSubmission(item)}
                            className="btn btn-primary h-10 text-xs"
                          >
                            <CreditCard className="h-4 w-4 text-brass-300" />
                            {isPaid
                              ? 'View Paid Receipt'
                              : 'Preview Author Payment Page'}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <PaymentCheckoutModal
        submission={activePreview}
        onClose={() => setPreviewSubmission(null)}
        onCompletePayment={onCompletePayment}
      />
    </div>
  );
}
