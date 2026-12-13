import { useState } from 'react';
import { EntryGate } from './components/EntryGate';
import { HasIdeaPath } from './components/HasIdeaPath';
import { NoIdeaPath } from './components/NoIdeaPath';
import { WizardShell } from './components/WizardShell';
import { WizardPath } from './types/market';

export default function App() {
  const [selectedPath, setSelectedPath] = useState<WizardPath | null>(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      return 'no-idea';
    }
    return null;
  });
  const [currentStep, setCurrentStep] = useState<number>(1);

  const handleSelectPath = (path: WizardPath) => {
    setSelectedPath(path);
    setCurrentStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRestart = () => {
    setSelectedPath(null);
    setCurrentStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStepChange = (nextStep: number) => {
    setCurrentStep(nextStep);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!selectedPath) {
    return <EntryGate onSelectPath={handleSelectPath} />;
  }

  const pathLabel =
    selectedPath === 'no-idea'
      ? 'Non hai idea di che business iniziare'
      : "Hai un'idea ma non sai dove iniziare";

  return (
    <WizardShell
      currentStep={currentStep}
      totalSteps={4}
      pathLabel={pathLabel}
      onReset={handleRestart}
    >
      {selectedPath === 'no-idea' ? (
        <NoIdeaPath
          step={currentStep}
          onStepChange={handleStepChange}
          onRestart={handleRestart}
        />
      ) : (
        <HasIdeaPath
          step={currentStep}
          onStepChange={handleStepChange}
          onRestart={handleRestart}
        />
      )}
    </WizardShell>
  );
}
