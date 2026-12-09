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
import Modal from './ui/Modal';
import './DemoAdminModal.css';

const STATUS_TABS = ['All', 'Pending Review', 'Approved', 'Rejected'];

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
    (submission) => submission.status === 'Pending Review'
  ).length;
  const approvedCount = submissions.filter(
    (submission) => submission.status === 'Approved'
  ).length;
  const rejectedCount = submissions.filter(
    (submission) => submission.status === 'Rejected'
  ).length;
  const approvedValue = submissions
    .filter((submission) => submission.status === 'Approved')
    .reduce((sum, submission) => sum + submission.feeAmount, 0);

  const filteredSubmissions =
    filterStatus === 'All'
      ? submissions
      : submissions.filter((submission) => submission.status === filterStatus);

  const tabCounts = {
    All: submissions.length,
    'Pending Review': pendingCount,
    Approved: approvedCount,
    Rejected: rejectedCount,
  };

  const handleApproveClick = (submission) => {
    onApprove(submission.id);
    setPreviewSubmission({ ...submission, status: 'Approved' });
  };

  const handleSimulatePayment = (submissionId) => {
    setPaymentCompletedIds((previous) => ({
      ...previous,
      [submissionId]: true,
    }));
  };

  const kpis = [
    {
      label: 'Total manuscripts',
      value: submissions.length,
      icon: FileText,
      tone: 'neutral',
    },
    {
      label: 'Pending review',
      value: pendingCount,
      icon: CheckCircle2,
      tone: 'brass',
    },
    {
      label: 'Approved chapters',
      value: approvedCount,
      icon: CheckCircle2,
      tone: 'moss',
    },
    {
      label: 'Approved fee value',
      value: `₹${approvedValue.toLocaleString('en-IN')}`,
      icon: IndianRupee,
      tone: 'neutral',
    },
  ];

  return (
    <>
      <Modal
        open={isOpen}
        onClose={onClose}
        labelledBy="admin-portal-title"
        panelClassName="max-w-6xl"
        closeOnEscape={!previewSubmission}
      >
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-white/10 bg-ink-950 px-5 py-4 text-white sm:px-8">
          <div className="flex items-start gap-3">
            <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-brass-300 sm:flex">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="text-[9px] font-bold tracking-[0.16em] text-brass-300 uppercase">
                Readers Nest editorial portal
              </span>
              <h2
                id="admin-portal-title"
                className="mt-1 font-serif text-lg leading-tight font-semibold text-paper sm:text-[22px]"
              >
                Manuscript review &amp; payment dispatch
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close editorial portal"
            className="btn-icon-dark"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </header>

        <div className="shrink-0 border-b border-sand-200 bg-canvas px-5 py-4 sm:px-8">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {kpis.map((kpi) => {
              const Icon = kpi.icon;
              return (
                <div
                  key={kpi.label}
                  className={`rounded-xl border p-3 sm:p-3.5 ${
                    kpi.tone === 'brass'
                      ? 'border-brass-200 bg-brass-50'
                      : kpi.tone === 'moss'
                        ? 'border-moss-200 bg-moss-50'
                        : 'border-sand-200 bg-paper'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[8.5px] font-bold tracking-[0.1em] uppercase ${
                        kpi.tone === 'brass'
                          ? 'text-brass-700'
                          : kpi.tone === 'moss'
                            ? 'text-moss-700'
                            : 'text-ink-500'
                      }`}
                    >
                      {kpi.label}
                    </span>
                    <Icon
                      className={`hidden h-3.5 w-3.5 shrink-0 sm:block ${
                        kpi.tone === 'brass'
                          ? 'text-brass-600'
                          : kpi.tone === 'moss'
                            ? 'text-moss-600'
                            : 'text-ink-400'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <span className="mt-1.5 block font-serif text-[22px] leading-none font-semibold text-ink-950">
                    {kpi.value}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter manuscripts by status"
            >
              {STATUS_TABS.map((tab) => {
                const active = filterStatus === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilterStatus(tab)}
                    aria-pressed={active}
                    className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[11px] font-semibold transition-colors ${
                      active
                        ? 'border-ink-950 bg-ink-950 text-paper'
                        : 'border-sand-300 bg-paper text-ink-600 hover:border-ink-400 hover:text-ink-950'
                    }`}
                  >
                    {tab === 'Pending Review' ? 'Pending' : tab}
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[8.5px] leading-none font-bold ${
                        active
                          ? 'bg-white/15 text-brass-200'
                          : 'bg-sand-100 text-ink-500'
                      }`}
                    >
                      {tabCounts[tab]}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="max-w-md text-[10.5px] leading-4 text-ink-500">
              Approving a chapter reserves its book slot and opens the author
              email &amp; Razorpay payment preview.
            </p>
          </div>
        </div>

        <div className="custom-scrollbar flex-1 overflow-y-auto bg-canvas p-5 sm:p-8">
          {filteredSubmissions.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-sand-300 bg-paper px-6 py-14 text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-sand-200 bg-canvas text-ink-400">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-serif text-xl font-semibold text-ink-950">
                No manuscripts in this view.
              </h3>
              <p className="mt-1 text-[11.5px] text-ink-500">
                Switch to another status tab to review the rest of the queue.
              </p>
              {filterStatus !== 'All' && (
                <button
                  type="button"
                  onClick={() => setFilterStatus('All')}
                  className="btn btn-secondary btn-sm mt-4"
                >
                  View all manuscripts
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredSubmissions.map((item) => {
                const isPending = item.status === 'Pending Review';
                const isApproved = item.status === 'Approved';
                const isPaid = Boolean(paymentCompletedIds[item.id]);

                return (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-sand-200 bg-paper p-4 transition-shadow hover:shadow-card sm:p-5"
                  >
                    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-md bg-ink-950 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-brass-300">
                            {item.id}
                          </span>
                          <span className="rounded-md border border-sand-200 bg-canvas px-2 py-0.5 text-[9.5px] font-semibold text-ink-600">
                            Slot {String(item.slotNumber).padStart(2, '0')}
                          </span>

                          {isPending && (
                            <span className="rounded-full border border-brass-200 bg-brass-50 px-2 py-0.5 text-[9.5px] font-bold text-brass-700">
                              Pending review
                            </span>
                          )}
                          {isApproved && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-moss-200 bg-moss-50 px-2 py-0.5 text-[9.5px] font-bold text-moss-700">
                              <CheckCircle2
                                className="h-3 w-3"
                                aria-hidden="true"
                              />
                              {isPaid ? 'Approved & paid' : 'Approved · link sent'}
                            </span>
                          )}
                          {item.status === 'Rejected' && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-2 py-0.5 text-[9.5px] font-bold text-rose-700">
                              <XCircle className="h-3 w-3" aria-hidden="true" />
                              Rejected
                            </span>
                          )}

                          <span className="ml-auto text-[9.5px] text-ink-400">
                            {item.submittedAt}
                          </span>
                        </div>

                        <h3 className="mt-2 font-serif text-[17px] leading-snug font-semibold text-ink-950 sm:text-lg">
                          {item.chapterTitle}
                        </h3>
                        <p className="mt-1 text-[10.5px] font-semibold text-brass-700">
                          Volume: {item.bookTitle}
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] leading-5 text-ink-600">
                          <span>
                            <strong className="font-semibold text-ink-800">
                              Author:
                            </strong>{' '}
                            {item.authorName}{' '}
                            <span className="text-ink-500">
                              ({item.designationCollege})
                            </span>
                          </span>
                          {item.hasCoAuthor && (
                            <span className="rounded-full border border-brass-200 bg-brass-50 px-2 py-0.5 font-semibold text-brass-700">
                              Co-author: {item.coAuthorName || 'Included'}
                            </span>
                          )}
                          {item.editorialRole &&
                            item.editorialRole !== 'Chapter Author Only' && (
                              <span className="rounded-full border border-sand-200 bg-sand-50 px-2 py-0.5 font-medium text-ink-600">
                                {item.editorialRole}
                              </span>
                            )}
                        </div>

                        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px] leading-5 text-ink-500">
                          <span>{item.email}</span>
                          <span className="hidden text-ink-300 sm:inline" aria-hidden="true">
                            ·
                          </span>
                          <span>{item.whatsapp}</span>
                          <span className="inline-flex max-w-full items-center gap-1 font-medium break-all text-ink-600">
                            <FileText
                              className="h-3 w-3 shrink-0 text-brass-600"
                              aria-hidden="true"
                            />
                            {item.fileName} ({item.fileSize})
                          </span>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-col gap-3 border-t border-sand-200 pt-3 lg:items-end lg:border-t-0 lg:pt-0">
                        <div className="text-left lg:text-right">
                          <span className="block text-[8.5px] font-bold tracking-[0.1em] text-ink-500 uppercase">
                            Chapter fee
                          </span>
                          <span className="inline-flex items-center font-serif text-xl leading-none font-semibold text-ink-950">
                            <IndianRupee
                              className="h-3.5 w-3.5 text-brass-700"
                              aria-hidden="true"
                            />
                            {item.feeAmount.toLocaleString('en-IN')}
                          </span>
                          <span className="mt-1 block text-[9.5px] text-ink-500">
                            {item.hasCoAuthor
                              ? 'Author + co-author'
                              : 'Single author'}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {isPending && (
                            <>
                              <button
                                type="button"
                                onClick={() => handleApproveClick(item)}
                                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-moss-700 px-3.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#254a39]"
                              >
                                <CheckCircle2
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                Approve
                              </button>
                              <button
                                type="button"
                                onClick={() => onReject(item.id)}
                                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 text-[11px] font-semibold text-rose-700 transition-colors hover:bg-rose-100"
                              >
                                <XCircle
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                Reject
                              </button>
                            </>
                          )}

                          {isApproved && (
                            <button
                              type="button"
                              onClick={() => setPreviewSubmission(item)}
                              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-ink-950 px-3.5 text-[11px] font-semibold text-white transition-colors hover:bg-ink-800"
                            >
                              <CreditCard
                                className="h-3.5 w-3.5 text-brass-300"
                                aria-hidden="true"
                              />
                              Email &amp; checkout
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </Modal>

      <Modal
        open={Boolean(previewSubmission)}
        onClose={() => setPreviewSubmission(null)}
        labelledBy="payment-preview-title"
        panelClassName="max-w-5xl"
        zIndex={60}
      >
        {previewSubmission && (
          <>
            <header className="flex shrink-0 items-start justify-between gap-4 border-b border-sand-200 bg-paper px-5 py-4 sm:px-7">
              <div className="min-w-0">
                <span className="text-[9px] font-bold tracking-[0.16em] text-moss-700 uppercase">
                  Approval dispatch · {previewSubmission.id}
                </span>
                <h3
                  id="payment-preview-title"
                  className="mt-1 font-serif text-lg leading-tight font-semibold text-ink-950 sm:text-xl"
                >
                  Author email &amp; Razorpay checkout
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewSubmission(null)}
                aria-label="Close payment preview"
                className="btn-icon"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </header>

            <div className="custom-scrollbar flex-1 overflow-y-auto bg-[#eef1f5] p-4 sm:p-6">
              <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
                <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card lg:col-span-6">
                  <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-3 text-[10.5px] font-semibold text-slate-800">
                    <Mail className="h-4 w-4 text-brass-600" aria-hidden="true" />
                    Automated email sent to author
                  </div>

                  <div className="space-y-3 p-4 text-[12px] leading-relaxed text-slate-700 sm:p-5 sm:text-xs">
                    <div className="space-y-1 border-b border-slate-100 pb-3 text-[10.5px] text-slate-500">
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
                        Chapter accepted ({previewSubmission.id}) — payment link
                        for ISBN publication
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

                    <div className="rounded-lg border border-brass-200 bg-brass-50/80 p-3 text-[10.5px]">
                      <p className="font-bold text-slate-900">
                        “{previewSubmission.chapterTitle}”
                      </p>
                      <p className="mt-1 text-slate-700">
                        Volume: {previewSubmission.bookTitle} · Slot{' '}
                        {String(previewSubmission.slotNumber).padStart(2, '0')}
                      </p>
                    </div>

                    <p>
                      Please complete the publication contribution of{' '}
                      <strong>
                        ₹
                        {previewSubmission.feeAmount.toLocaleString('en-IN')}
                      </strong>{' '}
                      to proceed with ISBN indexing, typesetting and certificate
                      of publication generation.
                    </p>

                    <p className="border-t border-slate-100 pt-3 text-[10.5px] text-slate-500">
                      Regards,
                      <br />
                      <strong className="text-slate-800">
                        Editorial Desk — Readers Nest Publication
                      </strong>
                      <br />
                      info@readersnestpublication.in · +91 96266 60242
                    </p>
                  </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-card lg:col-span-6">
                  <div className="bg-[#0B2A5B] px-4 py-4 text-white sm:px-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="h-9 w-9 overflow-hidden rounded-lg bg-white p-0.5">
                          <img
                            src="/Readers_Nest_logo.png"
                            alt="Readers Nest Publication"
                            width="36"
                            height="36"
                            className="h-full w-full rounded object-contain"
                          />
                        </div>
                        <div>
                          <span className="block text-[12px] font-bold">
                            Readers Nest Publication
                          </span>
                          <span className="mt-0.5 inline-flex items-center gap-1 text-[9.5px] text-blue-200">
                            <ShieldCheck
                              className="h-3 w-3 text-emerald-400"
                              aria-hidden="true"
                            />
                            Razorpay trusted business
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="block text-[8.5px] tracking-wider text-blue-200 uppercase">
                          Payable
                        </span>
                        <span className="text-lg font-bold text-white">
                          ₹
                          {previewSubmission.feeAmount.toLocaleString('en-IN')}
                          .00
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-blue-50 px-4 py-2 text-[9.5px] font-medium text-blue-950 sm:px-5">
                    <span className="inline-flex items-center gap-1.5">
                      <Building2
                        className="h-3.5 w-3.5 text-blue-700"
                        aria-hidden="true"
                      />
                      Settlement: Readers Nest Publication
                    </span>
                    <span className="font-mono text-[9px] text-blue-700">
                      {previewSubmission.id}
                    </span>
                  </div>

                  <div className="p-4 sm:p-5">
                    {paymentCompletedIds[previewSubmission.id] ? (
                      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                        <CheckCircle2
                          className="mx-auto h-10 w-10 text-emerald-600"
                          aria-hidden="true"
                        />
                        <h4 className="mt-3 font-serif text-xl font-semibold text-slate-900">
                          Payment settled
                        </h4>
                        <p className="mt-1 text-[11px] leading-5 text-slate-600">
                          ₹
                          {previewSubmission.feeAmount.toLocaleString('en-IN')}
                          .00 received and scheduled for settlement to Readers
                          Nest Publication.
                        </p>
                        <p className="mt-3 inline-block rounded bg-white px-3 py-1 font-mono text-[9.5px] font-semibold text-slate-700 ring-1 ring-emerald-200">
                          Txn ID: pay_RNP2026_
                          {previewSubmission.id.slice(-3)}89A
                        </p>
                      </div>
                    ) : (
                      <>
                        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-[10.5px]">
                          <div className="flex justify-between text-slate-600">
                            <span>Chapter processing &amp; ISBN registration</span>
                            <span className="font-semibold text-slate-900">
                              ₹1,000.00
                            </span>
                          </div>
                          {previewSubmission.hasCoAuthor && (
                            <div className="mt-1.5 flex justify-between text-slate-600">
                              <span>Co-author certificate &amp; attribution</span>
                              <span className="font-semibold text-slate-900">
                                ₹1,000.00
                              </span>
                            </div>
                          )}
                          <div className="mt-2 flex justify-between border-t border-slate-200 pt-2 font-bold text-slate-900">
                            <span>Total payable</span>
                            <span>
                              ₹
                              {previewSubmission.feeAmount.toLocaleString(
                                'en-IN'
                              )}
                              .00
                            </span>
                          </div>
                        </div>

                        <div className="mt-4">
                          <span className="block text-[8.5px] font-bold tracking-wider text-slate-500 uppercase">
                            Payment option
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
                            ].map((method) => {
                              const Icon = method.icon;
                              const active = paymentMethod === method.id;
                              return (
                                <button
                                  key={method.id}
                                  type="button"
                                  onClick={() => setPaymentMethod(method.id)}
                                  aria-pressed={active}
                                  className={`flex flex-col items-center gap-1 rounded-lg border p-2.5 text-[9.5px] font-semibold transition-colors ${
                                    active
                                      ? 'border-[#1E62D0] bg-blue-50 text-[#0B2A5B]'
                                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                                  }`}
                                >
                                  <Icon
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                  />
                                  <span>{method.label}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="mt-4 rounded-lg border border-slate-200 bg-white p-3 text-[10.5px] text-slate-600">
                          {paymentMethod === 'upi' && (
                            <div className="flex items-center gap-3">
                              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-800">
                                <QrCode className="h-6 w-6" aria-hidden="true" />
                              </div>
                              <p>
                                Scan UPI QR or pay via <strong>GPay</strong>,{' '}
                                <strong>PhonePe</strong>, <strong>Paytm</strong>{' '}
                                or BHIM UPI.
                              </p>
                            </div>
                          )}
                          {paymentMethod === 'card' && (
                            <p>
                              Pay securely using Visa, Mastercard or RuPay credit
                              and debit cards.
                            </p>
                          )}
                          {paymentMethod === 'netbanking' && (
                            <p>
                              Supported across SBI, HDFC, ICICI, Axis, Indian
                              Bank and 50+ Indian banks.
                            </p>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            handleSimulatePayment(previewSubmission.id)
                          }
                          className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#1E62D0] px-4 py-3 text-[12.5px] font-bold text-white shadow-sm transition-colors hover:bg-[#174ea6]"
                        >
                          <Lock className="h-4 w-4" aria-hidden="true" />
                          Pay ₹
                          {previewSubmission.feeAmount.toLocaleString('en-IN')}
                          .00
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </Modal>
    </>
  );
}
