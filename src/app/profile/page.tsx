// "use client";

// import { TopAppBar } from "@/components/layout/TopAppBar";
// import { BottomNavBar } from "@/components/layout/BottomNavBar";
// import { Button } from "@/components/ui/Button";

// const STATS = [
//   { icon: 'local_fire_department', value: '14', label: 'Day Streak', isStreak: true },
//   { icon: 'menu_book', value: '156', label: 'Articles Read' },
//   { icon: 'quiz', value: '12', label: 'Quizzes Taken' }
// ];

// const SETTINGS_GROUPS = [
//   {
//     title: 'Preferences',
//     items: [
//       { icon: 'school', label: 'Exam Type', value: 'UPSC, General CA' },
//       { icon: 'language', label: 'Language', value: 'English' },
//       { icon: 'tune', label: 'Content Difficulty', value: 'Advanced' }
//     ]
//   },
//   {
//     title: 'Notifications',
//     items: [
//       { icon: 'notifications_active', label: 'Daily Briefing', value: '7:00 AM' }
//     ]
//   },
//   {
//     title: 'Subscription',
//     items: [
//       { icon: 'workspace_premium', label: 'Current Plan', value: 'ExamPulse Pro' }
//     ]
//   },
//   {
//     title: 'Account',
//     items: [
//       { icon: 'person', label: 'Edit Profile' },
//       { icon: 'lock', label: 'Change Password' },
//       { icon: 'security', label: 'Data Privacy' },
//       { icon: 'logout', label: 'Log Out', isDestructive: true }
//     ]
//   }
// ];

// export default function ProfileScreen() {
//   return (
//     <div className="min-h-screen bg-background pb-24 pt-16">
//       <TopAppBar title="Profile" />

//       <main className="max-w-md mx-auto md:max-w-2xl px-4 py-8 space-y-12">
        
//         {/* Hero Profile Section */}
//         <section className="flex flex-col md:flex-row items-center gap-6 md:gap-8 text-center md:text-left">
//           <div className="relative">
//             <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-primary-container flex items-center justify-center shadow-lg border-4 border-surface-container-lowest">
//               <span className="font-headline font-black text-4xl text-on-primary">V</span>
//             </div>
//             <div className="absolute -bottom-2 -right-2 bg-tertiary-fixed border-2 border-white text-on-tertiary-fixed text-[10px] uppercase font-bold px-3 py-1 rounded-full shadow-sm">
//               PRO
//             </div>
//           </div>
//           <div className="flex-1">
//             <h1 className="font-headline font-black text-4xl text-primary tracking-tight mb-2">Vikram S.</h1>
//             <div className="bg-surface-container-high text-on-surface-variant rounded-full px-3 py-1 text-xs font-bold inline-block mb-3">
//               UPSC Aspirant
//             </div>
//             <p className="text-on-surface-variant leading-relaxed text-sm max-w-sm mb-4">
//               Dedicated to consistent daily learning. Focusing on Economy and International Relations.
//             </p>
//             <Button size="sm" variant="outline" className="rounded-full">Edit Profile</Button>
//           </div>
//         </section>

//         {/* Stats Grid */}
//         <section className="grid grid-cols-3 gap-3 bg-surface-container-lowest rounded-3xl p-4 shadow-[0px_12px_32px_rgba(0,28,59,0.04)] border border-outline-variant/10">
//           {STATS.map((stat, i) => (
//             <div key={i} className="flex flex-col items-center justify-center p-3 text-center">
//               <span className={`material-symbols-outlined text-[28px] mb-2 ${stat.isStreak ? 'text-tertiary filled' : 'text-primary'}`}>
//                 {stat.icon}
//               </span>
//               <span className="font-headline font-black text-2xl text-on-surface leading-none mb-1">
//                 {stat.value}
//               </span>
//               <span className="text-[10px] uppercase tracking-wider text-on-surface-variant font-semibold">
//                 {stat.label}
//               </span>
//             </div>
//           ))}
//         </section>

