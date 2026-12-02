// import { create } from 'zustand';

// export type ThemeMode = 'light' | 'dark';

// interface AppState {
//   hasCompletedOnboarding: boolean;
//   completeOnboarding: () => void;
//   selectedExams: string[];
//   toggleExam: (examId: string) => void;
//   preferredLanguage: string;
//   setLanguage: (lang: string) => void;
//   notificationTime: string;
//   setNotificationTime: (time: string) => void;
//   themeMode: ThemeMode;
//   setThemeMode: (mode: ThemeMode) => void;
//   toggleThemeMode: () => void;
// }

// export const useAppStore = create<AppState>((set) => ({
//   hasCompletedOnboarding: false,
//   completeOnboarding: () => set({ hasCompletedOnboarding: true }),
  
//   selectedExams: [],
//   toggleExam: (examId) => set((state) => ({
//     selectedExams: state.selectedExams.includes(examId)
//       ? state.selectedExams.filter(id => id !== examId)
//       : [...state.selectedExams, examId]
//   })),
  
//   preferredLanguage: 'English',
//   setLanguage: (lang) => set({ preferredLanguage: lang }),
  
//   notificationTime: '7:00 AM',
//   setNotificationTime: (time) => set({ notificationTime: time }),

//   themeMode: 'light',
//   setThemeMode: (mode) => set({ themeMode: mode }),
//   toggleThemeMode: () =>
//     set((state) => ({
//       themeMode: state.themeMode === 'light' ? 'dark' : 'light',
//     })),
// }));


import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type ThemeMode = 'light' | 'dark';

interface AppState {
  hasCompletedOnboarding: boolean;
  completeOnboarding: () => void;

  selectedExams: string[];
  toggleExam: (examId: string) => void;

  preferredLanguage: string;
  setLanguage: (lang: string) => void;

  notificationTime: string;
  setNotificationTime: (time: string) => void;

  dailyRemindersEnabled: boolean;
  setDailyRemindersEnabled: (enabled: boolean) => void;

  pushSubscribed: boolean;
  setPushSubscribed: (subscribed: boolean) => void;

  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  toggleThemeMode: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      hasCompletedOnboarding: false,
      completeOnboarding: () => set({ hasCompletedOnboarding: true }),

      selectedExams: [],
      toggleExam: (examId) =>
        set((state) => ({
          selectedExams: state.selectedExams.includes(examId)
            ? state.selectedExams.filter((id) => id !== examId)
            : [...state.selectedExams, examId],
        })),

      preferredLanguage: 'English',
      setLanguage: (lang) => set({ preferredLanguage: lang }),

      notificationTime: '7:00 AM',
      setNotificationTime: (time) => set({ notificationTime: time }),

      dailyRemindersEnabled: true,
      setDailyRemindersEnabled: (enabled) =>
        set({ dailyRemindersEnabled: enabled }),

      pushSubscribed: false,
      setPushSubscribed: (subscribed) => set({ pushSubscribed: subscribed }),

      themeMode: 'light',
      setThemeMode: (mode) => set({ themeMode: mode }),
      toggleThemeMode: () =>
        set((state) => ({
          themeMode: state.themeMode === 'light' ? 'dark' : 'light',
        })),
    }),
    {
      name: 'exampulse-app-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

