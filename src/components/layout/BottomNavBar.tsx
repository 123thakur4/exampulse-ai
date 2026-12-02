"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function BottomNavBar() {
  const pathname = usePathname();
  
  const navItems = [
    { icon: 'home', label: 'HOME', path: '/home' },
    { icon: 'search', label: 'SEARCH', path: '/search' },
    { icon: 'bookmark', label: 'BOOKMARK', path: '/bookmarks' },
    { icon: 'quiz', label: 'QUIZ', path: '/quiz' },
    { icon: 'person', label: 'PROFILE', path: '/profile' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-surface/80 backdrop-blur-md border-t border-outline-variant/10 z-50 px-4 max-w-md mx-auto md:max-w-full">
      <div className="flex items-center justify-around h-full">
        {navItems.map((item) => {
          const isActive = pathname === item.path || pathname.startsWith(item.path + '/');
          return (
            <Link 
              key={item.path} 
              href={item.path}
              className={`flex flex-col items-center justify-center w-16 h-full gap-1 transition-colors ${
                isActive ? 'text-primary' : 'text-slate-400'
              }`}
            >
              <span className={`material-symbols-outlined ${isActive ? 'filled' : ''}`}>
                {item.icon}
              </span>
              <span className={`text-[10px] uppercase tracking-widest ${isActive ? 'font-bold' : ''}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
