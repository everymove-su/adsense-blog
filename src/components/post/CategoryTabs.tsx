import Link from 'next/link';
import { CATEGORIES, Category } from '@/constants/site';

interface CategoryTabsProps {
  /** 현재 주제. null이면 "전체"가 선택된 상태입니다. */
  active: Category | null;
}

export default function CategoryTabs({ active }: CategoryTabsProps) {
  const tabs = [
    { label: '전체', href: '/blog', isActive: active === null },
    ...CATEGORIES.map((category) => ({
      label: category,
      href: `/blog?category=${encodeURIComponent(category)}`,
      isActive: category === active,
    })),
  ];

  return (
    <nav aria-label="주제" className="flex flex-wrap gap-x-5 gap-y-1">
      {tabs.map((tab) => (
        <Link
          key={tab.label}
          href={tab.href}
          aria-current={tab.isActive ? 'page' : undefined}
          className={`border-b-[3px] py-1.5 ${
            tab.isActive
              ? 'border-marker font-bold'
              : 'border-transparent hover:border-white/50'
          }`}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}
