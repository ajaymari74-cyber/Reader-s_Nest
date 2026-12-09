import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  Menu,
  Phone,
  Search,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', page: 'home', href: '#/' },
  { label: 'Open Volumes', page: 'volumes', href: '#/volumes' },
  { label: 'Guidelines', page: 'guidelines', href: '#/guidelines' },
  { label: 'About', page: 'about', href: '#/about' },
];

export default function Navbar({
  activePage,
  onNavigate,
  pendingCount,
  searchQuery,
  onSearchChange,
  onOpenUpload,
  onOpenAdmin,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const searchInputRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      window.requestAnimationFrame(() => {
        searchInputRef.current?.focus();
      });
    }
  }, [searchOpen]);

  useEffect(() => {
    if (!mobileMenuOpen && !searchOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        setSearchOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen, searchOpen]);

  const handleNavClick = (event, page) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    setSearchOpen(false);
    onNavigate(page);
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    setSearchOpen(false);
    onNavigate('volumes');
  };

  const handleOpenUpload = () => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
    onOpenUpload?.();
  };

  const handleOpenAdmin = () => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
    onOpenAdmin?.();
  };

  const topBarHidden = scrolled || mobileMenuOpen;

  return (
    <header className="sticky top-0 z-40">
      {/* Top Publisher Utility Strip */}
      <div
        className={`rn-navbar-topbar overflow-hidden transition-all duration-300 ${
          topBarHidden ? 'max-h-0 opacity-0' : 'max-h-10 opacity-100'
        }`}
      >
        <div className="shell flex h-9 items-center justify-between gap-4">
          <p className="flex min-w-0 items-center gap-2 truncate text-[11px] font-medium tracking-wide">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brass-400" />
            <span className="truncate">
              ISSN &amp; ISBN Registered Independent Press · 2026–27 Series
            </span>
          </p>

          <div className="hidden shrink-0 items-center gap-5 md:flex">
            <span className="text-[11px] font-medium text-sand-200">
              Chapter Fee:{' '}
              <span className="font-semibold text-brass-300">
                ₹1,000 (After Approval)
              </span>
            </span>
            <a
              href="mailto:info@readersnestpublication.in"
              className="hidden items-center gap-1.5 text-[11.5px] text-sand-200 transition-colors hover:text-white xl:inline-flex"
            >
              <Mail className="h-3.5 w-3.5 text-brass-300" aria-hidden="true" />
              info@readersnestpublication.in
            </a>
            <a
              href="tel:+919626660242"
              className="hidden items-center gap-1.5 text-[11.5px] text-sand-200 transition-colors hover:text-white lg:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-brass-300" aria-hidden="true" />
              +91 96266 60242
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`rn-navbar-surface border-b transition-all duration-300 ${
          scrolled
            ? 'border-sand-200 shadow-[0_14px_34px_-24px_rgba(11,19,36,0.38)]'
            : 'border-sand-200/80'
        }`}
      >
        <div className="shell flex h-[74px] items-center justify-between gap-3 sm:h-[84px]">
          {/* Left: Logo Only (High Clarity) */}
          <a
            href="#/"
            onClick={(event) => handleNavClick(event, 'home')}
            className="flex shrink-0 items-center rounded-lg py-1 transition-transform duration-200 hover:scale-[1.02]"
            aria-label="Readers Nest Publication — Home"
          >
            <img
              src="/Readers_Nest_logo.png"
              alt="Readers Nest Publication"
              className="h-14 w-auto object-contain sm:h-16"
            />
          </a>

          {/* Center: Modern Pill Navigation Rail (Desktop) */}
          <nav
            aria-label="Primary"
            className="rn-navbar-rail hidden items-center gap-0.5 rounded-full p-1 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.page;
              return (
                <a
                  key={link.page}
                  href={link.href}
                  onClick={(event) => handleNavClick(event, link.page)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-all duration-200 ${
                    isActive
                      ? 'rn-navbar-link--active ring-1 ring-sand-200/90'
                      : 'text-ink-600 hover:text-ink-950'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Action Cluster */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setSearchOpen((open) => !open);
              }}
              aria-label={searchOpen ? 'Close volume search' : 'Search volumes'}
              aria-expanded={searchOpen}
              className={`relative hidden h-10 w-10 items-center justify-center rounded-full border transition-colors sm:inline-flex ${
                searchOpen || searchQuery
                  ? 'border-ink-900 bg-sand-50 text-ink-950'
                  : 'border-sand-300 bg-paper text-ink-700 hover:border-ink-800 hover:text-ink-950'
              }`}
            >
              {searchOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Search className="h-4 w-4" aria-hidden="true" />
              )}
              {!searchOpen && searchQuery.trim() && (
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-brass-600" />
              )}
            </button>

            <button
              type="button"
              onClick={handleOpenAdmin}
              aria-label={`Open editorial portal${
                pendingCount > 0 ? `, ${pendingCount} pending` : ''
              }`}
              className="relative hidden h-10 items-center gap-2 rounded-full border border-sand-300 bg-paper px-3.5 text-[12.5px] font-semibold text-ink-900 transition-colors hover:border-ink-800 hover:bg-sand-50 sm:inline-flex"
            >
              <ShieldCheck
                className="h-4 w-4 text-brass-700"
                aria-hidden="true"
              />
              <span className="hidden md:inline">Editorial Portal</span>
              {pendingCount > 0 && (
                <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-brass-600 px-1.5 text-[11px] font-bold text-white">
                  {pendingCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={handleOpenUpload}
              className="btn btn-primary h-10 gap-1.5 rounded-full px-4 text-[12.5px] sm:px-5 sm:text-[13px]"
              aria-label="Submit a book chapter"
            >
              <Upload className="h-4 w-4 text-brass-300" aria-hidden="true" />
              <span className="hidden sm:inline">Submit Chapter</span>
              <span className="sm:hidden">Submit</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSearchOpen(false);
                setMobileMenuOpen((open) => !open);
              }}
              aria-label={
                mobileMenuOpen
                  ? 'Close navigation menu'
                  : 'Open navigation menu'
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sand-300 bg-paper text-ink-800 transition-colors hover:border-ink-800 lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Expandable Search Drop Bar */}
        {searchOpen && (
          <div className="border-t border-sand-200 bg-canvas/95 py-3 shadow-sm">
            <div className="shell">
              <form
                onSubmit={handleSearchSubmit}
                role="search"
                className="mx-auto flex max-w-2xl items-center gap-2"
              >
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-400"
                    aria-hidden="true"
                  />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(event) => onSearchChange(event.target.value)}
                    placeholder="Search edited books, editors, subjects, or volume codes…"
                    className="field h-10 rounded-full pr-9 pl-10 text-[13.5px]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => onSearchChange('')}
                      aria-label="Clear search query"
                      className="absolute top-1/2 right-2.5 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-ink-500 hover:bg-sand-100 hover:text-ink-950"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  className="btn btn-primary h-10 rounded-full px-4 text-[13px]"
                >
                  View Results
                  <ArrowRight
                    className="h-3.5 w-3.5 text-brass-300"
                    aria-hidden="true"
                  />
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="max-h-[calc(100dvh-70px)] overflow-y-auto border-b border-sand-200 bg-paper shadow-lift lg:hidden"
        >
          <div className="shell py-5">
            <form onSubmit={handleSearchSubmit} role="search" className="relative">
              <label htmlFor="mobile-site-search" className="sr-only">
                Search open volumes
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-400"
                aria-hidden="true"
              />
              <input
                id="mobile-site-search"
                type="text"
                value={searchQuery}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Search volumes, editors, subjects…"
                className="field h-11 rounded-full pl-10"
              />
            </form>

            <nav aria-label="Mobile" className="mt-4 border-t border-sand-200">
              {NAV_LINKS.map((link, index) => {
                const isActive = activePage === link.page;
                return (
                  <a
                    key={link.page}
                    href={link.href}
                    onClick={(event) => handleNavClick(event, link.page)}
                    aria-current={isActive ? 'page' : undefined}
                    className="group flex items-center justify-between border-b border-sand-200 py-3.5"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-semibold text-brass-700">
                        0{index + 1}
                      </span>
                      <span
                        className={`font-serif text-lg font-semibold transition-colors ${
                          isActive
                            ? 'text-brass-700'
                            : 'text-ink-950 group-hover:text-brass-700'
                        }`}
                      >
                        {link.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-ink-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-950"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </nav>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleOpenUpload}
                className="btn btn-primary h-11 w-full rounded-full"
              >
                <Upload className="h-4 w-4 text-brass-300" aria-hidden="true" />
                Submit a Chapter
              </button>
              <button
                type="button"
                onClick={handleOpenAdmin}
                className="flex h-11 items-center justify-between gap-2 rounded-full border border-sand-300 bg-sand-50 px-4 text-[13px] font-semibold text-ink-950 transition-colors hover:border-ink-800"
              >
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck
                    className="h-4 w-4 text-brass-700"
                    aria-hidden="true"
                  />
                  Editorial Portal
                </span>
                {pendingCount > 0 && (
                  <span className="rounded-full bg-brass-600 px-2 py-0.5 text-[11px] font-bold text-white">
                    {pendingCount} pending
                  </span>
                )}
              </button>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-sand-200 pt-4 text-[12px] font-medium text-ink-600">
              <a
                href="mailto:info@readersnestpublication.in"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-ink-950"
              >
                <Mail
                  className="h-3.5 w-3.5 text-brass-700"
                  aria-hidden="true"
                />
                info@readersnestpublication.in
              </a>
              <a
                href="tel:+919626660242"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-ink-950"
              >
                <Phone
                  className="h-3.5 w-3.5 text-brass-700"
                  aria-hidden="true"
                />
                +91 96266 60242
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
