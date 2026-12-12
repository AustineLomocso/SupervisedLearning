# DVA-C03 content review log

Each DVA-C03 batch is blind-solved by a separate reviewer before it merges (see
`content/AUTHORING.md`, "Blind-solve review"). Questions are original; they were modeled on
the style of AWS Skill Builder practice questions, and every stem, option and rationale was
checked against them for close paraphrase (trigram similarity below 0.5).

## Seed (20 questions per task)

| Task | New questions | Disagreements | Fixed (key / wording / distractor) | Kept (reviewer wrong) | Notes |
| ---- | ------------- | ------------- | ---------------------------------- | --------------------- | ----- |
| dva-c03 4.2 | 20 | 0 | none needed | none | Reviewer noted 0020 option a (readiness probe fails while the database is down) is reasonable practice but fixes neither stated problem. |
| dva-c03 4.1 | 20 | 0 | none needed | none | Writer replaced 4 distractors (0007, 0012, 0013, 0018) to fix longest-correct-option before review. AI-tool objective covers CloudWatch investigations and log anomaly detection only. |
| dva-c03 3.1 | 20 | 0 | none needed | none | Reviewer flagged 0009 (ECR tag immutability exclusion filter) as a recent feature; confirmed on the ECR tag mutability page (IMMUTABLE_WITH_EXCLUSION). |
| dva-c03 1.3 | 20 | 0 | none needed | none | Writer rewrote 0009 option c (0.56 similarity to a Skill Builder option). Confirmed 0004 (bucket policy cannot block S3 Lifecycle deletions) on the S3 Lifecycle page. |
| dva-c03 3.2 | 20 | 0 | none needed | none | Reviewer checked 11 reference pages. 0008 (Step Functions input replayed as a Lambda test event) rests on the lesson and the Lambda testing page; no Step Functions page is in references. AWS Copilot environments not tested (no reference page). |
| dva-c03 2.3 | 20 | 0 | wording: 0012, 0017 | none | 0012 stem now names the Standard tier (prompt leakage detection is Standard tier only); 0017 option a reworded for clarity. Reviewer checked 12 reference pages. |
| dva-c03 2.1 | 20 | 0 | none needed | none | Reviewer checked 11 reference pages. 0015 explanation already covers the function-policy statements CloudFront needs. Lesson no longer covers ECS task roles (trimmed for length). |
| dva-c03 3.3 | 20 | 0 | none needed | none | Reviewer checked all 12 reference pages. AI-tooling objective rests on AWS Ops Agent Code Change Risk Analysis (page confirmed). Containers objective covers ECS rolling updates and circuit breaker; no EKS manifest page yet. |
| dva-c03 4.3 | 20 | 0 | none needed | none | Reviewer checked all 12 reference pages. AI-tooling objective covered through CodeGuru Profiler only. EC2 Auto Scaling and thread pools are in the lesson but untested (no reference page yet). |
| dva-c03 2.2 | 20 | 0 | none needed | none | Reviewer checked 12 reference pages. 0008 explanation already notes SSE-C is disabled by default on new buckets. 0006 uses a Network Load Balancer TLS listener; the ACM page names Elastic Load Balancing generally. |
| dva-c03 1.2 | 20 | 0 | none needed | none | Reviewer checked 12 Lambda reference pages. SQS queue-side DLQ (redrive policy) not covered in the seed (no reference page in the fragment). |
| dva-c03 1.1 | 20 | 0 | none needed | none | Reviewer checked all 12 reference pages. 0005 and 0010 rely only on which errors the SDK retries, not on the opt-in 2026 backoff timings. Kiro items cover specs, hooks and steering only. |

## Growth to 50 per task

The Skill Builder source file was not available for this round, so the trigram check against
Skill Builder stems was not run. Writers and reviewers had no access to Skill Builder text.

