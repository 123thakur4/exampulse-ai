import os
import json
import time
import hashlib
from pathlib import Path
from typing import List, Tuple
from concurrent.futures import ThreadPoolExecutor, as_completed
import pymupdf  # PyMuPDF
from rapidocr_onnxruntime import RapidOCR
from dotenv import load_dotenv
from pydantic import BaseModel
from groq import Groq

load_dotenv(Path(__file__).parent / ".env")

RAW_PDF_DIR = Path(__file__).parent / "raw_pdfs"
DATASETS_DIR = Path(__file__).parent / "datasets"
TEXT_MODEL = "openai/gpt-oss-20b"


class ExtractedQuestion(BaseModel):
    year: int
    subject: str
    topic: str
    subtopic: str
    pattern: str  # "Multi-Statement" | "Pair-Matching" | "Assertion-Reason" | "Direct Conceptual"
    question: str
    options: List[str]
    answer: str


class ExtractedBatch(BaseModel):
    questions: List[ExtractedQuestion]


def call_groq_with_retry(client: Groq, prompt: str, retries: int = 3) -> ExtractedBatch:
    for attempt in range(retries):
        try:
            completion = client.chat.completions.create(
                model=TEXT_MODEL,
                messages=[
                    {
                        "role": "system",
                        "content": (
                            "You are an expert Indian competitive exam PYQ parser. "
                            "Always respond ONLY with valid JSON matching this exact structure:\n"
                            '{"questions": [{"year": 2023, "subject": "English", "topic": "Grammar", '
                            '"subtopic": "Spotting Errors", "pattern": "Direct Conceptual", '
                            '"question": "...", "options": ["opt1", "opt2", "opt3", "opt4"], "answer": "opt1"}]}'
                        ),
                    },
                    {"role": "user", "content": prompt},
                ],
                response_format={"type": "json_object"},
                temperature=0.1,
                max_tokens=4096,
            )
            raw_json = completion.choices[0].message.content
            return ExtractedBatch.model_validate_json(raw_json)
        except Exception as e:
            if attempt < retries - 1:
                time.sleep(1.5 * (attempt + 1))
            else:
                raise e
    return ExtractedBatch(questions=[])


def extract_mcqs_from_text(
    pdf_name: str,
    page_num: int,
    page_text: str,
    exam_key: str,
    client: Groq,
) -> Tuple[int, List[ExtractedQuestion]]:
    prompt = f"""
Extract all complete multiple-choice questions (MCQs) from this {exam_key} Previous Year Question paper page (file: {pdf_name}, Page {page_num}).
Rules:
- Infer the exam year as an integer from the filename or paper text (default 2024 if unclear).
- Classify 'pattern' strictly as one of: "Multi-Statement", "Pair-Matching", "Assertion-Reason", or "Direct Conceptual".
- Provide all 4 options cleanly without 'A)', 'B)' prefixes if possible.
- Fix minor OCR typos in standard English or math notation where obvious.
- If an answer key is present, use it; otherwise determine the factually accurate correct option from the 4 choices.
- Ignore instructions pages, cover pages, or incomplete questions cut off without options.
- If no complete MCQs exist on this page, return {{"questions": []}}.

Paper text:
{page_text}
"""
    batch = call_groq_with_retry(client, prompt, retries=3)
    return page_num, batch.questions


