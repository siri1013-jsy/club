import ResultCard from '../components/ResultCard';
import { ClubRecommendation } from '../types';

interface ResultsPageProps {
  recommendations: ClubRecommendation[];
  onViewDetail: (clubId: string) => void;
  onRetest: () => void;
  onGoTest: () => void;
}

export default function ResultsPage({ recommendations, onViewDetail, onRetest, onGoTest }: ResultsPageProps) {
  if (recommendations.length === 0) {
    return (
      <div className="max-w-3xl mx-auto py-14 px-4 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">推荐结果</h2>
        <p className="text-gray-500 mb-8">你还没有完成兴趣测试，请先完成测试后查看推荐结果。</p>
        <button
          onClick={onGoTest}
          className="px-7 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
        >
          去完成测试
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">推荐结果</h2>
        <p className="text-gray-500">根据你的兴趣和时间安排，以下社团更适合你。</p>
      </header>

      <div className="space-y-4">
        {recommendations.map((club) => (
          <div key={club.id}>
            <ResultCard club={club} onViewDetail={onViewDetail} />
          </div>
        ))}
      </div>

      <div className="mt-8">
        <button
          onClick={onRetest}
          className="px-7 py-3 rounded-xl border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
        >
          重新测试
        </button>
      </div>
    </div>
  );
}
