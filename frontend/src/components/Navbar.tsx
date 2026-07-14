'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mic2 } from 'lucide-react';

const NAV_LINKS = [
  { href: '/', label: 'Dashboard' },
  { href: '/meetings', label: 'Meetings' },
  { href: '/history', label: 'History' },
];

export default function Navbar() {
  const pathname = usePathname();
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center transition-transform group-hover:scale-105">
            <Mic2 className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-base font-semibold text-text-primary">MeetFlow</span>
        </Link>
        
        {/* Navigation Links */}
        <div className="flex items-center gap-1">
          {NAV_LINKS.map(({ href, label }) => {
            const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-text-primary bg-surface'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
