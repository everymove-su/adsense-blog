import Link from 'next/link';
import { Post } from '@/types/post';

interface PostRowProps {
  post: Post;
}

/** 가계부 한 줄처럼 왼쪽에 제목, 오른쪽에 결과 숫자를 보여 줍니다. */
export default function PostRow({ post }: PostRowProps) {
  return (
    <li className="border-b border-rule">
      <Link
        href={`/blog/${post.slug}`}
        className="group grid grid-cols-[1fr_auto] items-end gap-x-5 py-5"
      >
        <div>
          <p className="text-sm text-soft">{post.category}</p>
          <h3 className="mt-0.5 text-lg font-bold leading-snug tracking-tight underline-offset-4 group-hover:underline">
            {post.title}
          </h3>
        </div>
        {post.result && (
          <p className="max-w-28 text-right leading-snug sm:max-w-none">
            {post.resultLabel && (
              <span className="block text-xs text-soft">{post.resultLabel}</span>
            )}
            <span className="font-bold text-won tabular-nums">{post.result}</span>
          </p>
        )}
      </Link>
    </li>
  );
}
