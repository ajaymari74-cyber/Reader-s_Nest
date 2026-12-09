import {
  Building2,
  CheckCircle2,
  CreditCard,
  Landmark,
  Lock,
  QrCode,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import { useState } from 'react';
import Modal from './ui/Modal';
import './PaymentCheckoutModal.css';

export default function PaymentCheckoutModal({
  submission,
  onClose,
  onCompletePayment,
}) {
  const [paymentMethod, setPaymentMethod] = useState('upi');

  if (!submission) return null;

  const isPaid = Boolean(submission.isPaid);
  const txnId =
    submission.paymentTxnId || `pay_RNP2026_${submission.id.slice(-3)}89A`;

  return (
    <Modal
      open={Boolean(submission)}
      onClose={onClose}
      labelledBy="payment-checkout-title"
      panelClassName="max-w-lg"
      zIndex={60}
    >
      {/* Razorpay-Style Header */}
      <div className="rn-payment-header px-5 py-4 sm:px-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-white p-1">
              <img
                src="/Readers_Nest_logo.png"
                alt="Readers Nest Publication"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <h2
                id="payment-checkout-title"
                className="font-sans text-sm font-bold text-white sm:text-base"
              >
                Readers Nest Publication
              </h2>
              <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-blue-200">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                Verified Academic Fee Checkout
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="block text-[10px] font-semibold tracking-wider text-blue-200 uppercase">
                Amount
              </span>
              <span className="text-lg font-bold text-white sm:text-xl">
                ₹{submission.feeAmount.toLocaleString('en-IN')}.00
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close payment window"
              className="rounded-lg bg-white/10 p-1.5 text-blue-100 hover:bg-white/20 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Settlement Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sand-200 bg-blue-50 px-5 py-2.5 text-[11.5px] font-medium text-blue-950 sm:px-6">
        <span className="inline-flex items-center gap-1.5">
          <Building2 className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
          Settlement: Readers Nest Publication A/C
        </span>
        <span className="font-mono font-semibold text-blue-800">
          {submission.id}
        </span>
      </div>

      {/* Body */}
      <div className="custom-scrollbar flex-1 overflow-y-auto p-5 sm:p-6">
        <div className="rounded-xl border border-sand-200 bg-canvas p-3.5 text-[12.5px]">
          <p className="font-semibold text-ink-950">{submission.chapterTitle}</p>
          <p className="mt-1 text-ink-600">
            {submission.bookTitle} · Slot{' '}
            {String(submission.slotNumber).padStart(2, '0')}
          </p>
        </div>

        {isPaid ? (
          <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
            <CheckCircle2 className="mx-auto h-11 w-11 text-emerald-600" />
            <h3 className="mt-3 font-serif text-xl font-bold text-ink-950">
              Payment Completed
            </h3>
            <p className="mt-1.5 text-[13px] text-ink-600">
              ₹{submission.feeAmount.toLocaleString('en-IN')}.00 paid for ISBN
              registration and Certificate of Publication.
            </p>
            <p className="mt-3 inline-block rounded-lg border border-emerald-200 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-ink-800">
              Txn ID: {txnId}
            </p>
            <div className="mt-5">
              <button
                type="button"
                onClick={onClose}
                className="btn btn-primary w-full"
              >
                Return to Tracking Dashboard
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="mt-4 rounded-xl border border-sand-200 bg-paper p-3.5 text-xs">
              <div className="flex justify-between text-ink-600">
                <span>Chapter Processing &amp; ISBN Registration</span>
                <span className="font-semibold text-ink-950">₹1,000.00</span>
              </div>
              {submission.hasCoAuthor && (
                <div className="mt-1.5 flex justify-between text-ink-600">
                  <span>Co-Author Certificate &amp; Attribution</span>
                  <span className="font-semibold text-ink-950">₹1,000.00</span>
                </div>
              )}
              <div className="mt-2.5 flex justify-between border-t border-sand-200 pt-2.5 text-sm font-bold text-ink-950">
                <span>Total Payable</span>
                <span>₹{submission.feeAmount.toLocaleString('en-IN')}.00</span>
              </div>
            </div>

            <div className="mt-4">
              <span className="block text-[11px] font-bold tracking-wider text-ink-500 uppercase">
                Choose Payment Method
              </span>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {[
                  { id: 'upi', label: 'UPI / QR', icon: Smartphone },
                  { id: 'card', label: 'Cards', icon: CreditCard },
                  { id: 'netbanking', label: 'NetBanking', icon: Landmark },
                ].map((method) => {
                  const Icon = method.icon;
                  const active = paymentMethod === method.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id)}
                      className={`flex flex-col items-center gap-1 rounded-xl border p-2.5 text-xs font-semibold transition-all ${
                        active
                          ? 'border-[#1E62D0] bg-blue-50 text-[#0B2A5B]'
                          : 'border-sand-200 bg-paper text-ink-600 hover:bg-sand-50'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span>{method.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-3.5 rounded-xl border border-sand-200 bg-canvas p-3 text-xs text-ink-600">
              {paymentMethod === 'upi' && (
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-sand-200 bg-paper text-ink-900">
                    <QrCode className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p>
                    Pay via <strong>GPay</strong>, <strong>PhonePe</strong>,{' '}
                    <strong>Paytm</strong>, or any BHIM UPI ID.
                  </p>
                </div>
              )}
              {paymentMethod === 'card' && (
                <p>
                  Supports Visa, Mastercard, and RuPay Credit &amp; Debit Cards
                  with 3D Secure verification.
                </p>
              )}
              {paymentMethod === 'netbanking' && (
                <p>
                  Supports SBI, HDFC, ICICI, Axis, Indian Bank, and 50+ Indian
                  banks.
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => onCompletePayment(submission.id, txnId)}
              className="rn-payment-submit mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold shadow-sm"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
              Pay ₹{submission.feeAmount.toLocaleString('en-IN')}.00 Now
            </button>
          </>
        )}
      </div>
    </Modal>
  );
}
