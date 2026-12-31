import type { Metadata } from 'next';
import AdSenseUnit from '@/components/ads/AdSenseUnit';
import { CATEGORIES, SITE_CONFIG } from '@/constants/site';

export const metadata: Metadata = {
  title: '소개',
  description: `${SITE_CONFIG.name} 소개 페이지입니다. 아이 키우는 직장인이 시간과 돈을 아끼려고 직접 알아보고 써본 것들을 기록합니다.`,
};

const CATEGORY_INTRO: Record<(typeof CATEGORIES)[number], string> = {
  가족여행: '아이와 함께 가는 숙소와 여행, 비용을 어떻게 나누고 줄였는지',
  '외출 꿀팁': '주차비, 웨이팅처럼 나가기 전에 알면 아끼는 정보',
  '고정비 줄이기': '매달 나가는 돈을 점검하고 줄이는 방법',
  'AI 써보기': '일상에서 AI를 직접 써보고 쓸 만했던 것과 아니었던 것',
  '직장인 공부': '퇴근 후 준비한 자격증과 공부 방법',
};

const PRINCIPLES = [
  {
    title: '직접 겪은 것과 찾아본 것을 구분합니다',
    desc: '직접 다녀오거나 써본 내용은 경험으로, 찾아본 내용은 출처나 확인 시점과 함께 적습니다. 가격과 운영 정보는 바뀔 수 있으니 방문 전에 다시 확인해 주세요.',
  },
  {
    title: 'AI를 활용하되 사람이 확인합니다',
    desc: '초안을 정리할 때 AI 도구를 활용합니다. 운영자가 경험을 더하고 내용을 확인한 뒤에 발행합니다.',
  },
  {
    title: '광고와 제휴는 표시합니다',
    desc: '사이트에 광고가 표시될 수 있습니다. 구매나 예약 시 수수료를 받는 링크가 있는 글에는 그 사실을 글 맨 앞에 적습니다.',
  },
  {
    title: '틀린 내용은 고칩니다',
    desc: '잘못되었거나 바뀐 정보를 알려 주시면 확인하고 수정하겠습니다.',
  },
];

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      {/* 페이지 헤더 */}
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">블로그 소개</h1>
        <p className="text-gray-500 text-lg">
          {SITE_CONFIG.name}에 오신 것을 환영합니다.
        </p>
      </header>

      {/* 광고 */}
      <div className="mb-10">
        <AdSenseUnit position="TOP" />
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-100">
          어떤 블로그인가요?
        </h2>
        <p className="text-gray-700 leading-relaxed">
          아이를 키우며 회사에 다니다 보니 시간도 돈도 늘 빠듯합니다. 그래서 조금이라도 아낄 수
          있는 방법을 찾아 직접 해보고, 같은 고민을 하는 분들이 덜 헤매도록 정리하고 있습니다.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-100">
          다루는 주제
        </h2>
        <ul className="space-y-4">
          {CATEGORIES.map((category) => (
            <li key={category} className="p-4 bg-gray-50 rounded-lg">
              <strong className="text-gray-900 block mb-1">{category}</strong>
              <p className="text-gray-600 text-sm leading-relaxed">{CATEGORY_INTRO[category]}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-100">
          운영 원칙
        </h2>
        <ul className="space-y-4">
          {PRINCIPLES.map(({ title, desc }) => (
            <li key={title} className="p-4 bg-gray-50 rounded-lg">
              <strong className="text-gray-900 block mb-1">{title}</strong>
              <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 연락처 */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-100">
          연락처
        </h2>
        <p className="text-gray-700 leading-relaxed">
          글에 대한 질문, 수정 제안, 기타 문의는 이메일로 편하게 연락 주세요.{' '}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="text-blue-600 hover:text-blue-700 underline"
          >
            {SITE_CONFIG.email}
          </a>
        </p>
      </section>

      {/* 광고 - 하단 */}
      <div className="mt-10">
        <AdSenseUnit position="BOTTOM" />
      </div>
    </div>
  );
}
