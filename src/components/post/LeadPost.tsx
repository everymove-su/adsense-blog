import Image from 'next/image';
import Link from 'next/link';
import { Post } from '@/types/post';

interface LeadPostProps {
  post: Post;
}

export default function LeadPost({ post }: LeadPostProps) {
  return (
    <article>
      <Link href={`/blog/${post.slug}`} className="group block">
        {post.thumbnail && (
          <div className="relative aspect-[3/2] sm:aspect-[2/1]">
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
        <p className="mt-5 text-sm text-soft">{post.category}</p>
        <h2 className="mt-1 text-2xl font-bold leading-snug tracking-tight underline-offset-4 group-hover:underline sm:text-3xl">
          {post.title}
        </h2>
        <p className="mt-3 text-soft">{post.description}</p>
        {post.result && (
          <p className="mt-4 flex items-baseline justify-between gap-4 bg-won-tint px-4 py-3">
            <span>{post.resultLabel ?? '결과'}</span>
            <span className="text-xl font-bold text-won tabular-nums">{post.result}</span>
          </p>
        )}
      </Link>
    </article>
  );
}
