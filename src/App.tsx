/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronRight,
  Sparkles,
  Users,
  Trophy,
  ArrowLeft,
  Info,
  Clock,
  UserPlus
} from 'lucide-react';
import { CLUBS } from './data';
import { Club, Category, ClubRecommendation } from './types';
import { TEST_QUESTIONS } from './data/testQuestions';
import ClubsPage from './pages/ClubsPage';
import TestPageComponent from './pages/TestPage';
import ResultsPageComponent from './pages/ResultsPage';
import { generateRecommendations, TestAnswers } from './utils/recommend';

type Page = 'home' | 'test' | 'results' | 'square' | 'detail';

const TEST_ANSWERS_STORAGE_KEY = 'club_test_answers';
const RECOMMENDATIONS_STORAGE_KEY = 'club_recommendations';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedClub, setSelectedClub] = useState<Club | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category | '全部'>('全部');
  const [testAnswers, setTestAnswers] = useState<TestAnswers>({});
  const [recommendations, setRecommendations] = useState<ClubRecommendation[]>([]);

  useEffect(() => {
    try {
      const savedAnswers = localStorage.getItem(TEST_ANSWERS_STORAGE_KEY);
      const savedRecommendations = localStorage.getItem(RECOMMENDATIONS_STORAGE_KEY);

      if (savedAnswers) {
        setTestAnswers(JSON.parse(savedAnswers) as TestAnswers);
      }
      if (savedRecommendations) {
        setRecommendations(JSON.parse(savedRecommendations) as ClubRecommendation[]);
      }
    } catch {
      localStorage.removeItem(TEST_ANSWERS_STORAGE_KEY);
      localStorage.removeItem(RECOMMENDATIONS_STORAGE_KEY);
    }
  }, []);

  const navigateTo = (page: Page, club?: Club) => {
    if (club) {
      setSelectedClub(club);
    }
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleGenerateResults = () => {
    const nextRecommendations = generateRecommendations(CLUBS, TEST_QUESTIONS, testAnswers);
    setRecommendations(nextRecommendations);
    localStorage.setItem(TEST_ANSWERS_STORAGE_KEY, JSON.stringify(testAnswers));
    localStorage.setItem(RECOMMENDATIONS_STORAGE_KEY, JSON.stringify(nextRecommendations));
    navigateTo('results');
  };

  const handleRetest = () => {
    setTestAnswers({});
    setRecommendations([]);
    localStorage.removeItem(TEST_ANSWERS_STORAGE_KEY);
    localStorage.removeItem(RECOMMENDATIONS_STORAGE_KEY);
    navigateTo('test');
  };

  const handleViewDetailById = (clubId: string) => {
    const fromRecommendations = recommendations.find((item) => item.id === clubId);
    if (fromRecommendations) {
      navigateTo('detail', fromRecommendations);
      return;
    }

    const rawClub = CLUBS.find((item) => item.id === clubId);
    if (rawClub) {
      navigateTo('detail', rawClub);
    }
  };

  const HomePage = () => (
    <div className="flex flex-col gap-12 pb-20">
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 to-purple-700 text-white py-20 px-6 rounded-3xl mt-4">
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-6 leading-tight"
          >
            3分钟找到适合你的大学社团
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-blue-100 mb-10"
          >
            告别盲目报名，通过智能兴趣测试，精准匹配你的校园第二课堂。
          </motion.p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigateTo('test')}
              className="px-8 py-4 bg-white text-blue-600 rounded-full font-bold text-lg shadow-xl hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              立即测试
            </button>
            <button
              onClick={() => navigateTo('square')}
              className="px-8 py-4 bg-blue-500/30 backdrop-blur-md text-white border border-white/30 rounded-full font-bold text-lg hover:bg-blue-500/40 transition-colors"
            >
              浏览社团
            </button>
          </div>
        </div>
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-purple-400/20 rounded-full blur-3xl"></div>
      </section>

      <section className="px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-800">热门社团推荐</h2>
          <button onClick={() => navigateTo('square')} className="text-blue-600 font-medium flex items-center gap-1 hover:underline">
            查看全部 <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CLUBS.slice(0, 3).map((club) => (
            <motion.div
              key={club.id}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer"
              onClick={() => navigateTo('detail', club)}
            >
              {club.image && (
                <img src={club.image} alt={club.name} className="w-full h-48 object-cover" referrerPolicy="no-referrer" />
              )}
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded-md">{club.category}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{club.name}</h3>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">{club.shortDescription}</p>
                <div className="flex flex-wrap gap-2">
                  {club.tags.map((tag) => (
                    <span key={tag} className="text-[10px] text-gray-400 border border-gray-200 px-2 py-0.5 rounded-full">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );

  const SquarePage = () => (
    <ClubsPage
      clubs={CLUBS}
      searchQuery={searchQuery}
      activeCategory={activeCategory}
      onSearchChange={setSearchQuery}
      onCategoryChange={setActiveCategory}
      onViewDetail={(club) => navigateTo('detail', club)}
    />
  );

  const DetailPage = () => {
    if (!selectedClub) return null;

    return (
      <div className="max-w-5xl mx-auto py-10 px-4">
        <button
          onClick={() => navigateTo('square')}
          className="mb-8 flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors font-medium"
        >
          <ArrowLeft className="w-5 h-5" /> 返回列表
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            <section>
              <div className="relative h-80 rounded-3xl overflow-hidden mb-8 shadow-2xl bg-gray-100">
                {selectedClub.image && (
                  <img src={selectedClub.image} alt={selectedClub.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                  <div>
                    <span className="px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full mb-3 inline-block">{selectedClub.category}</span>
                    <h1 className="text-4xl font-bold text-white">{selectedClub.name}</h1>
                  </div>
                </div>
              </div>

              {'matchScore' in selectedClub && selectedClub.matchScore ? (
                <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                    {selectedClub.matchScore}
                  </div>
                  <div>
                    <p className="text-blue-900 font-bold">你与该社团匹配度为 {selectedClub.matchScore}%</p>
                    <p className="text-blue-700 text-sm">{selectedClub.matchReason || '该社团与你的兴趣偏好高度相关。'}</p>
                  </div>
                </div>
              ) : null}

              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Info className="w-5 h-5 text-blue-600" /> 社团介绍
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{selectedClub.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-blue-600" /> 日常活动
                    </h3>
                    <ul className="space-y-2">
                      {selectedClub.activities.map((act) => (
                        <li key={act} className="flex items-center gap-2 text-gray-600">
                          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" /> {act}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <UserPlus className="w-5 h-5 text-blue-600" /> 招新要求
                    </h3>
                    <ul className="space-y-2">
                      {selectedClub.requirements.map((req) => (
                        <li key={req} className="flex items-center gap-2 text-gray-600">
                          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" /> {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap gap-6 p-6 bg-gray-50 rounded-2xl">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-400">每周投入</p>
                      <p className="text-sm font-bold text-gray-700">{selectedClub.weeklyTime}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-400">是否面试</p>
                      <p className="text-sm font-bold text-gray-700">{selectedClub.interview ? '需要面试' : '无需面试'}</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-10 bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">加入社团</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                本轮仅展示测试与推荐流程，报名功能将在后续版本开放。
              </p>
              <button
                onClick={() => navigateTo('test')}
                className="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
              >
                去做兴趣测试
              </button>
              <button
                onClick={() => navigateTo('square')}
                className="w-full py-3 rounded-xl border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-colors mt-3"
              >
                返回社团广场
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-gray-900">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigateTo('home')}>
            <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
              社团招新智能匹配平台
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => navigateTo('home')} className={`text-sm font-medium ${currentPage === 'home' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`}>
              首页
            </button>
            <button onClick={() => navigateTo('square')} className={`text-sm font-medium ${currentPage === 'square' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`}>
              社团广场
            </button>
            <button onClick={() => navigateTo('test')} className={`px-4 py-2 rounded-full text-sm font-bold shadow-md transition-colors ${currentPage === 'test' ? 'bg-blue-700 text-white' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
              兴趣测试
            </button>
          </div>
        </div>
        <div className="md:hidden px-4 pb-3 flex items-center gap-2 overflow-x-auto">
          <button onClick={() => navigateTo('home')} className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap ${currentPage === 'home' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
            首页
          </button>
          <button onClick={() => navigateTo('square')} className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap ${currentPage === 'square' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
            社团广场
          </button>
          <button onClick={() => navigateTo('test')} className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap ${currentPage === 'test' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
            兴趣测试
          </button>
          <button onClick={() => navigateTo('results')} className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap ${currentPage === 'results' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
            推荐结果
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {currentPage === 'home' && <HomePage />}
            {currentPage === 'test' && (
              <TestPageComponent
                questions={TEST_QUESTIONS}
                answers={testAnswers}
                onAnswersChange={setTestAnswers}
                onSubmit={handleGenerateResults}
              />
            )}
            {currentPage === 'results' && (
              <ResultsPageComponent
                recommendations={recommendations}
                onViewDetail={handleViewDetailById}
                onRetest={handleRetest}
                onGoTest={() => navigateTo('test')}
              />
            )}
            {currentPage === 'square' && <SquarePage />}
            {currentPage === 'detail' && <DetailPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="bg-white border-t border-gray-100 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center">
              <Users className="w-4 h-4 text-gray-500" />
            </div>
            <span className="font-bold text-gray-400">社团招新智能匹配平台</span>
          </div>
          <p className="text-sm text-gray-400">© 2026 高校社团联合会 · 为新生开启精彩校园生活</p>
        </div>
      </footer>
    </div>
  );
}
