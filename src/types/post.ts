export type PostStatus = 'draft' | 'scheduled' | 'published';

export interface PostFrontmatter {
  title: string;
  description: string;
  slug: string;
  publishAt: string;
  status: PostStatus;
  thumbnail: string;
  thumbnailAlt: string;
  thumbnailCredit: string;
  keywords: string[];
  canonicalUrl?: string;
  category: string;
  tags: string[];
  author: string;
  /** 글의 결론이 되는 숫자. 예: resultLabel "낸 주차비", result "0원" */
  resultLabel?: string;
  result?: string;
  updatedAt?: string;
  readingTime?: number;
  wordCount?: number;
}

export interface Post extends PostFrontmatter {
  content: string;
  excerpt: string;
}
