import json
from pathlib import Path
from collections import defaultdict
from typing import List, Optional
import numpy as np
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.svm import SVC
from sklearn.neighbors import KNeighborsClassifier
from sklearn.ensemble import RandomForestClassifier

app = FastAPI(title="ExamPulse AI - PYQ Trend & ML Engine")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

DATA_PATH = Path(__file__).parent / "pyq_dataset.json"
PYQS = json.loads(DATA_PATH.read_text(encoding="utf-8"))

# ---------------------------------------------------------
# 1. Train TF-IDF + Linear SVC (Question Pattern Classifier)
#    and KNN (Lookalike PYQ Retriever)
# ---------------------------------------------------------
corpus = [f"{q['topic']} {q['subtopic']} {q['question']}" for q in PYQS]
patterns = [q["pattern"] for q in PYQS]
pyq_indices = np.arange(len(PYQS))

vectorizer = TfidfVectorizer(ngram_range=(1, 2), stop_words="english")
X_tfidf = vectorizer.fit_transform(corpus)

svm_pattern_clf = SVC(kernel="linear", probability=True, random_state=42)
svm_pattern_clf.fit(X_tfidf, patterns)

knn_retriever = KNeighborsClassifier(n_neighbors=min(3, len(PYQS)), metric="cosine")
knn_retriever.fit(X_tfidf, pyq_indices)

# ---------------------------------------------------------
# 2. Train RandomForestClassifier for Topic Trend Prediction
#    Features: [appearances_count, consistency_ratio,
#               consecutive_streak, recency_score, weightage_pct]
# ---------------------------------------------------------
X_train_rf = np.array([
    [5, 1.0, 5, 1.0, 28.0],   # Evergreen high-weightage -> High chance (1)
    [4, 0.8, 3, 1.0, 22.0],   # High consistency -> High chance (1)
    [3, 0.6, 2, 0.8, 16.0],   # Moderate-high -> High chance (1)
    [2, 0.4, 1, 0.5, 9.0],    # Occasional -> Lower chance (0)
    [1, 0.2, 0, 0.2, 4.0],    # Rare / low weightage -> Low chance (0)
    [1, 0.2, 1, 0.9, 6.0],    # Single recent appearance -> Low chance (0)
])
y_train_rf = np.array([1, 1, 1, 0, 0, 0])

rf_trend_clf = RandomForestClassifier(n_estimators=100, random_state=42)
rf_trend_clf.fit(X_train_rf, y_train_rf)


class WrongQuestionInput(BaseModel):
    question: str
    topic: Optional[str] = None
    subtopic: Optional[str] = None


class MockAnalyzeRequest(BaseModel):
    exam: str = "UPSC"
    score: int
    totalQuestions: int
    wrongQuestions: List[WrongQuestionInput] = []


@app.get("/health")
def health():
    return {"status": "ok", "loaded_pyqs": len(PYQS)}


