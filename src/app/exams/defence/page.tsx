"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { TopAppBar } from "@/components/layout/TopAppBar";
import { BottomNavBar } from "@/components/layout/BottomNavBar";
import { Button, cn } from "@/components/ui/Button";
import { DEFENCE_CONFIG } from "@/data/exams/defence";

interface PyqItem {
  id: string;
  exam: string;
  year: number;
  subject: string;
  topic: string;
  subtopic: string;
  pattern: string;
  question: string;
  options: string[];
  answer: string;
}

interface TopicPrediction {
  topic: string;
  subject: string;
  tier: string;
  isEveryYear: boolean;
  yearsAsked: number[];
  consistencyPct: number;
  weightagePct: number;
  nextExamProbability: number;
  predictedQuestionPattern: string;
  importantSubtopics: { subtopic: string; pyqCount: number }[];
}

interface MockAnalysisResult {
  exam: string;
  accuracyPct: number;
  summary: {
    highWeightageTopics: TopicPrediction[];
    everyYearTopics: TopicPrediction[];
    lowWeightageTopics: TopicPrediction[];
  };
  allTopicPredictions: TopicPrediction[];
  knnLookalikeRecommendations: {
    missedQuestion: string;
    detectedPattern: string;
    lookalikePyqs: (PyqItem & { similarityScore: number })[];
  }[];
}

