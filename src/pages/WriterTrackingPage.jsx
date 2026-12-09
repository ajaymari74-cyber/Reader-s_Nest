import {
  BookOpenCheck,
  CheckCircle2,
  ChevronRight,
  Clock3,
  CreditCard,
  FileText,
  IndianRupee,
  Lock,
  LogOut,
  Upload,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import PaymentCheckoutModal from '../components/PaymentCheckoutModal';
import './WriterTrackingPage.css';

export default function WriterTrackingPage({
  currentUser,
  submissions,
  onNavigate,
  onOpenLogin,
  onLogout,
  onOpenUpload,
  onCompletePayment,
}) {
  const [selectedSubmissionForPay, setSelectedSubmissionForPay] =
    useState(null);

  if (!currentUser || currentUser.role !== 'writer') {
    return (
      <div className="rn-tracking-page py-16 sm:py-24">
        <div className="shell">
          <div className="rn-tracking-card mx-auto max-w-lg p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brass-50 text-brass-700 ring-1 ring-brass-200">
              <Lock className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="mt-4 font-serif text-2xl font-semibold text-ink-950">
              Book Chapter Writer Login Required
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">
              Sign in with your writer account (<strong>user1</strong> /{' '}
              <strong>user123</strong>) to track owner approval status and
              access your payment page.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={() => onOpenLogin('writer')}
                className="btn btn-primary"
              >
                Go to Writer Login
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

  const mySubmissions = submissions.filter(
    (item) => item.submittedBy === currentUser.id || item.submittedBy === 'user1'
  );

  const pendingCount = mySubmissions.filter(
    (s) => s.status === 'Pending Review'
  ).length;
  const approvedUnpaidCount = mySubmissions.filter(
    (s) => s.status === 'Approved' && !s.isPaid
  ).length;
  const paidCount = mySubmissions.filter((s) => s.isPaid).length;

  const activePaymentSubmission = selectedSubmissionForPay
    ? mySubmissions.find((s) => s.id === selectedSubmissionForPay.id) ||
      selectedSubmissionForPay
    : null;

  return (
    <div className="rn-tracking-page">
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
            <span className="text-brass-300">Writer Chapter Tracking</span>
          </nav>

          <div className="mt-4 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-semibold text-brass-300">
                <BookOpenCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Signed in as {currentUser.id} ({currentUser.displayName})
              </div>
              <h1 className="display-lg mt-3 text-white">
                Chapter Uploader Tracking &amp; Payment
              </h1>
              <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-sand-200">
                Track each uploaded PDF or Word chapter through Website Owner
                review. Once approved, your payment button unlocks right here.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onOpenUpload()}
                className="btn btn-accent h-10 rounded-full px-5 text-xs sm:text-sm"
              >
                <Upload className="h-4 w-4" aria-hidden="true" />
                Upload New Chapter
              </button>
              <button
                type="button"
                onClick={onLogout}
                className="btn btn-outline-light h-10 rounded-full px-4 text-xs sm:text-sm"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <section className="py-10 sm:py-14">
        <div className="shell">
          {/* KPI Summary Strip */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            <div className="rounded-xl border border-sand-200 bg-paper p-4 shadow-2xs">
              <span className="block text-[11px] font-bold tracking-wider text-ink-500 uppercase">
                Uploaded Chapters
              </span>
              <span className="mt-1 block font-serif text-2xl font-bold text-ink-950">
                {mySubmissions.length}
              </span>
            </div>
            <div className="rounded-xl border border-brass-200 bg-brass-50 p-4 shadow-2xs">
              <span className="block text-[11px] font-bold tracking-wider text-brass-700 uppercase">
                Awaiting Owner
              </span>
              <span className="mt-1 block font-serif text-2xl font-bold text-ink-950">
                {pendingCount}
              </span>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 shadow-2xs">
              <span className="block text-[11px] font-bold tracking-wider text-emerald-800 uppercase">
                Ready for Payment
              </span>
              <span className="mt-1 block font-serif text-2xl font-bold text-emerald-950">
                {approvedUnpaidCount}
              </span>
            </div>
            <div className="rounded-xl border border-sand-200 bg-paper p-4 shadow-2xs">
              <span className="block text-[11px] font-bold tracking-wider text-ink-500 uppercase">
                Paid &amp; Confirmed
              </span>
              <span className="mt-1 block font-serif text-2xl font-bold text-ink-950">
                {paidCount}
              </span>
            </div>
          </div>

          {/* Chapter Tracking Cards */}
          <div className="mt-8 space-y-5">
            {mySubmissions.length === 0 ? (
              <div className="rn-tracking-card p-10 text-center">
                <FileText className="mx-auto h-10 w-10 text-ink-400" />
                <h2 className="mt-3 font-serif text-xl font-semibold text-ink-950">
                  No chapters uploaded yet
                </h2>
                <p className="mt-1.5 text-sm text-ink-600">
                  Upload your first book chapter manuscript to track Website
                  Owner approval and unlock payment.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenUpload()}
                  className="btn btn-primary mt-5"
                >
                  Upload Chapter
                </button>
              </div>
            ) : (
              mySubmissions.map((item) => {
                const isPending = item.status === 'Pending Review';
                const isApproved = item.status === 'Approved';
                const isRejected = item.status === 'Rejected';
                const isPaid = Boolean(item.isPaid);

                const steps = [
                  { label: 'Uploaded', done: true },
                  { label: 'Sent to Owner', done: true },
                  {
                    label: isRejected ? 'Rejected' : 'Owner Approved',
                    done: isApproved,
                    rejected: isRejected,
                  },
                  { label: 'Payment Done', done: isPaid },
                ];

                return (
                  <article key={item.id} className="rn-tracking-card p-5 sm:p-6">
                    <div className="flex flex-col justify-between gap-4 border-b border-sand-200 pb-4 lg:flex-row lg:items-start">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded bg-ink-950 px-2 py-0.5 font-mono text-xs font-semibold text-brass-300">
                            {item.id}
                          </span>
                          <span className="rounded bg-sand-50 px-2 py-0.5 text-xs font-semibold text-ink-700 ring-1 ring-sand-200">
                            Slot {String(item.slotNumber).padStart(2, '0')}
                          </span>
                          {isPending && (
                            <span className="inline-flex items-center gap-1 rounded bg-brass-100 px-2.5 py-0.5 text-xs font-bold text-brass-700">
                              <Clock3 className="h-3.5 w-3.5" />
                              Sent to Website Owner · Pending Approval
                            </span>
                          )}
                          {isApproved && !isPaid && (
                            <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Approved by Owner · Payment Unlocked
                            </span>
                          )}
                          {isPaid && (
                            <span className="inline-flex items-center gap-1 rounded bg-emerald-600 px-2.5 py-0.5 text-xs font-bold text-white">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Paid &amp; Confirmed
                            </span>
                          )}
                          {isRejected && (
                            <span className="inline-flex items-center gap-1 rounded bg-rose-100 px-2.5 py-0.5 text-xs font-bold text-rose-800">
                              <XCircle className="h-3.5 w-3.5" />
                              Rejected by Owner
                            </span>
                          )}
                        </div>

                        <h2 className="font-serif text-xl font-semibold text-ink-950">
                          {item.chapterTitle}
                        </h2>
                        <p className="text-xs font-semibold text-brass-700">
                          Volume: {item.bookTitle}
                        </p>
                        <p className="text-xs text-ink-600">
                          File: <strong>{item.fileName}</strong> ({item.fileSize})
                          · Submitted: {item.submittedAt}
                        </p>
                      </div>

                      <div className="shrink-0 text-left lg:text-right">
                        <span className="block text-[11px] font-bold tracking-wider text-ink-500 uppercase">
                          Publication Fee
                        </span>
                        <span className="inline-flex items-center font-serif text-2xl font-bold text-ink-950">
                          <IndianRupee className="h-4 w-4 text-brass-700" />
                          {item.feeAmount.toLocaleString('en-IN')}
                        </span>
                        <span className="block text-[11px] text-ink-500">
                          {item.hasCoAuthor
                            ? 'Author + Co-Author'
                            : 'Single Author'}
                        </span>
                      </div>
                    </div>

                    {/* 4-Step Progress Tracker */}
                    <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {steps.map((step, index) => (
                        <div
                          key={step.label}
                          className={`rounded-xl border p-3 ${
                            step.rejected
                              ? 'border-rose-200 bg-rose-50 text-rose-900'
                              : step.done
                                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                                : 'border-sand-200 bg-canvas text-ink-500'
                          }`}
                        >
                          <div className="flex items-center justify-between text-[11px] font-bold uppercase">
                            <span>Step 0{index + 1}</span>
                            {step.done && !step.rejected && (
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                            )}
                            {step.rejected && (
                              <XCircle className="h-3.5 w-3.5 text-rose-600" />
                            )}
                          </div>
                          <p className="mt-1 text-xs font-semibold">
                            {step.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Action / Payment Gate Box */}
                    <div className="mt-5 flex flex-col justify-between gap-3 rounded-xl border border-sand-200 bg-canvas p-4 sm:flex-row sm:items-center">
                      {isPending && (
                        <>
                          <p className="text-xs leading-relaxed text-ink-700 sm:text-sm">
                            Your chapter is currently with the{' '}
                            <strong>Website Owner (admin)</strong> for
                            approval. The payment page will unlock here as soon
                            as it is approved.
                          </p>
                          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-sand-300 bg-paper px-3.5 py-2 text-xs font-semibold text-ink-500">
                            <Lock className="h-3.5 w-3.5" />
                            Payment Locked Until Approval
                          </span>
                        </>
                      )}

                      {isApproved && !isPaid && (
                        <>
                          <p className="text-xs leading-relaxed text-emerald-900 sm:text-sm">
                            <strong>Approved by Website Owner!</strong> Proceed
                            to the payment page to settle{' '}
                            <strong>
                              ₹{item.feeAmount.toLocaleString('en-IN')}
                            </strong>{' '}
                            and finalize ISBN publishing.
                          </p>
                          <button
                            type="button"
                            onClick={() => setSelectedSubmissionForPay(item)}
                            className="btn btn-accent shrink-0"
                          >
                            <CreditCard className="h-4 w-4" aria-hidden="true" />
                            Proceed to Payment Page (₹
                            {item.feeAmount.toLocaleString('en-IN')})
                          </button>
                        </>
                      )}

                      {isPaid && (
                        <>
                          <p className="text-xs leading-relaxed text-emerald-900 sm:text-sm">
                            <strong>Payment Completed!</strong> Transaction{' '}
                            <span className="font-mono font-semibold">
                              {item.paymentTxnId}
                            </span>{' '}
                            verified. Your chapter is confirmed for ISBN print.
                          </p>
                          <button
                            type="button"
                            onClick={() => setSelectedSubmissionForPay(item)}
                            className="btn btn-secondary shrink-0"
                          >
                            View Payment Receipt
                          </button>
                        </>
                      )}

                      {isRejected && (
                        <>
                          <p className="text-xs leading-relaxed text-rose-800 sm:text-sm">
                            This draft requires revision before publication. You
                            can upload a revised chapter manuscript anytime.
                          </p>
                          <button
                            type="button"
                            onClick={() => onOpenUpload(item.bookId)}
                            className="btn btn-primary shrink-0"
                          >
                            Upload Revised Chapter
                          </button>
                        </>
                      )}
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </section>

      <PaymentCheckoutModal
        submission={activePaymentSubmission}
        onClose={() => setSelectedSubmissionForPay(null)}
        onCompletePayment={onCompletePayment}
      />
    </div>
  );
}
