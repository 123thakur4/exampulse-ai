import { NextRequest, NextResponse } from "next/server";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ exam: string }> }
) {
  try {
    const { exam } = await context.params;
    const mlUrl = process.env.ML_SERVICE_URL || "http://127.0.0.1:8000";

    const response = await fetch(`${mlUrl}/exam-data/${encodeURIComponent(exam)}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Exam dataset not found" },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (err) {
    console.error("Exam data proxy error:", err);
    return NextResponse.json(
      { error: "Failed to connect to ML exam service" },
      { status: 500 }
    );
  }
}

export async function POST(
  _req: NextRequest,
  context: { params: Promise<{ exam: string }> }
) {
  try {
    const { exam } = await context.params;
    const mlUrl = process.env.ML_SERVICE_URL || "http://127.0.0.1:8000";

    const response = await fetch(`${mlUrl}/ingest-pdfs/${encodeURIComponent(exam)}`, {
      method: "POST",
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (err) {
    console.error("PDF ingestion proxy error:", err);
    return NextResponse.json(
      { error: "Failed to trigger PDF extraction" },
      { status: 500 }
    );
  }
}