import { useState } from 'react';
import StartPage from './components/StartPage';
import TestPage from './components/TestPage';
import ResultPage from './components/ResultPage';
import { calculateResult } from './scoring';

export default function App() {
  const [view, setView] = useState<'start' | 'test' | 'result'>('start');
  const [result, setResult] = useState<ReturnType<typeof calculateResult> | null>(null);

  const handleStart = () => {
    setView('test');
  };

  const handleFinish = (answers: Record<string, number>) => {
    const res = calculateResult(answers);
    setResult(res);
    setView('result');
  };

  const handleRestart = () => {
    setResult(null);
    setView('start');
  };

  return (
    <div className="min-h-screen bg-[#fffbeb] text-gray-900 font-sans selection:bg-yellow-200">
      {view === 'start' && <StartPage onStart={handleStart} />}
      {view === 'test' && <TestPage onFinish={handleFinish} />}
      {view === 'result' && result && <ResultPage result={result} onRestart={handleRestart} />}
    </div>
  );
}
