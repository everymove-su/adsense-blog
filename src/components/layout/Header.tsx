import Link from 'next/link';
import { SITE_CONFIG } from '@/constants/site';

const navItems = [
  { label: '전체 글', href: '/blog' },
  { label: '소개', href: '/about' },
];

export default function Header() {
  return (
    <header className="bg-won text-white">
      <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-5">
        <Link href="/" className="text-lg font-bold tracking-tight">
          {SITE_CONFIG.name}
        </Link>
        <nav className="flex gap-5 text-[0.9375rem]" aria-label="메뉴">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="py-2 underline-offset-4 hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
