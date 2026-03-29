export type Category = '文艺类' | '体育类' | '学术科技类' | '公益志愿类' | '媒体宣传类';

export interface Club {
  id: string;
  name: string;
  category: Category;
  tags: string[];
  shortDescription: string;
  description: string;
  activities: string[];
  requirements: string[];
  weeklyTime: string;
  interview: boolean;
  matchKeywords: string[];
  matchScore?: number;
  matchReason?: string;
  image?: string;
}

export type QuestionType = 'single' | 'multiple';

export interface TestOption {
  label: string;
  value: string;
  tags: string[];
}

export interface TestQuestion {
  id: string;
  title: string;
  type: QuestionType;
  options: TestOption[];
}

export interface ClubRecommendation extends Club {
  matchScore: number;
  matchReason: string;
  matchedTags: string[];
}
