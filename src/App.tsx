import { useState } from 'react';
import { Layout } from './components/Layout';
import { levels } from './data/levels';
import type { ValidationResult } from './types';

function App() {
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [code, setCode] = useState(levels[0].initialCode);
  const [consoleOutput, setConsoleOutput] = useState<string[]>([]);
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);

  const currentLevel = levels[currentLevelIndex];

  const handleRun = () => {
    const result = currentLevel.validate(code);
    setValidationResult(result);
    setConsoleOutput(result.output);
  };

  const handleNextLevel = () => {
    if (currentLevelIndex < levels.length - 1) {
      const nextIndex = currentLevelIndex + 1;
      setCurrentLevelIndex(nextIndex);
      setCode(levels[nextIndex].initialCode);
      setConsoleOutput([]);
      setValidationResult(null);
    } else {
      alert("Félicitations ! Vous avez terminé tous les niveaux disponibles.");
    }
  };

  const handleReset = () => {
    setCode(currentLevel.initialCode);
    setConsoleOutput([]);
    setValidationResult(null);
  };

  return (
    <Layout
      level={currentLevel}
      code={code}
      onCodeChange={(val) => setCode(val || "")}
      onRun={handleRun}
      onNext={handleNextLevel}
      onReset={handleReset}
      consoleOutput={consoleOutput}
      validationResult={validationResult}
    />
  );
}

export default App;