//         {/* Settings Groups */}
//         <section className="space-y-8">
//           {SETTINGS_GROUPS.map((group, i) => (
//             <div key={i}>
//               <h3 className="font-headline font-bold text-sm text-outline uppercase tracking-wider mb-2 ml-4">
//                 {group.title}
//               </h3>
//               <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/10 overflow-hidden shadow-sm">
//                 {group.items.map((item, j) => (
//                   <button 
//                     key={j} 
//                     className={`w-full h-[72px] flex items-center gap-4 px-6 transition-colors hover:bg-surface-container-low/50 ${j !== group.items.length - 1 ? 'border-b border-surface-container-low' : ''}`}
//                   >
//                     <span className={`material-symbols-outlined ${(item as any).isDestructive ? 'text-error' : 'text-primary'}`}>
//                       {item.icon}
//                     </span>
//                     <div className="flex-1 text-left">
//                       <p className={`font-headline font-bold text-sm ${(item as any).isDestructive ? 'text-error' : 'text-on-surface'}`}>
//                         {item.label}
//                       </p>
//                     </div>
//                     {(item as any).value ? (
//                       <span className="text-sm text-on-surface-variant font-medium">
//                         {(item as any).value}
//                       </span>
//                     ) : (
//                       <span className="material-symbols-outlined text-outline-variant">
//                         chevron_right
//                       </span>
//                     )}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </section>

//       </main>

//       <BottomNavBar />
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { TopAppBar } from "@/components/layout/TopAppBar";
import { BottomNavBar } from "@/components/layout/BottomNavBar";
import { Button, cn } from "@/components/ui/Button";
import { useAppStore } from "@/store/useAppStore";
import {
  subscribeUserToPush,
  unsubscribeUserFromPush,
} from "@/lib/pushNotifications";

const STATS = [
  { icon: "local_fire_department", value: "14", label: "Day Streak", isStreak: true },
  { icon: "menu_book", value: "156", label: "Articles Read" },
  { icon: "quiz", value: "12", label: "Quizzes Taken" },
];

const TIME_SLOTS = [
  { id: "7:00 AM", label: "Morning" },
  { id: "8:00 AM", label: "Peak" },
  { id: "9:00 AM", label: "Focus" },
];

