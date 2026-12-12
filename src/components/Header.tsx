import { useState } from 'react';
import { ChevronRight, Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenPostModal: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'What You Can Sell', href: '#what-you-can-sell' },
  { label: 'Documents', href: '#documents' },
  { label: 'Localities', href: '#localities' },
  { label: 'FAQs', href: '#faq' },
];

export function Header({ onOpenPostModal }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="bg-white border-b border-[#d5eee0] sticky top-0 z-40">
      {/* Top Bar: strict 3-zone contract */}
      <header className="w-full max-w-[1140px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-[var(--font-display)] text-xl font-bold tracking-tight text-[#309255] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 rounded"
        >
          MaadiVeedu<span className="text-[#212832] font-semibold">.com</span>
        </a>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52565b]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#309255] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#309255]/35"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenPostModal}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#309255] hover:bg-[#267a46] active:scale-[0.99] rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
          >
            Post Your Property
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#212832] hover:bg-[#e7f8ee] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#d5eee0] bg-white px-4 py-4 space-y-2 shadow-lg">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#52565b] hover:bg-[#e7f8ee] hover:text-[#309255] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPostModal();
              }}
              className="w-full px-4 py-3 text-sm font-semibold text-white bg-[#309255] hover:bg-[#267a46] rounded-xl transition-colors cursor-pointer"
            >
              Post Your Property
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function BreadcrumbBar() {
  return (
    <div className="bg-[#f3fcf7] border-b border-[#d5eee0]">
      <div className="w-full max-w-[1140px] mx-auto px-4 sm:px-6 py-2.5">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-sm text-[#7c8187]">
          <a href="#top" className="text-[#309255] hover:underline font-medium">
            Home
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-[#7c8187] shrink-0" aria-hidden="true" />
          <a href="#localities" className="text-[#309255] hover:underline font-medium">
            Chennai
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-[#7c8187] shrink-0" aria-hidden="true" />
          <span className="text-[#52565b] font-medium truncate">Sell Property in Chennai</span>
        </nav>
      </div>
    </div>
  );
}
