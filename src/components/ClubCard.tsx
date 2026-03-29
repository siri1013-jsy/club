import { ChevronRight } from 'lucide-react';
import { Club } from '../types';

interface ClubCardProps {
  club: Club;
  onViewDetail: (club: Club) => void;
}

export default function ClubCard({ club, onViewDetail }: ClubCardProps) {
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden h-full flex flex-col">
      {club.image && (
        <div className="relative h-44 overflow-hidden">
          <img src={club.image} alt={club.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-blue-600 text-xs font-bold rounded-full shadow-sm">
              {club.category}
            </span>
          </div>
        </div>
      )}

      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{club.name}</h3>
        <p className="text-gray-500 text-sm mb-5 line-clamp-2">{club.shortDescription}</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {club.tags.map((tag) => (
            <span key={tag} className="text-[10px] text-gray-500 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>

        <button
          onClick={() => onViewDetail(club)}
          className="mt-auto px-4 py-2.5 border border-blue-200 text-blue-600 rounded-xl font-medium hover:bg-blue-50 transition-colors flex items-center justify-center gap-1"
        >
          查看详情 <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
