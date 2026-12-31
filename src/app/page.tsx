import Link from 'next/link';
import CategoryTabs from '@/components/post/CategoryTabs';
import LeadPost from '@/components/post/LeadPost';
import PostRow from '@/components/post/PostRow';
import { HOME_POSTS_LIMIT } from '@/constants/site';
import { getPublishedPosts } from '@/lib/posts';

export default function HomePage() {
  const [lead, ...rest] = getPublishedPosts().slice(0, HOME_POSTS_LIMIT);

  return (
    <>
      <section className="bg-won text-white">
        <div className="mx-auto max-w-3xl px-5 pb-6 pt-8 sm:pt-14">
          <h1 className="text-[2.375rem] font-bold leading-[1.22] tracking-[-0.035em] sm:text-6xl">
            덜 쓰고
            <br />
            덜 기다린 기록
          </h1>
          <p className="mt-4 max-w-md">
            아이 키우는 직장인이 직접 해보고, 아낀 돈과 시간을 숫자로 적어둡니다.
          </p>
          <div className="mt-8">
            <CategoryTabs active={null} />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-5 pt-8">
        {lead ? (
          <LeadPost post={lead} />
        ) : (
          <p className="py-16 text-soft">첫 글을 준비하고 있습니다.</p>
        )}

        {rest.length > 0 && (
          <ul className="mt-4">
            {rest.map((post) => (
              <PostRow key={post.slug} post={post} />
            ))}
          </ul>
        )}

        {lead && (
          <Link
            href="/blog"
            className="mt-8 inline-block bg-won px-5 py-3 font-bold text-white hover:bg-won-deep"
          >
            전체 글 보기
          </Link>
        )}
      </div>
    </>
  );
}
