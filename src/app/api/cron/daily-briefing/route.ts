import { NextRequest, NextResponse } from 'next/server';
import { setVapidDetails, sendNotification } from 'web-push';
import { getSubscriptions, removeSubscription } from '@/lib/subscriptionStore';

function getCurrentISTSlot(): string {
  const now = new Date();
  const istString = now.toLocaleString('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    hour12: true,
  });
  // e.g. "7 AM" -> "7:00 AM"
  const [hour, period] = istString.split(' ');
  return `${hour}:00 ${period}`;
}

export async function GET(req: NextRequest) {
  const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  const privateKey = process.env.VAPID_PRIVATE_KEY;
  const subject = process.env.VAPID_SUBJECT || 'mailto:admin@exampulse.ai';

  if (!publicKey || !privateKey) {
    return NextResponse.json(
      { error: 'VAPID keys not configured' },
      { status: 500 }
    );
  }

  setVapidDetails(subject, publicKey, privateKey);

  const isTest = req.nextUrl.searchParams.get('test') === 'true';
  const currentSlot = getCurrentISTSlot();
  const subscriptions = getSubscriptions();

  const targets = subscriptions.filter((sub) => {
    if (!sub.dailyRemindersEnabled) return false;
    if (isTest) return true;
    return sub.notificationTime === currentSlot;
  });

  let sentCount = 0;

  await Promise.all(
    targets.map(async (sub) => {
      const examLabel =
        sub.selectedExams.length > 0
          ? sub.selectedExams.join(', ').toUpperCase()
          : 'Your Exams';

      const payload = JSON.stringify({
        title: `ExamPulse AI • ${examLabel} Briefing`,
        body: 'Your daily AI-curated current affairs & quiz are ready.',
        url: '/home',
      });

      try {
        await sendNotification(
          {
            endpoint: sub.endpoint,
            keys: sub.keys,
          },
          payload
        );
        sentCount++;
      } catch (err: unknown) {
        const statusCode = (err as { statusCode?: number })?.statusCode;
        // Clean up expired or revoked browser subscriptions
        if (statusCode === 404 || statusCode === 410) {
          removeSubscription(sub.endpoint);
        } else {
          console.error('Push send error:', err);
        }
      }
    })
  );

  return NextResponse.json({
    ok: true,
    isTest,
    currentISTSlot: currentSlot,
    matched: targets.length,
    sent: sentCount,
  });
}