export default function DefenceHubPage() {
  const router = useRouter();
  const slug = "defence";
  const config = DEFENCE_CONFIG;

  const [section, setSection] = useState<"briefing" | "pyqs" | "quiz" | "mock">("briefing");
  const [pyqs, setPyqs] = useState<PyqItem[]>([]);
  const [years, setYears] = useState<number[]>([]);
  const [subjects, setSubjects] = useState<string[]>([]);
  const [selectedYear, setSelectedYear] = useState<string>("ALL");
  const [selectedSubject, setSelectedSubject] = useState<string>("ALL");
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});
  const [ingesting, setIngesting] = useState(false);
  const [ingestMessage, setIngestMessage] = useState<string | null>(null);

  // Quiz & Full-Length Mock runner state
  const [testQuestions, setTestQuestions] = useState<PyqItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<MockAnalysisResult | null>(null);

  const fetchDefencePyqs = async () => {
    try {
      const res = await fetch(`/api/exams/${slug}`);
      if (!res.ok) return;
      const data = await res.json();
      setPyqs(data.pyqs || []);
      setYears(data.years || []);
      setSubjects(data.subjects || []);
    } catch (e) {
      console.error("Failed to fetch Defence PYQs", e);
    }
  };

  useEffect(() => {
    fetchDefencePyqs();
  }, []);

  const handleSyncPdfs = async () => {
    setIngesting(true);
    setIngestMessage(null);
    try {
      const res = await fetch(`/api/exams/${slug}`, { method: "POST" });
      const data = await res.json();
      setIngestMessage(
        data.message ||
          `Processed ${data.pdfsProcessed} PDFs • Added ${data.newlyAdded} new PYQs (Total: ${data.totalDatasetSize})`
      );
      await fetchDefencePyqs();
    } catch {
      setIngestMessage("Could not run PDF extraction. Verify FastAPI & GEMINI_API_KEY.");
    } finally {
      setIngesting(false);
    }
  };

  const startTestSession = (mode: "quiz" | "mock") => {
    const pool = [...pyqs].sort(() => Math.random() - 0.5);
    const slice = mode === "quiz" ? pool.slice(0, 3) : pool;
    setTestQuestions(slice);
    setCurrentIdx(0);
    setUserAnswers({});
    setAnalysis(null);
    setSection(mode);
  };

  const handleAnalyzeAttempt = async () => {
    setAnalyzing(true);
    let score = 0;
    const wrongQuestions: { question: string; topic: string; subtopic: string }[] = [];

    for (const q of testQuestions) {
      if (userAnswers[q.id] === q.answer) {
        score++;
      } else {
        wrongQuestions.push({
          question: q.question,
          topic: q.topic,
          subtopic: q.subtopic,
        });
      }
    }

    try {
      const res = await fetch("/api/mock/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          exam: config.datasetKey,
          score,
          totalQuestions: testQuestions.length,
          wrongQuestions,
        }),
      });
      const data: MockAnalysisResult = await res.json();
      setAnalysis(data);
    } finally {
      setAnalyzing(false);
    }
  };

  const filteredPyqs = pyqs.filter((q) => {
    const yearMatch = selectedYear === "ALL" || String(q.year) === selectedYear;
    const subMatch = selectedSubject === "ALL" || q.subject === selectedSubject;
    return yearMatch && subMatch;
  });

  return (
    <div className="min-h-screen bg-background pb-28 pt-16">
      <TopAppBar title="Defence Hub" />

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Back & Exam Header */}
        <div className="bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant/15 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => router.push("/home")}
              className="text-xs font-bold text-primary flex items-center gap-1 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">arrow_back</span>
              All Exams
            </button>
            <span className="text-[11px] font-bold bg-primary/10 text-primary px-3 py-1 rounded-full">
              {pyqs.length} Real Defence PYQs
            </span>
          </div>

          <div>
            <h1 className="font-headline font-black text-2xl text-primary">{config.fullName}</h1>
            <p className="text-xs text-on-surface-variant mt-1">{config.tagline}</p>
          </div>

          {/* 4 Hub Navigation Pills */}
          <div className="grid grid-cols-4 gap-1.5 bg-surface-container-low p-1 rounded-xl pt-1">
            {[
              { id: "briefing", label: "Briefing" },
              { id: "pyqs", label: "Real PYQs" },
              { id: "quiz", label: "Quick Quiz" },
              { id: "mock", label: "Full Mock" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  if (tab.id === "quiz" || tab.id === "mock") {
                    startTestSession(tab.id);
                  } else {
                    setSection(tab.id as typeof section);
                  }
                }}
                className={cn(
                  "py-2 rounded-lg text-xs font-bold transition-all cursor-pointer",
                  section === tab.id
                    ? "bg-primary text-on-primary shadow-sm"
                    : "text-on-surface-variant hover:text-on-surface"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* TAB 1: DEFENCE BRIEFING & PDF PYQ INGESTOR */}
        {section === "briefing" && (
          <div className="space-y-5">
            <div className="bg-surface-container-lowest rounded-2xl p-5 border border-primary/20 shadow-sm space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-tertiary">
                    AI PDF Extractor (PyMuPDF + Gemini)
                  </span>
                  <h2 className="font-headline font-bold text-base text-on-surface mt-0.5">
                    Import Last 5–10 Years Defence PYQ PDFs
                  </h2>
                  <p className="text-xs text-on-surface-variant mt-1">
                    Place PDFs in <code className="text-primary">ml-service/raw_pdfs/defence/</code> and click sync to extract MCQs & retrain SVC/KNN models.
                  </p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  disabled={ingesting}
                  onClick={handleSyncPdfs}
                  className="shrink-0 cursor-pointer"
                >
                  {ingesting ? "Extracting..." : "Sync PDFs"}
                </Button>
              </div>
              {ingestMessage && (
                <p className="text-xs font-semibold text-primary bg-primary/10 px-3 py-2 rounded-lg">
                  {ingestMessage}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant/15 space-y-3">
                <h3 className="font-headline font-bold text-base text-primary">
                  Defence Topic Quiz
                </h3>
                <p className="text-xs text-on-surface-variant">
                  Rapid drill from real Defence PYQs with instant pattern detection.
                </p>
                <Button
                  type="button"
                  size="sm"
                  fullWidth
                  onClick={() => startTestSession("quiz")}
                  className="cursor-pointer"
                >
                  Start Quick Quiz
                </Button>
              </div>

              <div className="bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant/15 space-y-3">
                <h3 className="font-headline font-bold text-base text-primary">
                  Full-Length Mock Test
                </h3>
                <p className="text-xs text-on-surface-variant">
                  {config.mockDurationMinutes} mins • {config.mockTotalMarks} Marks • Post-mock ML trend report.
                </p>
                <Button
                  type="button"
                  size="sm"
                  fullWidth
                  onClick={() => startTestSession("mock")}
                  className="cursor-pointer"
                >
                  Launch Full Mock
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="font-headline font-bold text-lg text-on-surface">
                Today&apos;s Defence Briefings
              </h2>
              {config.briefings.map((b) => (
                <article
                  key={b.id}
                  className="bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant/15 shadow-sm space-y-2.5"
                >
                  <div className="flex justify-between items-center text-xs">
                    <span className="bg-secondary-container text-on-secondary-container font-bold px-2.5 py-0.5 rounded-full">
                      Defence • {b.subject}
                    </span>
                    <span className="text-on-surface-variant">{b.readTime}</span>
                  </div>
                  <h3 className="font-headline font-bold text-lg text-primary">{b.title}</h3>
                  <p className="text-sm text-on-surface-variant">{b.summary}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {b.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] bg-surface-container-low px-2.5 py-0.5 rounded text-on-surface-variant"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: REAL DEFENCE PYQ BANK */}
        {section === "pyqs" && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="bg-surface-container-lowest border border-outline-variant/25 rounded-xl px-3 py-2 text-xs font-bold text-on-surface"
              >
                <option value="ALL">All Years</option>
                {years.map((y) => (
                  <option key={y} value={String(y)}>
                    {y} Paper
                  </option>
                ))}
              </select>

              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="bg-surface-container-lowest border border-outline-variant/25 rounded-xl px-3 py-2 text-xs font-bold text-on-surface"
              >
                <option value="ALL">All Subjects</option>
                {subjects.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {filteredPyqs.map((q, idx) => {
              const showAns = Boolean(revealedAnswers[q.id]);
              return (
                <div
                  key={q.id}
                  className="bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant/15 shadow-sm space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold text-primary">
                      Q{idx + 1} • {q.year} • {q.subject} ({q.subtopic})
                    </span>
                    <span className="bg-purple-100 text-purple-800 font-bold px-2.5 py-0.5 rounded-full">
                      {q.pattern}
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-on-surface leading-relaxed">
                    {q.question}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt) => (
                      <div
                        key={opt}
                        className={cn(
                          "text-xs p-2.5 rounded-xl border",
                          showAns && opt === q.answer
                            ? "bg-emerald-50 border-emerald-500 text-emerald-900 font-bold"
                            : "bg-surface-container-low border-outline-variant/15 text-on-surface"
                        )}
                      >
                        {opt}
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setRevealedAnswers((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                    }
                    className="text-xs font-bold text-primary underline cursor-pointer"
                  >
                    {showAns ? "Hide Answer" : "Show Verified Answer"}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* TABS 3 & 4: DEFENCE QUIZ / FULL-LENGTH MOCK + ML REPORT */}
        {(section === "quiz" || section === "mock") && (
          <div className="space-y-6">
            {analysis ? (
              <div className="space-y-5">
                <div className="bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant/15 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase text-primary">
                      Defence ML Trend & Weightage Report
                    </span>
                    <h2 className="font-headline font-black text-xl text-on-surface mt-1">
                      Accuracy: {analysis.accuracyPct}%
                    </h2>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => startTestSession(section)}
                    className="cursor-pointer"
                  >
                    Retake
                  </Button>
                </div>

                <div className="space-y-3">
                  <h3 className="font-headline font-bold text-base text-on-surface">
                    Defence High-Weightage & Next-Exam Probability
                  </h3>
                  {analysis.allTopicPredictions.map((tp) => (
                    <div
                      key={tp.topic}
                      className="bg-surface-container-lowest rounded-2xl p-4 border border-outline-variant/15 space-y-2"
                    >
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <span className="text-[10px] font-bold uppercase text-primary">
                            {tp.subject} • {tp.tier} ({tp.weightagePct}%)
                          </span>
                          <h4 className="font-headline font-bold text-sm text-on-surface">
                            {tp.topic}
                          </h4>
                        </div>
                        <span className="font-headline font-black text-lg text-primary">
                          {tp.nextExamProbability}%
                        </span>
                      </div>
                      <p className="text-xs text-on-surface-variant">
                        <strong>SVC Pattern:</strong> {tp.predictedQuestionPattern} •{" "}
                        <strong>Subtopics:</strong>{" "}
                        {tp.importantSubtopics.map((s) => s.subtopic).join(", ")}
                      </p>
                    </div>
                  ))}
                </div>

                {analysis.knnLookalikeRecommendations.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="font-headline font-bold text-base text-on-surface">
                      KNN Lookalike Defence PYQs to Practice
                    </h3>
                    {analysis.knnLookalikeRecommendations.map((rec, i) => (
                      <div
                        key={i}
                        className="bg-surface-container-lowest rounded-2xl p-4 border border-outline-variant/15 space-y-2"
                      >
                        <p className="text-xs font-bold text-error">
                          Missed ({rec.detectedPattern}): {rec.missedQuestion}
                        </p>
                        {rec.lookalikePyqs.map((lp) => (
                          <div key={lp.id} className="bg-surface-container-low p-3 rounded-xl text-xs space-y-1">
                            <span className="font-bold text-primary">
                              {lp.year} PYQ ({lp.similarityScore}% Match)
                            </span>
                            <p className="text-on-surface font-medium">{lp.question}</p>
                            <p className="text-emerald-700 font-bold">Answer: {lp.answer}</p>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : testQuestions.length > 0 ? (
              <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/15 shadow-sm space-y-5">
                <div className="flex justify-between items-center text-xs font-bold text-on-surface-variant">
                  <span>
                    {section === "mock" ? "FULL-LENGTH MOCK" : "QUICK QUIZ"} •{" "}
                    {testQuestions[currentIdx].subject}
                  </span>
                  <span>
                    {currentIdx + 1} of {testQuestions.length}
                  </span>
                </div>

                <h2 className="font-headline font-bold text-lg text-on-surface leading-snug">
                  {testQuestions[currentIdx].question}
                </h2>

                <div className="space-y-2.5">
                  {testQuestions[currentIdx].options.map((opt) => {
                    const picked = userAnswers[testQuestions[currentIdx].id] === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setUserAnswers((prev) => ({
                            ...prev,
                            [testQuestions[currentIdx].id]: opt,
                          }))
                        }
                        className={cn(
                          "w-full text-left p-3.5 rounded-xl border text-sm font-medium transition-all cursor-pointer",
                          picked
                            ? "bg-primary/10 border-primary text-primary font-bold"
                            : "bg-surface-container-low border-outline-variant/20 text-on-surface"
                        )}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                <div className="flex gap-3 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1 cursor-pointer"
                    disabled={currentIdx === 0}
                    onClick={() => setCurrentIdx((i) => Math.max(i - 1, 0))}
                  >
                    Previous
                  </Button>
                  {currentIdx < testQuestions.length - 1 ? (
                    <Button
                      type="button"
                      className="flex-1 cursor-pointer"
                      disabled={!userAnswers[testQuestions[currentIdx].id]}
                      onClick={() => setCurrentIdx((i) => i + 1)}
                    >
                      Next
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      className="flex-1 cursor-pointer"
                      disabled={
                        Object.keys(userAnswers).length < testQuestions.length || analyzing
                      }
                      onClick={handleAnalyzeAttempt}
                    >
                      {analyzing ? "Running ML Analysis..." : "Submit & Analyze"}
                    </Button>
                  )}
                </div>
              </div>
            ) : null}
          </div>
        )}
      </main>

      <BottomNavBar />
    </div>
  );
}