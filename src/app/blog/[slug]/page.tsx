import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { format } from 'date-fns';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import { getAllPosts, getPostBySlug, getRelatedPosts } from '@/lib/posts';
import { SITE_CONFIG } from '@/constants/site';
import AdSenseUnit from '@/components/ads/AdSenseUnit';
import JsonLd from '@/components/seo/JsonLd';
import PostRow from '@/components/post/PostRow';

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts().filter((post) => post.status === 'published');
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: '포스트를 찾을 수 없습니다' };
  }

  const ogImageUrl = post.thumbnail
    ? `${SITE_CONFIG.url}${post.thumbnail}`
    : `${SITE_CONFIG.url}${SITE_CONFIG.ogImage}`;

  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: {
      canonical: post.canonicalUrl || `${SITE_CONFIG.url}/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      url: `${SITE_CONFIG.url}/blog/${post.slug}`,
      publishedTime: post.publishAt,
      authors: [post.author],
      tags: post.tags,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: post.thumbnailAlt || post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [ogImageUrl],
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post || post.status !== 'published') {
    notFound();
  }

  const relatedPosts = getRelatedPosts(slug, 3);

  const formattedDate = format(new Date(post.publishAt), 'yyyy년 M월 d일');

  return (
    <>
      <JsonLd post={post} />

      <article className="mx-auto max-w-3xl px-5 pt-8 sm:pt-12">
        <header>
          <Link
            href={`/blog?category=${encodeURIComponent(post.category)}`}
            className="font-medium text-won underline-offset-4 hover:underline"
          >
            {post.category}
          </Link>
          <h1 className="mt-2 text-[1.75rem] font-bold leading-[1.35] tracking-[-0.025em] sm:text-4xl sm:leading-[1.3]">
            {post.title}
          </h1>
          <p className="mt-3 text-sm text-soft">
            <time dateTime={post.publishAt}>{formattedDate}</time>
            {post.updatedAt && (
              <span>, {format(new Date(post.updatedAt), 'yyyy년 M월 d일')} 수정</span>
            )}
          </p>

          {post.thumbnail && (
            <div className="relative mt-6 aspect-[3/2]">
              <Image
                src={post.thumbnail}
                alt={post.thumbnailAlt || post.title}
                fill
                preload
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 728px"
              />
            </div>
          )}
          {post.thumbnailCredit && (
            <p className="mt-2 text-sm text-soft">{post.thumbnailCredit}</p>
          )}
          {post.result && (
            <p className="mt-6 flex items-baseline justify-between gap-4 border-y-2 border-won py-3">
              <span>{post.resultLabel ?? '결과'}</span>
              <span className="text-right text-xl font-bold text-won tabular-nums">
                {post.result}
              </span>
            </p>
          )}
        </header>

        <div className="prose mt-8">
          <MDXRemote
            source={post.content}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm],
                rehypePlugins: [rehypeSlug],
              },
            }}
          />
        </div>

        <AdSenseUnit position="BOTTOM" className="mt-12" />

        {relatedPosts.length > 0 && (
          <section className="mt-16">
            <h2 className="border-b-2 border-won pb-3 text-xl font-bold">같이 보면 좋은 글</h2>
            <ul>
              {relatedPosts.map((relatedPost) => (
                <PostRow key={relatedPost.slug} post={relatedPost} />
              ))}
            </ul>
          </section>
        )}
      </article>
    </>
  );
}
