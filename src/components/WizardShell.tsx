import { ArrowLeft } from 'lucide-react';
import { ReactNode } from 'react';

interface WizardShellProps {
  currentStep: number;
  totalSteps: number;
  pathLabel: string;
  onReset: () => void;
  children: ReactNode;
}

export function WizardShell({
  currentStep,
  totalSteps,
  pathLabel,
  onReset,
  children,
}: WizardShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F8F5] text-[#141A17]">
      <header className="sticky top-0 z-30 bg-[#F4F8F5]/95 backdrop-blur-sm border-b border-[#D5E2DA]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#4A5D52] hover:text-[#141A17] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Ricomincia</span>
          </button>

          <p className="hidden sm:block text-xs font-medium text-[#4A5D52] truncate max-w-xs">
            {pathLabel}
          </p>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-mono tabular-nums text-[#141A17] font-medium whitespace-nowrap">
              Passo {currentStep} di {totalSteps}
            </span>
            <div className="flex items-center gap-1" aria-hidden="true">
              {Array.from({ length: totalSteps }).map((_, idx) => {
                const active = idx + 1 <= currentStep;
                return (
                  <span
                    key={idx}
                    className={`h-1.5 w-5 rounded-full transition-colors ${
                      active ? 'bg-[#141A17]' : 'bg-[#D5E2DA]'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 py-10 sm:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">{children}</div>
      </main>
    </div>
  );
}
