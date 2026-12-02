import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const mlUrl = process.env.ML_SERVICE_URL || 'http://127.0.0.1:8000';

    const response = await fetch(`${mlUrl}/analyze-mock`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json(
        { error: 'ML service error', details: errorText },
        { status: response.status }
      );
    }

    const analysis = await response.json();
    return NextResponse.json(analysis);
  } catch (err) {
    console.error('Mock analyze route error:', err);
    return NextResponse.json(
      { error: 'Failed to connect to ML analysis service' },
      { status: 500 }
    );
  }
}