| Task | New questions | Disagreements | Fixed (key / wording / distractor) | Kept (reviewer wrong) | Notes |
| ---- | ------------- | ------------- | ---------------------------------- | --------------------- | ----- |
| dva-c03 1.1 | 30 | 0 | none needed | none | Writer fixed 11 longest-correct-option items before review. AI-tooling objective covers Kiro specs, hooks, steering and customer managed keys only; the Kiro page has nothing on code review or security scanning. Secrets Manager is in the lesson but has no 1.1 reference page. |
| dva-c03 1.2 | 30 | 0 (1 flagged ambiguous) | wording: 0032 | none | 0032 (per-alias failure routing) stem now has both aliases on the same version, so a per-version dead-letter queue is plainly not an option; re-solved clean. Not covered (no 1.2 reference page): SnapStart, function URLs, RDS Proxy, /tmp storage, async retry and event-age settings, weighted aliases. |
| dva-c03 1.3 | 30 | 0 | none needed | none | Not covered (no 1.3 reference page): sparse indexes, projection types by name, LastEvaluatedKey pagination, S3 Object Lock, RDS read replicas. |
| dva-c03 4.1 | 30 | 0 | none needed | none | Reviewer checked 6 reference pages. Not covered (no 4.1 reference page): X-Ray segment limits, CloudWatch investigations quotas, CodeDeploy logs for Lambda and ECS. 0047 and 0048 use anomaly-detection numbers stated on the page (line limit, 21-day visibility) that may change. |
| dva-c03 4.2 | 30 | 0 | none needed | none | Reviewer confirmed the Lambda log-format items (0021, 0026, 0027, 0028, 0034) on the reference page. Not covered: alarm missing-data treatment, log and PromQL alarms, CloudWatch agent install through user data. |
| dva-c03 4.3 | 30 | 0 | none needed | none | AI-tooling objective still rests on CodeGuru Profiler only. Not covered (no 4.3 reference page): EC2 Auto Scaling, thread pools, SnapStart, SNS raw message delivery. |
| dva-c03 2.1 | 30 | 0 (1 flagged ambiguous) | distractor: 0025 | none | 0025 option a (switch to `ForAnyValue`) would also deny Scan, because an empty key set makes it false; replaced with an `aws:SecureTransport` distractor and re-solved clean. Not covered: GetSessionToken with MFA, SigV4A, IAM Roles Anywhere details. |
| dva-c03 2.2 | 30 | 0 | none needed | none | Reviewer confirmed the 2026 items (SSE-C blocked on new buckets, ACM ACME, KMS ML-DSA) on the reference pages. Lesson now says how to turn SSE-C back on. Not covered: ACM validation details, data key caching. |
| dva-c03 2.3 | 30 | 0 | none needed | none | Reviewer checked 9 pages. Lesson now lists device identifiers among the CloudWatch Logs managed data identifiers (0046 depends on it). Not covered: FIPS endpoint Regions, AgentCore session limits, `aws:SourceVpce`. |
| dva-c03 3.1 | 30 | 0 | none needed | none | Reviewer checked 4 reference pages (connections, ECR tag mutability, ECR lifecycle policies, .ebextensions). Not covered (no 3.1 reference page): Dockerfile multi-stage builds, image scanning, AppConfig deployment strategies, HTTP and WebSocket APIs. |
| dva-c03 3.2 | 30 | 0 (1 flagged fact) | wording: 0035 | none | 0035 option d was `sam remote test-event`, which only manages shareable events; now `sam remote invoke --test-event-name`, re-solved clean. Reviewer could not fetch the gated-review pipeline blog body (0025, 0047–0050); the writer read it via curl. |
| dva-c03 3.3 | 30 | 0 | none needed | none | Reviewer checked 4 reference pages (SAM gradual deployments, Beanstalk deployment policies, CDK migrate, Lambda container images). Not covered: CodePipeline QUEUED and PARALLEL modes, EKS manifests, CodeDeploy EC2 lifecycle hooks. |
