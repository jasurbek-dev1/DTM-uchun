import { useState, useEffect } from 'react';
import { Clock, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import { Test, TestResult, storage } from '../utils/storage';
import { useAuth } from '../contexts/AuthContext';

interface TestTakingProps {
  test: Test;
  onComplete: () => void;
}

export const TestTaking = ({ test, onComplete }: TestTakingProps) => {
  const { user } = useAuth();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState(test.timeLimitMinutes * 60);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const currentQuestion = test.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / test.questions.length) * 100;

  const handleAnswer = (questionId: string, answerIndex: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answerIndex }));
  };

  const handleSubmit = () => {
    if (!user) return;

    let score = 0;
    test.questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) {
        score++;
      }
    });

    const result: TestResult = {
      id: Date.now().toString(),
      userId: user.id,
      testId: test.id,
      answers,
      score,
      completedAt: new Date().toISOString(),
      userCode: user.uniqueCode,
      userName: `${user.firstName} ${user.lastName}`,
    };

    storage.saveResult(result);
    setShowResults(true);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (showResults) {
    const score = test.questions.filter((q) => answers[q.id] === q.correctAnswer).length;
    const percentage = Math.round((score / test.questions.length) * 100);

    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="inline-block bg-green-100 p-4 rounded-full mb-6">
              <CheckCircle className="h-16 w-16 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Test Tugadi!</h2>
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <p className="text-5xl font-bold text-green-600 mb-2">{percentage}%</p>
              <p className="text-gray-600 text-lg">
                {score} ta savolni {test.questions.length} dan to‘g‘ri javob berdingiz
              </p>
            </div>
            <button
              onClick={onComplete}
              className="bg-green-600 text-white py-3 px-8 rounded-lg hover:bg-green-700 transition-colors font-medium"
            >
              Testlar bo‘limiga qaytish
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-green-600 text-white p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">{test.title}</h2>
              <div className="flex items-center space-x-2 bg-green-700 px-4 py-2 rounded-lg">
                <Clock className="h-5 w-5" />
                <span className="font-mono text-lg font-bold">{formatTime(timeLeft)}</span>
              </div>
            </div>
            <div className="w-full bg-green-700 rounded-full h-2">
              <div
                className="bg-white h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-green-100 mt-2 text-sm">
              Savol {currentQuestionIndex + 1} / {test.questions.length}
            </p>
          </div>

          <div className="p-8">
            <div className="mb-6">
              <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium mb-4">
                {currentQuestion.subject.replace('_', ' ').toUpperCase()}
              </span>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                {currentQuestion.questionText}
              </h3>
              {currentQuestion.imageUrl && (
                <img
                  src={currentQuestion.imageUrl}
                  alt="Savol rasmi"
                  className="max-w-full h-auto rounded-lg mb-6 border border-gray-200"
                />
              )}
            </div>

            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(currentQuestion.id, index)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    answers[currentQuestion.id] === index
                      ? 'border-green-600 bg-green-50'
                      : 'border-gray-200 hover:border-green-300 bg-white'
                  }`}
                >
                  <div className="flex items-center">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mr-3 ${
                        answers[currentQuestion.id] === index
                          ? 'border-green-600 bg-green-600'
                          : 'border-gray-300'
                      }`}
                    >
                      {answers[currentQuestion.id] === index && (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                    <span className="text-gray-800">{option}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-200 p-6 bg-gray-50 flex justify-between">
            <button
              onClick={() => setCurrentQuestionIndex((prev) => Math.max(0, prev - 1))}
              disabled={currentQuestionIndex === 0}
              className="flex items-center space-x-2 px-6 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
              <span>Orqaga</span>
            </button>

            {currentQuestionIndex === test.questions.length - 1 ? (
              <button
                onClick={handleSubmit}
                className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
              >
                Testni yakunlash
              </button>
            ) : (
              <button
                onClick={() =>
                  setCurrentQuestionIndex((prev) => Math.min(test.questions.length - 1, prev + 1))
                }
                className="flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <span>Keyingi</span>
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>

        <div className="mt-6 bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-600 mb-3 font-medium">Savol navigatori</p>
          <div className="flex flex-wrap gap-2">
            {test.questions.map((q, index) => (
              <button
                key={q.id}
                onClick={() => setCurrentQuestionIndex(index)}
                className={`w-10 h-10 rounded-lg font-medium transition-all ${
                  index === currentQuestionIndex
                    ? 'bg-green-600 text-white'
                    : answers[q.id] !== undefined
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
