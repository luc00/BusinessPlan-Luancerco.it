export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#F8F9FA] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <span
            className="text-base font-bold text-slate-900 tracking-tight"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Vettore
          </span>
          <p className="text-xs text-slate-500 mt-1">
            Analisi della domanda reale, nicchie emergenti e piani di specializzazione competitiva.
          </p>
        </div>

        <nav aria-label="Collegamenti piè di pagina" className="flex flex-wrap items-center gap-6 text-xs text-slate-600">
          <a href="#osservatorio" className="hover:text-slate-900">
            Osservatorio
          </a>
          <a href="#nicchie" className="hover:text-slate-900">
            Nicchie
          </a>
          <a href="#percorso" className="hover:text-slate-900">
            Strategia
          </a>
          <a href="#piano" className="hover:text-slate-900">
            Piano Salvato
          </a>
        </nav>
      </div>
    </footer>
  );
}
