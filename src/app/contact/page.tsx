import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/constants/site';

export const metadata: Metadata = {
  title: '문의하기',
  description: `${SITE_CONFIG.name}에 문의사항이 있으시면 이메일로 연락해 주세요. 주제 제안, 오류 신고, 광고 문의 등을 받고 있습니다.`,
};

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-5 pt-8">
      {/* 페이지 헤더 */}
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-ink mb-3">문의하기</h1>
        <p className="text-soft text-lg">
          궁금한 점이 있으시면 언제든지 연락해 주세요.
        </p>
      </header>


      {/* 이메일 문의 */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-ink mb-4 pb-2 border-b-2 border-won">
          이메일 문의
        </h2>
        <div className="bg-won-tint p-6">
          <p className="text-ink leading-relaxed mb-4">
            문의사항은 아래 이메일로 보내 주시면 확인 후 빠르게 답변드리겠습니다.
          </p>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="inline-flex items-center gap-2 bg-won text-white px-5 py-3 hover:bg-won-deep transition-colors font-medium"
          >
            {SITE_CONFIG.email}
          </a>
        </div>
      </section>

      {/* 문의 유형 */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-ink mb-4 pb-2 border-b-2 border-won">
          이런 문의를 받고 있어요
        </h2>
        <ul className="space-y-3">
          {[
            { title: '주제 제안', desc: '다뤄 줬으면 하는 주제가 있으신가요? 알려 주세요.' },
            { title: '오류 신고', desc: '글 내용 중 잘못되었거나 바뀐 정보가 있다면 알려 주시면 바로 수정하겠습니다.' },
            { title: '저작권 문의', desc: '콘텐츠 사용 및 저작권 관련 문의는 이메일로 해주세요.' },
            { title: '광고 및 협업 문의', desc: '광고, 협찬, 콜라보레이션 관련 문의도 환영합니다.' },
          ].map((item) => (
            <li key={item.title} className="flex gap-3 p-4 bg-white border border-rule">
              <span className="mt-0.5 text-won font-bold shrink-0">•</span>
              <div>
                <p className="font-semibold text-ink">{item.title}</p>
                <p className="text-soft text-sm mt-0.5">{item.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* 안내 */}
      <section className="mb-10">
        <div className="bg-won-tint p-5 text-sm text-ink leading-relaxed">
          문의 내용에 따라 답변까지 1~3 영업일이 소요될 수 있습니다. 스팸으로 분류되는 경우가 있으니
          답장이 없을 경우 스팸함을 확인해 주세요.
        </div>
      </section>

    </div>
  );
}
