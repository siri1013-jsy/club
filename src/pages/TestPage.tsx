import { useMemo, useState } from 'react';
import QuestionCard from '../components/QuestionCard';
import { TestQuestion } from '../types';
import { TestAnswers } from '../utils/recommend';

interface TestPageProps {
  questions: TestQuestion[];
  answers: TestAnswers;
  onAnswersChange: (nextAnswers: TestAnswers) => void;
  onSubmit: () => void;
}

export default function TestPage({ questions, answers, onAnswersChange, onSubmit }: TestPageProps) {
  const [error, setError] = useState('');

  const completedCount = useMemo(() => {
    return questions.filter((question) => (answers[question.id] || []).length > 0).length;
  }, [questions, answers]);

  const handleAnswerChange = (questionId: string, values: string[]) => {
    const nextAnswers: TestAnswers = {
      ...answers,
      [questionId]: values
    };

    onAnswersChange(nextAnswers);
    setError('');
  };

  const handleSubmit = () => {
    const uncompleted = questions.some((question) => (answers[question.id] || []).length === 0);

    if (uncompleted) {
      setError('题目还未完成，请先完成全部问题后再生成推荐结果。');
      return;
    }

    onSubmit();
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">兴趣测试</h2>
        <p className="text-gray-500">
          完成几个简单问题，系统将为你推荐适合的社团。
        </p>
        <p className="text-sm text-blue-600 mt-2">已完成 {completedCount} / {questions.length} 题</p>
      </header>

      <div className="space-y-4">
        {questions.map((question) => (
          <div key={question.id}>
            <QuestionCard
              question={question}
              selectedValues={answers[question.id] || []}
              onChange={handleAnswerChange}
            />
          </div>
        ))}
      </div>

      {error && (
        <div className="mt-5 px-4 py-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 text-sm">
          {error}
        </div>
      )}

      <div className="mt-8">
        <button
          onClick={handleSubmit}
          className="w-full md:w-auto px-7 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
        >
          生成推荐结果
        </button>
      </div>
    </div>
  );
}
