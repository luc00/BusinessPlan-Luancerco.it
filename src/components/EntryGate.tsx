import { ArrowRight } from 'lucide-react';
import { WizardPath } from '../types/market';

interface EntryGateProps {
  onSelectPath: (path: WizardPath) => void;
}

export function EntryGate({ onSelectPath }: EntryGateProps) {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#F4F8F5] px-4 py-12">
      <div className="w-full max-w-3xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <button
            type="button"
            onClick={() => onSelectPath('no-idea')}
            className="group text-left bg-white hover:bg-[#E2EFE7]/45 border border-[#C9D8CE] hover:border-[#141A17] rounded-2xl p-8 sm:p-10 transition-all duration-200 flex flex-col justify-between min-h-[220px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141A17] cursor-pointer"
          >
            <span className="text-xs font-mono text-[#4A5D52] tabular-nums">
              01
            </span>
            <span
              className="text-2xl sm:text-[1.65rem] font-semibold tracking-tight text-[#141A17] leading-snug my-4"
              style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
            >
              Non hai idea di che business iniziare
            </span>
            <span className="inline-flex items-center gap-2 text-sm font-medium text-[#141A17] group-hover:translate-x-1 transition-transform">
              <span>Scegli questo percorso</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectPath('has-idea')}
            className="group text-left bg-white hover:bg-[#E2EFE7]/45 border border-[#C9D8CE] hover:border-[#141A17] rounded-2xl p-8 sm:p-10 transition-all duration-200 flex flex-col justify-between min-h-[220px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141A17] cursor-pointer"
          >
            <span className="text-xs font-mono text-[#4A5D52] tabular-nums">
              02
            </span>
            <span
              className="text-2xl sm:text-[1.65rem] font-semibold tracking-tight text-[#141A17] leading-snug my-4"
              style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
            >
              Hai un&apos;idea ma non sai dove iniziare
            </span>
            <span className="inline-flex items-center gap-2 text-sm font-medium text-[#141A17] group-hover:translate-x-1 transition-transform">
              <span>Scegli questo percorso</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </main>
  );
}
