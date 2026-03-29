import { Category } from '../types';

interface CategoryFilterProps {
  activeCategory: Category | '全部';
  onChange: (category: Category | '全部') => void;
}

const CATEGORIES: (Category | '全部')[] = ['全部', '文艺类', '体育类', '学术科技类', '公益志愿类', '媒体宣传类'];

export default function CategoryFilter({ activeCategory, onChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map((category) => (
        <button
          key={category}
          onClick={() => onChange(category)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            activeCategory === category
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-white text-gray-500 border border-gray-200 hover:border-blue-300'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
