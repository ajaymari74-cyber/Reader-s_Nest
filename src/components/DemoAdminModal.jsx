import {
  Building2,
  CheckCircle2,
  CreditCard,
  FileText,
  IndianRupee,
  Landmark,
  Lock,
  Mail,
  QrCode,
  ShieldCheck,
  Smartphone,
  X,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';

export default function DemoAdminModal({
  isOpen,
  submissions,
  onClose,
  onApprove,
  onReject,
}) {
  const [filterStatus, setFilterStatus] = useState('All');
  const [previewSubmission, setPreviewSubmission] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [paymentCompletedIds, setPaymentCompletedIds] = useState({});

  if (!isOpen) return null;

  const pendingCount = submissions.filter(
    (s) => s.status === 'Pending Review'
  ).length;
  const approvedCount = submissions.filter(
    (s) => s.status === 'Approved'
  ).length;
  const approvedValue = submissions
    .filter((s) => s.status === 'Approved')
    .reduce((sum, s) => sum + s.feeAmount, 0);

  const filteredSubmissions =
    filterStatus === 'All'
      ? submissions
      : submissions.filter((s) => s.status === filterStatus);

  const handleApproveClick = (submission) => {
    onApprove(submission.id);
    setPreviewSubmission({ ...submission, status: 'Approved' });
  };

  const handleSimulatePayment = (submissionId) => {
    setPaymentCompletedIds((prev) => ({
      ...prev,
      [submissionId]: true,
    }));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/75 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[93vh] w-full max-w-6xl flex-col overflow-hidden rounded-t-2xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-[#0F172A] px-5 py-4 text-white sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold tracking-wider text-amber-400 uppercase">
                Readers Nest Editorial Portal
              </span>
              <h3 className="font-serif text-lg font-bold text-white sm:text-xl">
                Manuscript Review &amp; Payment Link Dispatch
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close editorial portal"
            className="rounded-lg bg-white/10 p-2 text-slate-300 hover:bg-white/20 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* KPI Bar & Filters */}
        <div className="border-b border-slate-200 bg-[#F8FAFC] px-5 py-4 sm:px-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5">
              <span className="block text-[11px] font-semibold text-slate-500 uppercase">
                Total Manuscripts
              </span>
              <span className="mt-0.5 block font-serif text-xl font-bold text-slate-900">
                {submissions.length}
              </span>
            </div>
            <div className="rounded-lg border border-amber-200 bg-amber-50/60 px-3.5 py-2.5">
              <span className="block text-[11px] font-semibold text-amber-800 uppercase">
                Pending Review
              </span>
              <span className="mt-0.5 block font-serif text-xl font-bold text-amber-900">
                {pendingCount}
              </span>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 px-3.5 py-2.5">
              <span className="block text-[11px] font-semibold text-emerald-800 uppercase">
                Approved Chapters
              </span>
              <span className="mt-0.5 block font-serif text-xl font-bold text-emerald-900">
                {approvedCount}
              </span>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5">
              <span className="block text-[11px] font-semibold text-slate-500 uppercase">
                Approved Fee Value
              </span>
              <span className="mt-0.5 block font-serif text-xl font-bold text-slate-900">
                ₹{approvedValue.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="no-scrollbar flex w-full items-center gap-2 overflow-x-auto pb-1 sm:w-auto">
              {['All', 'Pending Review', 'Approved', 'Rejected'].map((tab) => {
                const active = filterStatus === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilterStatus(tab)}
                    className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#0F172A] text-white'
                        : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-slate-500">
              Approving a chapter reserves its book slot and opens the author
              Email &amp; Razorpay payment preview.
            </p>
          </div>
        </div>

        {/* Submissions List */}
        <div className="custom-scrollbar flex-1 overflow-y-auto p-5 sm:p-6">
          <div className="space-y-3.5">
            {filteredSubmissions.map((item) => {
              const isPending = item.status === 'Pending Review';
              const isApproved = item.status === 'Approved';
              const isPaid = Boolean(paymentCompletedIds[item.id]);

              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-white p-4 transition-shadow hover:shadow-md sm:p-5"
                >
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                    <div className="flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-slate-900 px-2 py-0.5 font-mono text-xs font-semibold text-amber-300">
                          {item.id}
                        </span>
                        <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                          Slot {String(item.slotNumber).padStart(2, '0')}
                        </span>

                        {isPending && (
                          <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-800">
                            Pending Review
                          </span>
                        )}
                        {isApproved && (
                          <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {isPaid
                              ? 'Approved & Paid'
                              : 'Approved • Payment Link Sent'}
                          </span>
                        )}
                        {item.status === 'Rejected' && (
                          <span className="inline-flex items-center gap-1 rounded bg-rose-100 px-2 py-0.5 text-xs font-bold text-rose-800">
                            <XCircle className="h-3.5 w-3.5" />
                            Rejected
                          </span>
                        )}

                        <span className="text-xs text-slate-400">
                          {item.submittedAt}
                        </span>
                      </div>

                      <h4 className="font-serif text-base font-bold text-slate-900 sm:text-lg">
                        {item.chapterTitle}
                      </h4>

                      <p className="text-xs font-semibold text-amber-700">
                        Volume: {item.bookTitle}
                      </p>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-slate-600">
                        <span>
                          <strong className="text-slate-800">Author:</strong>{' '}
                          {item.authorName} ({item.designationCollege})
                        </span>
                        {item.hasCoAuthor && (
                          <span className="rounded bg-amber-50 px-2 py-0.5 font-semibold text-amber-900 ring-1 ring-amber-200">
                            Co-Author: {item.coAuthorName || 'Included'}
                          </span>
                        )}
                        {item.editorialRole &&
                          item.editorialRole !== 'Chapter Author Only' && (
                            <span className="rounded bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                              {item.editorialRole}
                            </span>
                          )}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                        <span>{item.email}</span>
                        <span>{item.whatsapp}</span>
                        <span className="inline-flex items-center gap-1 font-medium text-slate-700">
                          <FileText className="h-3.5 w-3.5 text-amber-600" />
                          {item.fileName} ({item.fileSize})
                        </span>
                      </div>
                    </div>

                    {/* Fee & Actions */}
                    <div className="flex shrink-0 flex-col items-start gap-3 border-t border-slate-100 pt-3 lg:items-end lg:border-t-0 lg:pt-0">
                      <div className="text-left lg:text-right">
                        <span className="block text-[11px] font-semibold text-slate-500 uppercase">
                          Chapter Fee
                        </span>
                        <span className="inline-flex items-center text-xl font-bold text-slate-900">
                          <IndianRupee className="h-4 w-4 text-amber-600" />
                          {item.feeAmount.toLocaleString('en-IN')}
                        </span>
                        <span className="block text-[11px] text-slate-500">
                          {item.hasCoAuthor
                            ? 'Author + Co-Author'
                            : 'Single Author'}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {isPending && (
                          <>
                            <button
                              type="button"
                              onClick={() => handleApproveClick(item)}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                            >
                              <CheckCircle2 className="h-4 w-4" />
                              Approve Chapter
                            </button>
                            <button
                              type="button"
                              onClick={() => onReject(item.id)}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100"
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
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                          >
                            <CreditCard className="h-4 w-4 text-amber-400" />
                            View Email &amp; Razorpay Checkout
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Email + Razorpay Checkout Preview Modal */}
      {previewSubmission && (
        <div
          className="fixed inset-0 z-60 flex items-end justify-center bg-slate-950/80 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => setPreviewSubmission(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl border border-slate-700 bg-slate-100 shadow-2xl sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3.5 sm:px-6">
              <div>
                <span className="text-[11px] font-bold tracking-wider text-emerald-700 uppercase">
                  Approval Dispatch • {previewSubmission.id}
                </span>
                <h4 className="font-serif text-base font-bold text-slate-900 sm:text-lg">
                  Author Acceptance Email &amp; Razorpay Payment Checkout
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setPreviewSubmission(null)}
                aria-label="Close payment preview"
                className="rounded-lg bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="custom-scrollbar grid flex-1 gap-5 overflow-y-auto p-5 sm:p-6 lg:grid-cols-12">
              {/* Left: Automated Email */}
              <div className="flex flex-col rounded-xl border border-slate-200 bg-white shadow-xs lg:col-span-6">
                <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-3 text-xs font-semibold text-slate-800">
                  <Mail className="h-4 w-4 text-amber-600" />
                  Automated Email Sent to Author
                </div>

                <div className="space-y-3 p-5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  <div className="space-y-1 border-b border-slate-100 pb-3 text-xs text-slate-500">
                    <p>
                      <strong className="text-slate-700">From:</strong>{' '}
                      editorial@readersnestpublication.in
                    </p>
                    <p>
                      <strong className="text-slate-700">To:</strong>{' '}
                      {previewSubmission.email}
                    </p>
                    <p>
                      <strong className="text-slate-700">Subject:</strong>{' '}
                      Chapter Accepted ({previewSubmission.id}) — Payment Link
                      for ISBN Publication
                    </p>
                  </div>

                  <p>
                    Dear <strong>{previewSubmission.authorName}</strong>,
                  </p>
                  <p>
                    Your submitted chapter has been peer-reviewed and{' '}
                    <strong>accepted for publication</strong> by the Editorial
                    Board of Readers Nest Publication:
                  </p>

                  <div className="rounded-lg border border-amber-200 bg-amber-50/80 p-3 text-xs">
                    <p className="font-bold text-slate-900">
                      “{previewSubmission.chapterTitle}”
                    </p>
                    <p className="mt-1 text-slate-700">
                      Volume: {previewSubmission.bookTitle} • Slot{' '}
                      {String(previewSubmission.slotNumber).padStart(2, '0')}
                    </p>
                  </div>

                  <p>
                    Please complete the publication contribution of{' '}
                    <strong>
                      ₹{previewSubmission.feeAmount.toLocaleString('en-IN')}
                    </strong>{' '}
                    to proceed with ISBN indexing, typesetting, and Certificate
                    of Publication generation.
                  </p>

                  <p className="pt-2 text-xs text-slate-500">
                    Regards,
                    <br />
                    <strong className="text-slate-800">
                      Editorial Desk — Readers Nest Publication
                    </strong>
                    <br />
                    info@readersnestpublication.in • +91 96266 60242
                  </p>
                </div>
              </div>

              {/* Right: Razorpay Checkout */}
              <div className="overflow-hidden rounded-xl border border-slate-300 bg-white shadow-md lg:col-span-6">
                <div className="bg-[#0B2A5B] px-5 py-4 text-white">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 overflow-hidden rounded-lg bg-white p-0.5">
                        <img
                          src="/Reader's_Nest_logo.jpeg"
                          alt="Readers Nest Publication"
                          className="h-full w-full rounded object-cover"
                        />
                      </div>
                      <div>
                        <span className="block text-sm font-bold">
                          Readers Nest Publication
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-blue-200">
                          <ShieldCheck className="h-3 w-3 text-emerald-400" />
                          Razorpay Trusted Business
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="block text-[10px] tracking-wider text-blue-200 uppercase">
                        Payable
                      </span>
                      <span className="text-xl font-bold text-white">
                        ₹{previewSubmission.feeAmount.toLocaleString('en-IN')}.00
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-b border-slate-200 bg-blue-50 px-5 py-2 text-[11px] font-medium text-blue-950">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="h-3.5 w-3.5 text-blue-700" />
                    Settlement: Readers Nest Publication Bank A/C
                  </span>
                  <span className="font-mono text-[10px] text-blue-700">
                    {previewSubmission.id}
                  </span>
                </div>

                <div className="p-5">
                  {paymentCompletedIds[previewSubmission.id] ? (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                      <CheckCircle2 className="mx-auto h-11 w-11 text-emerald-600" />
                      <h5 className="mt-3 font-serif text-xl font-bold text-slate-900">
                        Payment Settled
                      </h5>
                      <p className="mt-1 text-xs text-slate-600">
                        ₹{previewSubmission.feeAmount.toLocaleString('en-IN')}.00
                        received and scheduled for settlement to Readers Nest
                        Publication.
                      </p>
                      <p className="mt-3 inline-block rounded bg-white px-3 py-1 font-mono text-[11px] font-semibold text-slate-700 ring-1 ring-emerald-200">
                        Txn ID: pay_RNP2026_{previewSubmission.id.slice(-3)}89A
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs">
                        <div className="flex justify-between text-slate-600">
                          <span>Chapter Processing &amp; ISBN Registration</span>
                          <span className="font-semibold text-slate-900">
                            ₹1,000.00
                          </span>
                        </div>
                        {previewSubmission.hasCoAuthor && (
                          <div className="mt-1.5 flex justify-between text-slate-600">
                            <span>Co-Author Certificate &amp; Attribution</span>
                            <span className="font-semibold text-slate-900">
                              ₹1,000.00
                            </span>
                          </div>
                        )}
                        <div className="mt-2 flex justify-between border-t border-slate-200 pt-2 font-bold text-slate-900">
                          <span>Total Payable</span>
                          <span>
                            ₹{previewSubmission.feeAmount.toLocaleString('en-IN')}
                            .00
                          </span>
                        </div>
                      </div>

                      <div className="mt-4">
                        <span className="block text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                          Payment Option
                        </span>
                        <div className="mt-2 grid grid-cols-3 gap-2">
                          {[
                            { id: 'upi', label: 'UPI / QR', icon: Smartphone },
                            { id: 'card', label: 'Cards', icon: CreditCard },
                            {
                              id: 'netbanking',
                              label: 'NetBanking',
                              icon: Landmark,
                            },
                          ].map((m) => {
                            const Icon = m.icon;
                            const active = paymentMethod === m.id;
                            return (
                              <button
                                key={m.id}
                                type="button"
                                onClick={() => setPaymentMethod(m.id)}
                                className={`flex flex-col items-center gap-1 rounded-lg border p-2.5 text-xs font-semibold transition-all ${
                                  active
                                    ? 'border-[#1E62D0] bg-blue-50 text-[#0B2A5B]'
                                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                                }`}
                              >
                                <Icon className="h-4 w-4" />
                                <span>{m.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="mt-4 rounded-lg border border-slate-200 bg-white p-3 text-xs text-slate-600">
                        {paymentMethod === 'upi' && (
                          <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-800">
                              <QrCode className="h-7 w-7" />
                            </div>
                            <p>
                              Scan UPI QR or pay via <strong>GPay</strong>,{' '}
                              <strong>PhonePe</strong>, <strong>Paytm</strong>,
                              or BHIM UPI.
                            </p>
                          </div>
                        )}
                        {paymentMethod === 'card' && (
                          <p>
                            Pay securely using Visa, Mastercard, or RuPay Credit
                            &amp; Debit Cards.
                          </p>
                        )}
                        {paymentMethod === 'netbanking' && (
                          <p>
                            Supported across SBI, HDFC, ICICI, Axis, Indian
                            Bank, and 50+ Indian banks.
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          handleSimulatePayment(previewSubmission.id)
                        }
                        className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#1E62D0] px-4 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#174ea6]"
                      >
                        <Lock className="h-4 w-4" />
                        Pay ₹
                        {previewSubmission.feeAmount.toLocaleString('en-IN')}.00
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
