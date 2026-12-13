import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  onStartAnalysis: () => void;
}

export function Header({ onStartAnalysis }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8F9FA]/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Vettore
        </a>

        <nav
          aria-label="Navigazione principale"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <a
            href="#osservatorio"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Osservatorio
          </a>
          <a
            href="#nicchie"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Nicchie
          </a>
          <a
            href="#percorso"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Strategia
          </a>
          <a
            href="#piano"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Piano
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onStartAnalysis}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] cursor-pointer"
          >
            Analizza Profilo
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Chiudi menu di navigazione' : 'Apri menu di navigazione'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 bg-white text-slate-700 hover:text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
          <nav aria-label="Navigazione mobile" className="flex flex-col gap-2">
            <a
              href="#osservatorio"
              onClick={handleNavClick}
              className="py-2 text-sm font-medium text-slate-700 hover:text-slate-900"
            >
              Osservatorio
            </a>
            <a
              href="#nicchie"
              onClick={handleNavClick}
              className="py-2 text-sm font-medium text-slate-700 hover:text-slate-900"
            >
              Nicchie
            </a>
            <a
              href="#percorso"
              onClick={handleNavClick}
              className="py-2 text-sm font-medium text-slate-700 hover:text-slate-900"
            >
              Strategia
            </a>
            <a
              href="#piano"
              onClick={handleNavClick}
              className="py-2 text-sm font-medium text-slate-700 hover:text-slate-900"
            >
              Piano
            </a>
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onStartAnalysis();
            }}
            className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors cursor-pointer"
          >
            Analizza Profilo
          </button>
        </div>
      )}
    </header>
  );
}
