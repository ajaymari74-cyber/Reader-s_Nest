import { BookOpen, Mail, MessageCircle, ShieldCheck } from 'lucide-react';

export default function Footer({ onOpenUpload, onOpenAdmin }) {
  return (
    <footer className="bg-[#090E1A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 overflow-hidden rounded-lg border border-amber-500/40 bg-white p-0.5">
                <img
                  src="/Reader's_Nest_logo.jpeg"
                  alt="Readers Nest Publication Logo"
                  className="h-full w-full rounded-md object-cover"
                />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-white sm:text-xl">
                  Readers Nest Publication
                </h3>
                <p className="text-xs font-medium text-amber-400">
                  Independent Academic &amp; Book Publishing
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Independent scholarly publisher producing peer-reviewed,
              ISBN-registered edited volumes for faculty, doctoral researchers,
              and postgraduate students.
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5 text-xs">
              <a
                href="mailto:info@readersnestpublication.in"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 font-medium text-slate-200 transition-colors hover:border-amber-500/50 hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-amber-400" />
                info@readersnestpublication.in
              </a>
              <a
                href="tel:+919626660242"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 font-medium text-slate-200 transition-colors hover:border-amber-500/50 hover:text-white"
              >
                <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                +91 96266 60242
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="font-serif text-sm font-bold tracking-wider text-white uppercase">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#home"
                  className="text-slate-400 transition-colors hover:text-amber-400"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#catalog"
                  className="text-slate-400 transition-colors hover:text-amber-400"
                >
                  Call for Book Chapters
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-slate-400 transition-colors hover:text-amber-400"
                >
                  About &amp; Vision
                </a>
              </li>
              <li>
                <a
                  href="#guidelines"
                  className="text-slate-400 transition-colors hover:text-amber-400"
                >
                  Author Guidelines
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenUpload()}
                  className="text-left text-slate-400 transition-colors hover:text-amber-400"
                >
                  Submit Chapter
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="inline-flex items-center gap-1.5 text-left text-amber-400 transition-colors hover:text-amber-300"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Editorial Portal
                </button>
              </li>
            </ul>
          </div>

          {/* ISBN / ISSN Policy Note */}
          <div className="md:col-span-4">
            <h4 className="font-serif text-sm font-bold tracking-wider text-white uppercase">
              ISBN &amp; Editorial Policy
            </h4>
            <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/80 p-4 text-xs leading-relaxed text-slate-400">
              <div className="flex items-center gap-2 font-semibold text-amber-400">
                <BookOpen className="h-4 w-4" />
                <span>Publishing Standards</span>
              </div>
              <p className="mt-2">
                All submitted book chapters undergo editorial screening and
                originality verification before ISBN assignment. Publication
                certificates and printed author attribution are issued upon
                editorial acceptance and fee settlement.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 Readers Nest Publication. All Rights Reserved.</p>
          <p>ISSN &amp; ISBN Registered Independent Academic Publisher</p>
        </div>
      </div>
    </footer>
  );
}
