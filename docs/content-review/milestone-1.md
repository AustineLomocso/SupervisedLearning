# Milestone 1 content review log

Phase 6, Milestone 1 brings every task to 50 questions. Each batch (one task, 30 new
questions) is blind-solved by a separate reviewer before it merges; this file records what
that review found. See `content/AUTHORING.md`, "Bulk batches".

| Task | New questions | Disagreements | Fixed (key / wording / distractor) | Kept (reviewer wrong) | Notes |
| ---- | ------------- | ------------- | ---------------------------------- | --------------------- | ----- |
| clf-c02 1.1 | 30 | 0 | none needed | none | Pilot. Reviewer found all 30 clear; 0049 (active-active vs active-passive) goes slightly beyond the lesson. |
| aif-c01 1.1 | 30 | 0 | none needed | none | Pilot. Reviewer found all 30 clear. Questions 0046, 0047 and 0049 (semi-supervised, association rules, self-supervised learning) are not in `review/1.1.md`; consider adding them to the lesson. |
| aif-c01 1.2 | 30 | 0 | none needed | none | Reviewer found all 30 clear. Lesson gaps to fill in `review/1.2.md`: binary vs multiclass (0026, 0029), anomaly detection (0022, 0032), association rules (0027), dimensionality reduction (0028), reinforcement learning (0030), SageMaker AI built-in algorithms vs script mode vs own container (0042), Polly lexicons / Translate custom terminology / Transcribe custom vocabulary (0040, 0041), Transcribe streaming and Call Analytics (0039, 0045), Comprehend PII redaction and custom classification (0043), intelligent document processing (0037), predictive maintenance (0049). `references.json` has no Amazon Lex or agentic AI page for 1.2 (0023, 0036 cite the general NLP and AI pages). |
