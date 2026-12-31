export const SITE_CONFIG = {
  name: '데일리로그팁',
  description: '직장인 아빠가 시간과 돈을 아끼는 방법을 기록합니다. 가족여행, 외출 꿀팁, 고정비 줄이기, AI 활용, 직장인 공부까지 직접 겪은 것 위주로 정리합니다.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://dailylogtip.com',
  ogImage: '/og-image.png',
  author: '데일리로그팁',
  email: 'zpton0176@gmail.com',
} as const;

export const CATEGORIES = [
  '가족여행',
  '외출 꿀팁',
  '고정비 줄이기',
  'AI 써보기',
  '직장인 공부',
] as const;

export type Category = typeof CATEGORIES[number];

export const POSTS_PER_PAGE = 10;
export const HOME_POSTS_LIMIT = 6;
