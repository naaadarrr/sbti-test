import { useState, useEffect, useCallback } from 'react';
import { questions, drinkGateQ1, drinkGateQ2 } from '../data';

export default function TestPage({ onFinish }: { onFinish: (answers: Record<string, number>) => void }) {
  const [questionList, setQuestionList] = useState<any[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Shuffle standard questions
    const shuffled = [...questions];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    // Insert drinkGateQ1 at random position (not at the very beginning, maybe between index 1 and length)
    const insertPos = Math.floor(Math.random() * shuffled.length) + 1;
    const initialList = [...shuffled.slice(0, insertPos), drinkGateQ1, ...shuffled.slice(insertPos)];
    setQuestionList(initialList);
  }, []);

  const currentList = useCallback(() => {
    const list = [...questionList];
    const gate1Index = list.findIndex(q => q.id === 'drink_gate_q1');
    if (gate1Index !== -1 && answers['drink_gate_q1'] === 3) {
      // Insert drinkGateQ2 if not already there
      if (!list.find(q => q.id === 'drink_gate_q2')) {
        list.splice(gate1Index + 1, 0, drinkGateQ2);
      }
    }
    return list;
  }, [questionList, answers]);

  const activeList = currentList();
  const totalQuestions = activeList.length;
  const currentQuestion = activeList[currentIndex];
  const progressPercent = totalQuestions > 0 ? (currentIndex / totalQuestions) * 100 : 0;

  const handleAnswer = (questionId: string, value: number) => {
    setAnswers(prev => {
      const next = { ...prev, [questionId]: value };
      if (questionId === 'drink_gate_q1' && value !== 3) {
        delete next['drink_gate_q2'];
      }
      return next;
    });

    if (currentIndex < totalQuestions - 1) {
      setTimeout(() => {
        setCurrentIndex(prev => prev + 1);
      }, 300);
    }
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    onFinish(answers);
  };

  const isAllAnswered = activeList.every(q => answers[q.id] !== undefined);
  const isCurrentAnswered = currentQuestion && answers[currentQuestion.id] !== undefined;

  if (activeList.length === 0) {
    return <div className="min-h-screen flex items-center justify-center">准备题目中...</div>;
  }

  const optionLetters = ["A", "B", "C", "D"];

  return (
    <div className="max-w-2xl mx-auto p-4 md:p-8 min-h-screen flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <button onClick={() => window.location.reload()} className="font-bold text-lg hover:opacity-70">
          ← SBTI
        </button>
        <span className="text-sm text-gray-500 font-medium">
          {isAllAnswered ? "全部完成 ✓" : `第 ${currentIndex + 1} / ${totalQuestions} 题`}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="mb-8 flex items-center gap-4">
        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-black transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      {currentQuestion && (
        <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-gray-100 flex-1 flex flex-col animate-slide-up" key={currentQuestion.id}>
          <div className="inline-block bg-yellow-100 text-yellow-800 text-xs font-bold px-3 py-1 rounded-full mb-6 self-start">
            {currentQuestion.special ? "✨ 补充题" : `第 ${currentIndex + 1} 题`}
          </div>
          
          <h2 className="text-xl md:text-2xl font-bold mb-8 leading-relaxed">
            {currentQuestion.text}
          </h2>

          <div className="flex flex-col gap-3 mt-auto">
            {currentQuestion.options.map((opt: any, idx: number) => {
              const isSelected = answers[currentQuestion.id] === opt.value;
              return (
                <button
                  key={opt.value}
                  onClick={() => handleAnswer(currentQuestion.id, opt.value)}
                  className={`flex items-center text-left p-4 rounded-2xl border-2 transition-all ${
                    isSelected 
                      ? 'border-black bg-gray-50 shadow-sm scale-[1.02]' 
                      : 'border-gray-100 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <span className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold mr-4 ${
                    isSelected ? 'bg-black text-white' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {optionLetters[idx]}
                  </span>
                  <span className={`text-base md:text-lg font-medium ${isSelected ? 'text-black' : 'text-gray-700'}`}>
                    {opt.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="mt-8 flex gap-4">
        {currentIndex > 0 && (
          <button 
            onClick={handlePrev}
            className="px-6 py-4 rounded-2xl font-bold bg-white border-2 border-gray-200 hover:bg-gray-50 transition-colors"
          >
            ← 上一题
          </button>
        )}
        
        {currentIndex < totalQuestions - 1 ? (
          <button 
            onClick={handleNext}
            disabled={!isCurrentAnswered}
            className={`flex-1 py-4 rounded-2xl font-bold transition-all ${
              isCurrentAnswered 
                ? 'bg-black text-white hover:bg-gray-800 hover:scale-[1.02]' 
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            下一题 →
          </button>
        ) : (
          <button 
            onClick={handleSubmit}
            disabled={!isCurrentAnswered}
            className={`flex-1 py-4 rounded-2xl font-bold transition-all ${
              isCurrentAnswered 
                ? 'bg-black text-white hover:bg-gray-800 hover:scale-[1.02]' 
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            {isCurrentAnswered ? '点击交卷 →' : '请先选择答案'}
          </button>
        )}
      </div>
      
      {isAllAnswered && currentIndex < totalQuestions - 1 && (
        <button 
          onClick={handleSubmit}
          className="mt-4 py-3 text-sm font-bold text-gray-500 hover:text-black transition-colors"
        >
          跳过剩余题目，直接查看结果
        </button>
      )}
    </div>
  );
}
