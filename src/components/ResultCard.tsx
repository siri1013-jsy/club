import { ChevronRight } from 'lucide-react';
import { ClubRecommendation } from '../types';

interface ResultCardProps {
  club: ClubRecommendation;
  onViewDetail: (clubId: string) => void;
}

export default function ResultCard({ club, onViewDetail }: ResultCardProps) {
  return (
    <article className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <h3 className="text-xl font-bold text-gray-900">{club.name}</h3>
        <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold">
          匹配度 {club.matchScore}%
        </span>
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">{club.category}</span>
        {club.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-600">
            {tag}
          </span>
        ))}
      </div>

      <p className="text-sm text-gray-600 leading-relaxed mb-4">{club.matchReason}</p>

      <button
        onClick={() => onViewDetail(club.id)}
        className="inline-flex items-center gap-1 px-4 py-2 rounded-lg border border-blue-200 text-blue-600 hover:bg-blue-50 transition-colors"
      >
        查看详情 <ChevronRight className="w-4 h-4" />
      </button>
    </article>
  );
}
