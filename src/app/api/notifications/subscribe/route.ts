import { NextRequest, NextResponse } from 'next/server';
import { saveSubscription, removeSubscription } from '@/lib/subscriptionStore';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      subscription,
      notificationTime,
      dailyRemindersEnabled,
      selectedExams,
      preferredLanguage,
    } = body;

    if (!subscription?.endpoint || !subscription?.keys) {
      return NextResponse.json(
        { error: 'Invalid push subscription' },
        { status: 400 }
      );
    }

    saveSubscription({
      endpoint: subscription.endpoint,
      keys: subscription.keys,
      notificationTime: notificationTime || '7:00 AM',
      dailyRemindersEnabled: Boolean(dailyRemindersEnabled),
      selectedExams: Array.isArray(selectedExams) ? selectedExams : [],
      preferredLanguage: preferredLanguage || 'English',
      updatedAt: new Date().toISOString(),
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Subscribe route error:', err);
    return NextResponse.json(
      { error: 'Failed to save subscription' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { endpoint } = await req.json();
    if (endpoint) {
      removeSubscription(endpoint);
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: 'Failed to remove subscription' },
      { status: 500 }
    );
  }
}