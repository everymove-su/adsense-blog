import Link from 'next/link';
import { SITE_CONFIG } from '@/constants/site';

const links = [
  { label: '소개', href: '/about' },
  { label: '문의하기', href: '/contact' },
  { label: '개인정보처리방침', href: '/privacy-policy' },
];

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-rule">
      <div className="mx-auto max-w-3xl px-5 py-10 text-sm text-soft">
        <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="사이트 정보">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="underline-offset-4 hover:underline">
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="mt-4">
          가격과 운영 정보는 바뀔 수 있으니 방문하거나 결제하기 전에 다시 확인해 주세요.
        </p>
        <p className="mt-1">
          &copy; {new Date().getFullYear()} {SITE_CONFIG.name}
        </p>
      </div>
    </footer>
  );
}