def ingest_exam_pdfs(exam_slug: str, max_workers: int = 3) -> dict:
    exam_key = exam_slug.strip().upper().replace("-", "_")
    folder_name = exam_slug.strip().lower().replace("-", "_")
    pdf_folder = RAW_PDF_DIR / folder_name
    dataset_file = DATASETS_DIR / f"{folder_name}.json"
    checkpoint_file = DATASETS_DIR / f".{folder_name}_pages.json"

    if not pdf_folder.exists():
        return {"exam": exam_key, "added": 0, "message": f"Folder not found: {pdf_folder}"}

    pdf_files = sorted(pdf_folder.glob("*.pdf"))
    if not pdf_files:
        return {"exam": exam_key, "added": 0, "message": "No PDF files found in folder."}

    existing_pyqs = []
    if dataset_file.exists():
        raw_content = dataset_file.read_text(encoding="utf-8").strip()
        if raw_content:
            existing_pyqs = json.loads(raw_content)

    completed_pages = set()
    if checkpoint_file.exists():
        completed_pages = set(json.loads(checkpoint_file.read_text(encoding="utf-8")))

    seen_hashes = {
        hashlib.md5(q["question"].strip().lower().encode()).hexdigest()
        for q in existing_pyqs
    }

    api_key = os.environ.get("GROQ_API_KEY") or os.environ.get("Groq_API_KEY")
    client = Groq(api_key=api_key)
    ocr_engine = RapidOCR()
    newly_added = 0

    dataset_file.parent.mkdir(parents=True, exist_ok=True)

    for pdf_path in pdf_files:
        doc = pymupdf.open(pdf_path)
        total_pages = len(doc)
        print(f"\nProcessing {pdf_path.name} ({total_pages} pages)...")

        # Step 1: Extract text sequentially in main thread (RapidOCR is not thread-safe)
        text_tasks = []
        for page_idx, page in enumerate(doc):
            page_num = page_idx + 1
            page_key = f"{pdf_path.name}:{page_num}"
            if page_key in completed_pages:
                continue

            page_text = page.get_text("text").strip()
            if len(page_text) <= 100:
                print(f"  [OCR] Reading page {page_num}/{total_pages}...", end="\r", flush=True)
                img_bytes = page.get_pixmap(dpi=130).tobytes("png")
                result, _ = ocr_engine(img_bytes)
                page_text = "\n".join(line[1] for line in result) if result else ""

            if len(page_text.strip()) < 80:
                completed_pages.add(page_key)
                checkpoint_file.write_text(json.dumps(sorted(completed_pages)), encoding="utf-8")
                continue

            text_tasks.append((page_num, page_text))

        print(" " * 50, end="\r")  # Clear OCR status line

        if not text_tasks:
            print(f"  All {total_pages} pages already processed or blank.")
            continue

        # Step 2: Run Groq LLM extraction in parallel (pure network I/O, thread-safe)
        with ThreadPoolExecutor(max_workers=max_workers) as executor:
            futures = {
                executor.submit(
                    extract_mcqs_from_text,
                    pdf_path.name,
                    page_num,
                    page_text,
                    exam_key,
                    client,
                ): page_num
                for page_num, page_text in text_tasks
            }

            for future in as_completed(futures):
                page_num = futures[future]
                try:
                    _, questions = future.result()
                except Exception as e:
                    print(f"  [Page {page_num}] API Error: {e}")
                    continue

                page_added = 0
                for q in questions:
                    if len(q.options) < 2:
                        continue
                    q_hash = hashlib.md5(q.question.strip().lower().encode()).hexdigest()
                    if q_hash in seen_hashes:
                        continue
                    seen_hashes.add(q_hash)
                    newly_added += 1
                    page_added += 1
                    existing_pyqs.append({
                        "id": f"{folder_name}-{q.year}-{len(existing_pyqs) + 1}",
                        "exam": exam_key,
                        "year": q.year,
                        "subject": q.subject,
                        "topic": q.topic,
                        "subtopic": q.subtopic,
                        "pattern": q.pattern,
                        "question": q.question,
                        "options": q.options,
                        "answer": q.answer,
                    })

                completed_pages.add(f"{pdf_path.name}:{page_num}")
                print(f"  Page {page_num}/{total_pages}: +{page_added} questions (total: {len(existing_pyqs)})")

                dataset_file.write_text(json.dumps(existing_pyqs, indent=2, ensure_ascii=False), encoding="utf-8")
                checkpoint_file.write_text(json.dumps(sorted(completed_pages)), encoding="utf-8")

    return {
        "exam": exam_key,
        "pdfsProcessed": len(pdf_files),
        "newlyAdded": newly_added,
        "totalDatasetSize": len(existing_pyqs),
    }


if __name__ == "__main__":
    print(ingest_exam_pdfs("defence", max_workers=3))