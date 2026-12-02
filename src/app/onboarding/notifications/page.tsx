"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, cn } from "@/components/ui/Button";
import { useAppStore } from "@/store/useAppStore";
import {
  subscribeUserToPush,
  unsubscribeUserFromPush,
} from "@/lib/pushNotifications";

const TIME_SLOTS = [
  { id: "7:00 AM", label: "Morning" },
  { id: "8:00 AM", label: "Peak" },
  { id: "9:00 AM", label: "Focus" },
];

export default function NotificationSettingsScreen() {
  const router = useRouter();
  const {
    notificationTime,
    setNotificationTime,
    dailyRemindersEnabled,
    setDailyRemindersEnabled,
    selectedExams,
    preferredLanguage,
    completeOnboarding,
    setPushSubscribed,
  } = useAppStore();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleToggleReminders = () => {
    const nextValue = !dailyRemindersEnabled;
    setDailyRemindersEnabled(nextValue);
    setStatusMessage(null);

    if (
      nextValue &&
      typeof window !== "undefined" &&
      "Notification" in window &&
      Notification.permission === "denied"
    ) {
      setStatusMessage(
        "Notifications are blocked in your browser settings. You can still read your briefing on Home."
      );
    }
  };

  const handleFinish = async () => {
    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      if (dailyRemindersEnabled) {
        const result = await subscribeUserToPush({
          notificationTime,
          dailyRemindersEnabled: true,
          selectedExams,
          preferredLanguage,
        });

        setPushSubscribed(result.ok);

        if (!result.ok && result.reason === "denied") {
          setStatusMessage(
            "Browser notifications were blocked — saving your schedule anyway!"
          );
          await new Promise((r) => setTimeout(r, 900));
        }
      } else {
        await unsubscribeUserFromPush();
        setPushSubscribed(false);
      }

      completeOnboarding();
      router.push("/home");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-surface flex flex-col justify-between max-w-md mx-auto px-6 py-10 relative">
      {/* Top & Middle Content */}
      <div className="flex flex-col">
        {/* Visual Anchor Header */}
        <div className="pt-6 pb-8 flex justify-center relative">
          <div className="absolute top-2 w-48 h-48 bg-gradient-to-br from-secondary-container to-tertiary-fixed-dim rounded-full blur-[40px] opacity-40 pointer-events-none" />
          <div className="relative z-10 w-28 h-28 rounded-3xl bg-surface-container-lowest shadow-[0px_12px_32px_rgba(0,28,59,0.08)] flex items-center justify-center border border-outline-variant/10">
            <span className="material-symbols-outlined text-5xl text-primary">
              schedule
            </span>
          </div>
        </div>

        <h2 className="font-headline font-bold text-[22px] text-primary leading-tight text-center mb-3">
          When should we send your daily briefing?
        </h2>
        <p className="font-body text-on-surface-variant text-sm text-center mb-8">
          Personalize your pulse. We&apos;ll deliver AI-curated exam insights
          exactly when you&apos;re ready to learn.
        </p>

        {/* Time Slots Grid */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          {TIME_SLOTS.map((slot) => {
            const isSelected = notificationTime === slot.id;
            return (
              <button
                key={slot.id}
                type="button"
                onClick={() => setNotificationTime(slot.id)}
                className={cn(
                  "py-4 rounded-xl flex flex-col items-center justify-center transition-all cursor-pointer",
                  isSelected
                    ? "bg-primary text-on-primary shadow-sm"
                    : "bg-surface-container-lowest text-on-surface hover:bg-surface-container-low border border-outline-variant/15"
                )}
              >
                <span className="text-[10px] uppercase tracking-wider mb-1 opacity-80 font-semibold">
                  {slot.label}
                </span>
                <span className="font-headline font-bold text-lg">
                  {slot.id}
                </span>
              </button>
            );
          })}
        </div>

        {/* Daily Reminders Toggle */}
        <div className="bg-surface-container-low rounded-2xl p-5 flex items-center justify-between">
          <div className="flex gap-4 items-center">
            <span className="material-symbols-outlined text-primary">
              notifications_active
            </span>
            <div>
              <p className="font-headline font-bold text-on-surface">
                Daily Reminders
              </p>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Get a notification every day
              </p>
            </div>
          </div>

          {/* Custom Toggle Switch */}
          <button
            type="button"
            role="switch"
            aria-checked={dailyRemindersEnabled}
            onClick={handleToggleReminders}
            className={cn(
              "w-11 h-6 rounded-full relative transition-colors duration-300 cursor-pointer shrink-0",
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

        {/* Permission / Status Feedback */}
        {statusMessage && (
          <p className="mt-4 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 text-center">
            {statusMessage}
          </p>
        )}
      </div>

      {/* Bottom CTA Section (Normal Flow — No Overlay) */}
      <div className="pt-8 flex flex-col items-center gap-5">
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-1.5 rounded-full bg-outline-variant" />
          <div className="h-1.5 w-1.5 rounded-full bg-outline-variant" />
          <div className="h-1.5 w-1.5 rounded-full bg-outline-variant" />
          <div className="h-1.5 w-8 rounded-full bg-primary" />
        </div>

        <Button
          type="button"
          fullWidth
          size="lg"
          onClick={handleFinish}
          disabled={isSubmitting}
          className="group cursor-pointer"
        >
          {isSubmitting ? "Setting up briefing..." : "Start Learning"}
          <span className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform">
            arrow_forward
          </span>
        </Button>
      </div>
    </main>
  );
}