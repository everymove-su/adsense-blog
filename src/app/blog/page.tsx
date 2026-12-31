import type { Metadata } from 'next';
import Link from 'next/link';
import CategoryTabs from '@/components/post/CategoryTabs';
import PostRow from '@/components/post/PostRow';
import { CATEGORIES, POSTS_PER_PAGE, SITE_CONFIG } from '@/constants/site';
import { getPublishedPosts } from '@/lib/posts';

export const metadata: Metadata = {
  title: '전체 글',
  description: `${SITE_CONFIG.name}의 모든 글을 주제별로 확인해 보세요.`,
};

interface BlogPageProps {
  searchParams: Promise<{ page?: string; category?: string }>;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;
  const activeCategory = CATEGORIES.find((category) => category === params.category) ?? null;
  const posts = getPublishedPosts().filter(
    (post) => !activeCategory || post.category === activeCategory
  );
  const totalPages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));
  const currentPage = Math.min(totalPages, Math.max(1, Number(params.page) || 1));
  const visiblePosts = posts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );
  const pageHref = (page: number) =>
    `/blog?${activeCategory ? `category=${encodeURIComponent(activeCategory)}&` : ''}page=${page}`;

  return (
    <>
      <section className="bg-won text-white">
        <div className="mx-auto max-w-3xl px-5 pb-6 pt-6">
          <h1 className="text-3xl font-bold tracking-tight">{activeCategory ?? '전체 글'}</h1>
          <div className="mt-5">
            <CategoryTabs active={activeCategory} />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-5 pt-3">
        {visiblePosts.length > 0 ? (
          <ul>
            {visiblePosts.map((post) => (
              <PostRow key={post.slug} post={post} />
            ))}
          </ul>
        ) : (
          <p className="py-16 text-soft">
            아직 이 주제로 쓴 글이 없습니다.{' '}
            <Link href="/blog" className="text-won underline underline-offset-4">
              전체 글 보기
            </Link>
          </p>
        )}

        {totalPages > 1 && (
          <nav className="mt-8 flex flex-wrap gap-2" aria-label="페이지">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Link
                key={page}
                href={pageHref(page)}
                aria-current={page === currentPage ? 'page' : undefined}
                className={`min-w-11 px-3 py-2 text-center tabular-nums ${
                  page === currentPage ? 'bg-won font-bold text-white' : 'hover:bg-won-tint'
                }`}
              >
                {page}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </>
  );
}
