import { Club, ClubRecommendation, TestQuestion } from '../types';

export type TestAnswers = Record<string, string[]>;

const SCORE_LEVELS = [
  { min: 5, score: 92 },
  { min: 4, score: 86 },
  { min: 3, score: 80 },
  { min: 2, score: 72 },
  { min: 1, score: 66 },
  { min: 0, score: 65 }
];

function getScoreFromMatchCount(matchCount: number): number {
  const level = SCORE_LEVELS.find((item) => matchCount >= item.min);
  return level ? level.score : 65;
}

function buildReason(matchedTags: string[]): string {
  const reasons: string[] = [];

  if (matchedTags.some((tag) => ['创意表达', '舞台', '表达'].includes(tag))) {
    reasons.push('你对创意表达和舞台活动更感兴趣');
  }
  if (matchedTags.some((tag) => ['时间灵活', '稳定参与'].includes(tag))) {
    reasons.push('你的时间安排较灵活，适合参与常规活动');
  }
  if (matchedTags.some((tag) => ['团队合作', '社交活跃'].includes(tag))) {
    reasons.push('你更偏好团队合作和社交氛围');
  }
  if (matchedTags.some((tag) => ['技能提升', '项目实践', '成长'].includes(tag))) {
    reasons.push('你希望提升技能，适合实践型社团');
  }

  if (reasons.length === 0) {
    return '你的兴趣与该社团的活动方向有较高重合，适合进一步了解。';
  }

  return reasons.slice(0, 2).join('；') + '。';
}

export function collectUserTags(questions: TestQuestion[], answers: TestAnswers): string[] {
  const selectedTagList: string[] = [];

  questions.forEach((question) => {
    const selectedValues = answers[question.id] || [];

    question.options.forEach((option) => {
      if (selectedValues.includes(option.value)) {
        selectedTagList.push(...option.tags);
      }
    });
  });

  return Array.from(new Set(selectedTagList));
}

export function generateRecommendations(
  clubs: Club[],
  questions: TestQuestion[],
  answers: TestAnswers
): ClubRecommendation[] {
  const userTags = collectUserTags(questions, answers);

  return clubs
    .map((club) => {
      const matchedTags = club.matchKeywords.filter((tag) => userTags.includes(tag));
      const matchCount = matchedTags.length;

      return {
        ...club,
        matchedTags,
        matchScore: getScoreFromMatchCount(matchCount),
        matchReason: buildReason(matchedTags)
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 3);
}