export default function ProfileScreen() {
  const {
    notificationTime,
    setNotificationTime,
    dailyRemindersEnabled,
    setDailyRemindersEnabled,
    selectedExams,
    preferredLanguage,
    setPushSubscribed,
  } = useAppStore();

  const [isSyncing, setIsSyncing] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const examDisplay =
    selectedExams.length > 0
      ? selectedExams.map((e) => e.toUpperCase()).join(", ")
      : "UPSC, General CA";

  const handleToggleReminders = async () => {
    const nextEnabled = !dailyRemindersEnabled;
    setDailyRemindersEnabled(nextEnabled);
    setFeedback(null);
    setIsSyncing(true);

    try {
      if (nextEnabled) {
        const res = await subscribeUserToPush({
          notificationTime,
          dailyRemindersEnabled: true,
          selectedExams,
          preferredLanguage,
        });
        setPushSubscribed(res.ok);
        setFeedback(
          res.ok
            ? `Daily reminders enabled for ${notificationTime}`
            : "Browser notification permission is blocked."
        );
      } else {
        await unsubscribeUserFromPush();
        setPushSubscribed(false);
        setFeedback("Daily reminders turned off.");
      }
    } finally {
      setIsSyncing(false);
    }
  };

  const handleTimeChange = async (newTime: string) => {
    setNotificationTime(newTime);
    setFeedback(null);

    if (!dailyRemindersEnabled) return;

    setIsSyncing(true);
    try {
      const res = await subscribeUserToPush({
        notificationTime: newTime,
        dailyRemindersEnabled: true,
        selectedExams,
        preferredLanguage,
      });
      setPushSubscribed(res.ok);
      if (res.ok) {
        setFeedback(`Briefing time updated to ${newTime}`);
      }
    } finally {
      setIsSyncing(false);
    }
  };

  const handleSendTest = async () => {
    setIsSyncing(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/cron/daily-briefing?test=true");
      const data = await res.json();
      if (data.sent > 0) {
        setFeedback("Test notification sent!");
      } else {
        setFeedback("Enable Daily Reminders first to receive a test push.");
      }
    } catch {
      setFeedback("Could not send test notification.");
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24 pt-16">
      <TopAppBar title="Profile" />

      <main className="max-w-md mx-auto md:max-w-2xl px-4 py-8 space-y-12">
        {/* Hero Profile Section */}
        <section className="flex flex-col md:flex-row items-center gap-6 md:gap-8 text-center md:text-left">
          <div className="relative">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-primary-container flex items-center justify-center shadow-lg border-4 border-surface-container-lowest">
              <span className="font-headline font-black text-4xl text-on-primary">
                V
              </span>
            </div>
            <div className="absolute -bottom-2 -right-2 bg-tertiary-fixed border-2 border-white text-on-tertiary-fixed text-[10px] uppercase font-bold px-3 py-1 rounded-full shadow-sm">
              PRO
            </div>
          </div>
          <div className="flex-1">
            <h1 className="font-headline font-black text-4xl text-primary tracking-tight mb-2">
              Vikram S.
            </h1>
            <div className="bg-surface-container-high text-on-surface-variant rounded-full px-3 py-1 text-xs font-bold inline-block mb-3">
              UPSC Aspirant
            </div>
            <p className="text-on-surface-variant leading-relaxed text-sm max-w-sm mb-4">
              Dedicated to consistent daily learning. Focusing on Economy and
              International Relations.
            </p>
            <Button size="sm" variant="outline" className="rounded-full">
              Edit Profile
            </Button>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="grid grid-cols-3 gap-3 bg-surface-container-lowest rounded-3xl p-4 shadow-[0px_12px_32px_rgba(0,28,59,0.04)] border border-outline-variant/10">
          {STATS.map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center p-3 text-center"
            >
              <span
                className={`material-symbols-outlined text-[28px] mb-2 ${
                  stat.isStreak ? "text-tertiary filled" : "text-primary"
                }`}
              >
                {stat.icon}
              </span>
              <span className="font-headline font-black text-2xl text-on-surface leading-none mb-1">
                {stat.value}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-on-surface-variant font-semibold">
                {stat.label}
              </span>
            </div>
          ))}
        </section>

        {/* Settings Groups */}
        <section className="space-y-8">
          {/* Preferences */}
          <div>
            <h3 className="font-headline font-bold text-sm text-outline uppercase tracking-wider mb-2 ml-4">
              Preferences
            </h3>
            <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/10 overflow-hidden shadow-sm">
              <div className="w-full h-[72px] flex items-center gap-4 px-6 border-b border-surface-container-low">
                <span className="material-symbols-outlined text-primary">
                  school
                </span>
                <div className="flex-1 text-left">
                  <p className="font-headline font-bold text-sm text-on-surface">
                    Exam Type
                  </p>
                </div>
                <span className="text-sm text-on-surface-variant font-medium">
                  {examDisplay}
                </span>
              </div>

              <div className="w-full h-[72px] flex items-center gap-4 px-6 border-b border-surface-container-low">
                <span className="material-symbols-outlined text-primary">
                  language
                </span>
                <div className="flex-1 text-left">
                  <p className="font-headline font-bold text-sm text-on-surface">
                    Language
                  </p>
                </div>
                <span className="text-sm text-on-surface-variant font-medium">
                  {preferredLanguage}
                </span>
              </div>

              <div className="w-full h-[72px] flex items-center gap-4 px-6">
                <span className="material-symbols-outlined text-primary">
                  tune
                </span>
                <div className="flex-1 text-left">
                  <p className="font-headline font-bold text-sm text-on-surface">
                    Content Difficulty
                  </p>
                </div>
                <span className="text-sm text-on-surface-variant font-medium">
                  Advanced
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Notifications Card */}
          <div>
            <h3 className="font-headline font-bold text-sm text-outline uppercase tracking-wider mb-2 ml-4">
              Notifications
            </h3>
            <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/10 p-6 shadow-sm space-y-5">
              {/* Toggle Row */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-primary">
                    notifications_active
                  </span>
                  <div>
                    <p className="font-headline font-bold text-sm text-on-surface">
                      Daily Briefing
                    </p>
                    <p className="text-xs text-on-surface-variant mt-0.5">
                      {dailyRemindersEnabled
                        ? `Scheduled daily at ${notificationTime}`
                        : "Reminders paused"}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={dailyRemindersEnabled}
                  disabled={isSyncing}
                  onClick={handleToggleReminders}
                  className={cn(
                    "w-11 h-6 rounded-full relative transition-colors duration-300 disabled:opacity-60",
                    dailyRemindersEnabled ? "bg-primary" : "bg-outline-variant"
                  )}
                >
                  <div
                    className={cn(
                      "absolute top-1 w-4 h-4 rounded-full bg-white transition-transform duration-300 shadow-sm",
                      dailyRemindersEnabled ? "left-6" : "left-1"
                    )}
                  />
                </button>
              </div>

              {/* Time Slot Selector */}
              <div className="grid grid-cols-3 gap-2.5">
                {TIME_SLOTS.map((slot) => {
                  const isSelected = notificationTime === slot.id;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      disabled={isSyncing}
                      onClick={() => handleTimeChange(slot.id)}
                      className={cn(
                        "py-3 rounded-xl flex flex-col items-center justify-center transition-all disabled:opacity-60",
                        isSelected
                          ? "bg-primary text-on-primary shadow-sm"
                          : "bg-surface-container-low text-on-surface hover:bg-surface-container border border-outline-variant/15"
                      )}
                    >
                      <span className="text-[10px] uppercase tracking-wider opacity-80 font-semibold">
                        {slot.label}
                      </span>
                      <span className="font-headline font-bold text-sm mt-0.5">
                        {slot.id}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Status & Quick Test Action */}
              <div className="flex items-center justify-between pt-2 border-t border-surface-container-low">
                <span className="text-xs text-on-surface-variant">
                  {feedback || "Receive daily exam insights automatically"}
                </span>
                <button
                  type="button"
                  disabled={isSyncing || !dailyRemindersEnabled}
                  onClick={handleSendTest}
                  className="text-xs font-bold text-primary hover:underline disabled:opacity-40 shrink-0 ml-3"
                >
                  Test Push
                </button>
              </div>
            </div>
          </div>

          {/* Subscription */}
          <div>
            <h3 className="font-headline font-bold text-sm text-outline uppercase tracking-wider mb-2 ml-4">
              Subscription
            </h3>
            <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/10 overflow-hidden shadow-sm">
              <button className="w-full h-[72px] flex items-center gap-4 px-6 transition-colors hover:bg-surface-container-low/50">
                <span className="material-symbols-outlined text-primary">
                  workspace_premium
                </span>
                <div className="flex-1 text-left">
                  <p className="font-headline font-bold text-sm text-on-surface">
                    Current Plan
                  </p>
                </div>
                <span className="text-sm text-on-surface-variant font-medium">
                  ExamPulse Pro
                </span>
              </button>
            </div>
          </div>

          {/* Account */}
          <div>
            <h3 className="font-headline font-bold text-sm text-outline uppercase tracking-wider mb-2 ml-4">
              Account
            </h3>
            <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/10 overflow-hidden shadow-sm">
              {[
                { icon: "person", label: "Edit Profile" },
                { icon: "lock", label: "Change Password" },
                { icon: "security", label: "Data Privacy" },
                { icon: "logout", label: "Log Out", isDestructive: true },
              ].map((item, j, arr) => (
                <button
                  key={j}
                  className={`w-full h-[72px] flex items-center gap-4 px-6 transition-colors hover:bg-surface-container-low/50 ${
                    j !== arr.length - 1
                      ? "border-b border-surface-container-low"
                      : ""
                  }`}
                >
                  <span
                    className={`material-symbols-outlined ${
                      item.isDestructive ? "text-error" : "text-primary"
                    }`}
                  >
                    {item.icon}
                  </span>
                  <div className="flex-1 text-left">
                    <p
                      className={`font-headline font-bold text-sm ${
                        item.isDestructive ? "text-error" : "text-on-surface"
                      }`}
                    >
                      {item.label}
                    </p>
                  </div>
                  <span className="material-symbols-outlined text-outline-variant">
                    chevron_right
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>

      <BottomNavBar />
    </div>
  );
}