@app.post("/analyze-mock")
def analyze_mock(req: MockAnalyzeRequest):
    exam_upper = req.exam.upper()
    exam_pyqs = [q for q in PYQS if q["exam"].upper() == exam_upper]
    if not exam_pyqs:
        exam_pyqs = PYQS  # Fallback to full bank if exam has few samples

    all_years = sorted(list({q["year"] for q in exam_pyqs}))
    total_years = max(len(all_years), 1)
    latest_year = max(all_years)
    total_exam_qs = max(len(exam_pyqs), 1)

    # Group PYQs by Topic & Subtopic
    topic_groups = defaultdict(list)
    for q in exam_pyqs:
        topic_groups[q["topic"]].append(q)

    topic_analytics = []

    for topic, items in topic_groups.items():
        years_present = sorted(list({i["year"] for i in items}))
        appearances = len(years_present)
        consistency_ratio = round(appearances / total_years, 2)
        weightage_pct = round((len(items) / total_exam_qs) * 100, 1)

        # Calculate consecutive year streak ending at latest_year
        streak = 0
        for y in reversed(all_years):
            if y in years_present:
                streak += 1
            else:
                break

        recency_score = round(
            1.0 / (1 + (latest_year - max(years_present))), 2
        )

        # RandomForest probability prediction for next exam
        features = np.array([[
            appearances,
            consistency_ratio,
            streak,
            recency_score,
            weightage_pct,
        ]])
        prob_high = float(rf_trend_clf.predict_proba(features)[0][1])
        next_exam_probability = round(min(max(prob_high * 100, 18.0), 96.0), 1)

        # Subtopic ranking inside this topic
        subtopic_counts = defaultdict(int)
        for i in items:
            subtopic_counts[i["subtopic"]] += 1
        top_subtopics = [
            {"subtopic": st, "pyqCount": cnt}
            for st, cnt in sorted(
                subtopic_counts.items(), key=lambda x: x[1], reverse=True
            )
        ]

        # Dominant question pattern via Linear SVC
        topic_vec = vectorizer.transform([f"{topic} {' '.join(subtopic_counts.keys())}"])
        predicted_pattern = str(svm_pattern_clf.predict(topic_vec)[0])

        # Categorize into the 4 user insights
        is_every_year = consistency_ratio >= 0.8
        if weightage_pct >= 20.0:
            tier = "High Weightage"
        elif weightage_pct >= 10.0:
            tier = "Moderate Weightage"
        else:
            tier = "Low Weightage"

        topic_analytics.append({
            "topic": topic,
            "subject": items[0]["subject"],
            "tier": tier,
            "isEveryYear": is_every_year,
            "yearsAsked": years_present,
            "consistencyPct": round(consistency_ratio * 100),
            "weightagePct": weightage_pct,
            "nextExamProbability": next_exam_probability,
            "predictedQuestionPattern": predicted_pattern,
            "importantSubtopics": top_subtopics,
        })

    # Sort topics by next-exam probability descending
    topic_analytics.sort(key=lambda x: x["nextExamProbability"], reverse=True)

    high_weightage_topics = [t for t in topic_analytics if t["tier"] == "High Weightage"]
    every_year_topics = [t for t in topic_analytics if t["isEveryYear"]]
    low_weightage_topics = [t for t in topic_analytics if t["tier"] == "Low Weightage"]

    # ---------------------------------------------------------
    # 3. KNN Lookalike PYQ Matching for User's Wrong Answers
    # ---------------------------------------------------------
    recommended_practice = []
    seen_ids = set()

    for wq in req.wrongQuestions:
        query_text = f"{wq.topic or ''} {wq.subtopic or ''} {wq.question}"
        q_vec = vectorizer.transform([query_text])

        # Predict pattern of user's weak question using SVM
        weak_pattern = str(svm_pattern_clf.predict(q_vec)[0])

        # Find K nearest PYQs using KNN
        distances, indices = knn_retriever.kneighbors(q_vec)
        similar_pyqs = []
        for dist, idx in zip(distances[0], indices[0]):
            pyq_item = PYQS[int(idx)]
            if pyq_item["id"] not in seen_ids:
                seen_ids.add(pyq_item["id"])
                similar_pyqs.append({
                    "id": pyq_item["id"],
                    "year": pyq_item["year"],
                    "topic": pyq_item["topic"],
                    "subtopic": pyq_item["subtopic"],
                    "pattern": pyq_item["pattern"],
                    "similarityScore": round((1 - float(dist)) * 100, 1),
                    "question": pyq_item["question"],
                    "options": pyq_item["options"],
                    "answer": pyq_item["answer"],
                })

        recommended_practice.append({
            "missedQuestion": wq.question,
            "detectedPattern": weak_pattern,
            "lookalikePyqs": similar_pyqs,
        })

    return {
        "exam": exam_upper,
        "accuracyPct": round((req.score / max(req.totalQuestions, 1)) * 100, 1),
        "summary": {
            "highWeightageTopics": high_weightage_topics,
            "everyYearTopics": every_year_topics,
            "lowWeightageTopics": low_weightage_topics,
        },
        "allTopicPredictions": topic_analytics,
        "knnLookalikeRecommendations": recommended_practice,
    }