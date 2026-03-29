import { useMemo } from 'react';
import { Search } from 'lucide-react';
import CategoryFilter from '../components/CategoryFilter';
import ClubCard from '../components/ClubCard';
import SearchBar from '../components/SearchBar';
import { Club, Category } from '../types';

interface ClubsPageProps {
  clubs: Club[];
  searchQuery: string;
  activeCategory: Category | '全部';
  onSearchChange: (value: string) => void;
  onCategoryChange: (category: Category | '全部') => void;
  onViewDetail: (club: Club) => void;
}

export default function ClubsPage({
  clubs,
  searchQuery,
  activeCategory,
  onSearchChange,
  onCategoryChange,
  onViewDetail
}: ClubsPageProps) {
  const filteredClubs = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase();

    return clubs.filter((club) => {
      const matchesCategory = activeCategory === '全部' || club.category === activeCategory;
      const matchesSearch =
        keyword.length === 0 ||
        club.name.toLowerCase().includes(keyword) ||
        club.shortDescription.toLowerCase().includes(keyword);

      return matchesCategory && matchesSearch;
    });
  }, [clubs, searchQuery, activeCategory]);

  return (
    <div className="py-10 px-4">
      <div className="max-w-4xl mx-auto mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">社团广场</h2>

        <div className="flex flex-col gap-6">
          <SearchBar value={searchQuery} onChange={onSearchChange} />
          <CategoryFilter activeCategory={activeCategory} onChange={onCategoryChange} />
        </div>
      </div>

      {filteredClubs.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {filteredClubs.map((club) => (
            <div key={club.id}>
              <ClubCard club={club} onViewDetail={onViewDetail} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="text-gray-300 mb-4 flex justify-center">
            <Search className="w-16 h-16" />
          </div>
          <p className="text-gray-500">未找到符合条件的社团，请尝试更换关键词</p>
        </div>
      )}
    </div>
  );
}
