// "use client";

// import Link from 'next/link';

// interface TopAppBarProps {
//   title?: string;
//   showBack?: boolean;
//   onBack?: () => void;
//   rightAction?: React.ReactNode;
// }

// export function TopAppBar({ title, showBack, onBack, rightAction }: TopAppBarProps) {
//   return (
//     <header className="fixed top-0 left-0 right-0 h-16 bg-surface/80 backdrop-blur-[12px] border-b border-outline-variant/10 z-50 px-4 max-w-md mx-auto md:max-w-full flex items-center justify-between">
//       <div className="flex items-center gap-3">
//         {showBack && (
//           <button onClick={onBack} className="material-symbols-outlined text-primary">
//             arrow_back
//           </button>
//         )}
//         {title ? (
//           <h1 className="font-headline font-bold text-primary text-xl tracking-tight">{title}</h1>
//         ) : (
//           <Link href="/home" className="font-headline font-black text-primary text-xl tracking-tight">
//             ExamPulse AI
//           </Link>
//         )}
//       </div>
      
//       <div className="flex items-center gap-4 text-primary">
//         {rightAction ? (
//           rightAction
//         ) : (
//           <>
//             <button className="relative">
//               <span className="material-symbols-outlined">notifications</span>
//               <span className="absolute top-0 right-0 w-2 h-2 bg-error rounded-full border border-surface"></span>
//             </button>
//             <Link href="/profile">
//               <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary-container flex items-center justify-center text-white text-xs font-bold">
//                 JD
//               </div>
//             </Link>
//           </>
//         )}
//       </div>
//     </header>
//   );
// }

"use client";

import Link from 'next/link';
import { useAppStore } from '@/store/useAppStore';

interface TopAppBarProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightAction?: React.ReactNode;
}

export function TopAppBar({ title, showBack, onBack, rightAction }: TopAppBarProps) {
  const themeMode = useAppStore((state) => state.themeMode);
  const toggleThemeMode = useAppStore((state) => state.toggleThemeMode);

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-surface/80 backdrop-blur-[12px] border-b border-outline-variant/10 z-50 px-4 max-w-md mx-auto md:max-w-full flex items-center justify-between">
      <div className="flex items-center gap-3">
        {showBack && (
          <button onClick={onBack} className="material-symbols-outlined text-primary">
            arrow_back
          </button>
        )}
        {title ? (
          <h1 className="font-headline font-bold text-primary text-xl tracking-tight">{title}</h1>
        ) : (
          <Link href="/home" className="font-headline font-black text-primary text-xl tracking-tight">
            ExamPulse AI
          </Link>
        )}
      </div>
      
      <div className="flex items-center gap-3 text-primary">
        {rightAction ? (
          rightAction
        ) : (
          <>
            <button
              type="button"
              onClick={toggleThemeMode}
              aria-label={themeMode === 'light' ? 'Switch to dark mode' : 'Switch to bright mode'}
              title={themeMode === 'light' ? 'Dark mode' : 'Bright mode'}
              className="w-9 h-9 rounded-full bg-surface-container hover:bg-surface-container-high flex items-center justify-center text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-xl">
                {themeMode === 'light' ? 'dark_mode' : 'light_mode'}
              </span>
            </button>
            <button type="button" className="relative flex items-center justify-center">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-0 right-0 w-2 h-2 bg-error rounded-full border border-surface"></span>
            </button>
            <Link href="/profile">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary-container flex items-center justify-center text-white text-xs font-bold">
                JD
              </div>
            </Link>
          </>
        )}
      </div>
    </header>
  );
}