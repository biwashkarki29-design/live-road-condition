import Link from 'next/link';
import Image from 'next/image';

interface NavbarProps {
  language: 'en' | 'ne';
  onLanguageToggle: () => void;
}

export function Navbar({ language, onLanguageToggle }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.35em] text-gray-900">
          <span className="inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-2xl border border-gray-200 bg-white">
            <Image src="/logo.png" alt="Nepal Road Watch logo" width={40} height={40} className="h-full w-full object-cover" priority />
          </span>
          Nepal Road Watch
        </Link>

        <nav className="hidden items-center gap-4 text-sm text-gray-600 md:flex">
          <Link href="/" className="transition hover:text-gray-900">Live map</Link>
          <Link href="/report" className="transition hover:text-gray-900">Report</Link>
          <Link href="/alerts" className="transition hover:text-gray-900">Alerts</Link>
          <Link href="/highway" className="transition hover:text-gray-900">Highways</Link>
        </nav>

        <div className="hidden items-center gap-2 rounded-2xl border border-gray-200 bg-gray-50 px-3 py-2 text-xs text-gray-600 sm:flex">
          <button
            onClick={onLanguageToggle}
            className="transition hover:text-gray-900"
          >
            {language === 'en' ? 'EN | नेपाली' : 'नेपाली | EN'}
          </button>
        </div>
      </div>
    </header>
  );
}
