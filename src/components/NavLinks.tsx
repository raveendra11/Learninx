'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { TerminalIcon } from '@/components/ui/Icon';

export function LessonsNavLink() {
  const pathname = usePathname();
  const isIndex = pathname === '/lessons' || pathname === '/lessons/';
  const active = isIndex || pathname.startsWith('/lessons/');
  return (
    <Link
      href="/lessons"
      aria-current={isIndex ? 'page' : active ? 'true' : undefined}
      className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 transition hover:bg-slate-800/60 hover:text-[var(--lx-accent)] ${
        active ? 'bg-slate-800/60 text-[var(--lx-accent)]' : 'text-slate-300'
      }`}
    >
      <TerminalIcon size={16} className="sm:hidden" />
      <span>Lessons</span>
    </Link>
  );
}
