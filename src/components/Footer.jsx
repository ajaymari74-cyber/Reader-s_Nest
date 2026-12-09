import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import './Footer.css';

const EXPLORE_LINKS = [
  { label: 'Home', page: 'home', href: '#/' },
  { label: 'Call for Book Chapters', page: 'volumes', href: '#/volumes' },
  { label: 'Author Guidelines', page: 'guidelines', href: '#/guidelines' },
  { label: 'About & Vision', page: 'about', href: '#/about' },
];

export default function Footer({
  onNavigate,
  onOpenUpload,
  onOpenAdmin,
  onOpenPoster,
}) {
  return (
    <footer className="rn-footer">
      <div className="shell pt-12 pb-8 sm:pt-16 sm:pb-10">
        {/* Top Typographic Brand Masthead (No Image Logo — Modern Editorial Wordmark) */}
        <div className="rn-footer-masthead flex flex-col justify-between gap-6 p-6 sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-emerald-300 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                2026–27 Series · Open
              </span>
              <span className="text-[11px] font-semibold tracking-[0.16em] text-brass-300 uppercase">
                Read · Study · Work · Create
              </span>
            </div>

            <a
              href="#/"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('home');
              }}
              className="rn-footer-wordmark mt-3.5 block text-3xl font-semibold text-white transition-opacity hover:opacity-90 sm:text-4xl"
            >
              Readers Nest{' '}
              <span className="italic text-brass-300">Publication</span>
            </a>

            <p className="mt-2.5 text-[13.5px] leading-relaxed text-sand-300 sm:text-[14px]">
              Academic book publisher producing ISBN-registered edited volumes
              for college faculty, Ph.D. scholars, and postgraduate students.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap lg:shrink-0">
            <button
              type="button"
              onClick={() => onOpenUpload()}
              className="btn btn-accent h-11 rounded-full px-6 text-[13.5px]"
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              Submit Chapter
            </button>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="btn btn-outline-light h-11 rounded-full px-5 text-[13.5px]"
            >
              <ShieldCheck
                className="h-4 w-4 text-brass-300"
                aria-hidden="true"
              />
              Editorial Portal
            </button>
          </div>
        </div>

        {/* Main 4-Column Bento Grid */}
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Contact Channels */}
          <div className="lg:col-span-4">
            <h3 className="text-[11px] font-bold tracking-[0.14em] text-brass-300 uppercase">
              Editorial &amp; Author Desk
            </h3>
            <div className="mt-4 space-y-2.5">
              <a
                href="mailto:info@readersnestpublication.in"
                className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-colors hover:border-brass-300/45 hover:bg-white/[0.06]"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <Mail
                    className="h-4 w-4 shrink-0 text-brass-300"
                    aria-hidden="true"
                  />
                  <span className="min-w-0">
                    <span className="block text-[10.5px] font-semibold tracking-wider text-sand-400 uppercase">
                      Email
                    </span>
                    <span className="block truncate text-[13px] font-medium text-white">
                      info@readersnestpublication.in
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-sand-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brass-300"
                  aria-hidden="true"
                />
              </a>

              <a
                href="tel:+919626660242"
                className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-colors hover:border-brass-300/45 hover:bg-white/[0.06]"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <Phone
                    className="h-4 w-4 shrink-0 text-brass-300"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[10.5px] font-semibold tracking-wider text-sand-400 uppercase">
                      Phone / Helpline
                    </span>
                    <span className="block text-[13px] font-medium text-white">
                      +91 96266 60242
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-sand-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brass-300"
                  aria-hidden="true"
                />
              </a>

              <a
                href="https://wa.me/919626660242"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-moss-600/35 bg-moss-700/20 px-4 py-2.5 text-[12.5px] font-semibold text-moss-100 transition-colors hover:bg-moss-700/35"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp Support Desk
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold tracking-[0.14em] text-brass-300 uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.page}>
                  <a
                    href={link.href}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(link.page);
                    }}
                    className="group inline-flex items-center gap-1.5 text-[13.5px] text-sand-200 transition-colors hover:text-white"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 opacity-0 transition-all group-hover:opacity-100 group-hover:text-brass-300"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Publish Actions */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold tracking-[0.14em] text-brass-300 uppercase">
              Publish
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenUpload()}
                  className="text-left text-[13.5px] text-sand-200 transition-colors hover:text-white"
                >
                  Submit a Chapter
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPoster}
                  className="text-left text-[13.5px] text-sand-200 transition-colors hover:text-white"
                >
                  Official Call Brochure
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('guidelines')}
                  className="text-left text-[13.5px] text-sand-200 transition-colors hover:text-white"
                >
                  Fee Structure (₹1,000)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="inline-flex items-center gap-1.5 text-left text-[13.5px] font-semibold text-brass-300 transition-colors hover:text-brass-200"
                >
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Editorial Portal
                </button>
              </li>
            </ul>
          </div>

          {/* Publishing Standards Card */}
          <div className="lg:col-span-4">
            <h3 className="text-[11px] font-bold tracking-[0.14em] text-brass-300 uppercase">
              ISBN &amp; Editorial Standards
            </h3>
            <div className="rn-footer-standards-card mt-4 p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-white">
                  <BookOpen
                    className="h-4 w-4 text-brass-300"
                    aria-hidden="true"
                  />
                  Peer-Reviewed Volumes
                </span>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10.5px] font-semibold text-brass-300">
                  ISBN Applied
                </span>
              </div>

              <p className="mt-2.5 text-[12.5px] leading-relaxed text-sand-300">
                Every manuscript undergoes originality screening and editorial
                review prior to ISBN allocation. Certificates and printed author
                attributions are issued upon acceptance and fee settlement.
              </p>

              <div className="mt-4 flex flex-wrap gap-3 border-t border-white/10 pt-3.5 text-[11.5px] font-medium text-sand-200">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2
                    className="h-3.5 w-3.5 text-emerald-400"
                    aria-hidden="true"
                  />
                  No Upfront Fee
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2
                    className="h-3.5 w-3.5 text-emerald-400"
                    aria-hidden="true"
                  />
                  48-Hr Screening
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Modern Architectural Oversized Brand Signature */}
        <div
          aria-hidden="true"
          className="mt-10 border-t border-white/8 pt-7 text-center"
        >
          <p className="rn-footer-ghost-brand">Readers Nest Publication</p>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-6 flex flex-col gap-1 border-t border-white/10 pt-6 text-[12px] text-sand-300 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <p>© 2026 Readers Nest Publication. All Rights Reserved.</p>
          <p className="text-sand-400">
            ISSN &amp; ISBN Registered Independent Academic Publisher
          </p>
        </div>
      </div>
    </footer>
  );
}
