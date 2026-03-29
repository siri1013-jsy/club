import { TestQuestion } from '../types';

interface QuestionCardProps {
  question: TestQuestion;
  selectedValues: string[];
  onChange: (questionId: string, values: string[]) => void;
}

export default function QuestionCard({ question, selectedValues, onChange }: QuestionCardProps) {
  const handleOptionClick = (value: string) => {
    if (question.type === 'single') {
      onChange(question.id, [value]);
      return;
    }

    const nextValues = selectedValues.includes(value)
      ? selectedValues.filter((item) => item !== value)
      : [...selectedValues, value];

    onChange(question.id, nextValues);
  };

  return (
    <section className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
      <div className="flex items-center justify-between gap-3 mb-4">
        <h3 className="text-base md:text-lg font-bold text-gray-900">{question.title}</h3>
        <span className="text-xs px-2.5 py-1 rounded-full bg-gray-100 text-gray-500">
          {question.type === 'single' ? '单选' : '多选'}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {question.options.map((option) => {
          const active = selectedValues.includes(option.value);

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => handleOptionClick(option.value)}
              className={`text-left px-4 py-3 rounded-xl border transition-colors ${
                active
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-blue-300'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}
