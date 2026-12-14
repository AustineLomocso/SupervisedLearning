# SAA-C03 content review log

Each SAA-C03 batch is blind-solved by a separate reviewer before it merges (see
`content/AUTHORING.md`, "Blind-solve review"). Questions are original. They were modeled on
the style of an AWS Skill Builder practice exam, and every stem, option and rationale was
checked against it for close paraphrase (trigram similarity below 0.5). Every fact in a lesson
or item rests on a page in `content/saa-c03/references.json`; pages a writer needed were
checked (HTTP 200, no redirect) and added before review.

## Seed (20 questions per task)

| Task | New questions | Disagreements | Fixed (key / wording / distractor) | Kept (reviewer wrong) | Notes |
| ---- | ------------- | ------------- | ---------------------------------- | --------------------- | ----- |
| saa-c03 1.1 | 20 | 0 | none needed | none | Added ECS task roles and Config conformance packs pages to support the lesson. |
| saa-c03 1.2 | 20 | 0 | none needed | none | Added gateway endpoint, endpoint policy, PrivateLink, Parameter Store, Cognito MFA and Managed Microsoft AD pages. |
| saa-c03 1.3 | 20 | 0 | none needed | none | Added RDS encryption, CloudFront OAC and S3 presigned URL pages. |
| saa-c03 2.1 | 20 | 0 | none needed | none | Added SQS dead-letter queue, SQS FIFO and Polly lexicon pages. |
| saa-c03 2.2 | 20 | 0 | none needed | none | Added Service Quotas, Direct Connect resiliency, S3 data durability, Route 53 weighted routing and DynamoDB resilience pages. |
| saa-c03 3.1 | 20 | 0 | distractor: 0004 | none | Reviewer flagged 0004 option c (Max I/O with Elastic throughput) as an impossible configuration; replaced with Max I/O with Provisioned throughput and re-solved. Adaptive Volumes (gp3a, io2a) and Multi-Attach confirmed on the EBS volume types page. 3.1 has only two objectives, so its spread cap is 60% (see AUTHORING.md). |
| saa-c03 3.2 | 20 | 0 | none needed | none | Added Auto Scaling termination and Application Load Balancer pages. |
| saa-c03 3.3 | 20 | 0 | none needed | none | Writer reworded 0007d and 0015b (0.52 and 0.59 similarity to Skill Builder options). Reviewer confirmed 0008 (Aurora Global Database) and 0015 (Aurora DSQL, DynamoDB) on reference pages. DynamoDB partition-key design and capacity-mode switching left out (no reference page yet). |
| saa-c03 3.4 | 20 | 0 | none needed | none | Added VPN routing, VPN quotas, ElastiCache, VPC peering routing and VPC quotas pages. |
| saa-c03 3.5 | 20 | 0 | wording: 0001, 0012, 0013 | none | Renamed "Amazon Quick Sight" to "AWS Quick Sight", as the reference page now names it; re-solved. 0011 (AWS Data Transfer Terminal) confirmed on the Snowball Edge page, which is closed to new customers. Added Athena partitioning, Athena performance, Managed Service for Apache Flink and Redshift Spectrum pages. |
| saa-c03 4.1 | 20 | 0 | wording: 0013 | none | Reviewer flagged 0013: AWS Backup cold storage does not cover Amazon RDS backups. Stem now names only EFS and EBS, cites the AWS Backup feature availability page; re-solved. Added the EFS lifecycle page for 0020. The 30-day Standard-IA minimum is left out because the storage-classes page and the decision guide disagree. |
| saa-c03 4.2 | 20 | 0 | none needed | none | Elastic IP charges, Lambda memory sizing, scheduled scaling and T-family CPU credits left out (no reference page yet). |
| saa-c03 4.3 | 20 | 0 | wording: 0014 | none | 0014 option e reworded to match RDS size flexibility (same instance class type). Added the Advanced DynamoDB backup page to support DynamoDB cold storage in 0004. Reviewer confirmed both on reference pages. |
| saa-c03 4.4 | 20 | 0 | none needed | none | Added the NAT gateway pricing page to support 0002. Global Accelerator UDP support and Route 53 latency routing left out (no reference page yet). |

## Growth to 50 per task

Each task gained 30 questions (0021–0050), blind-solved from 0021 by a separate reviewer and
checked against the Skill Builder practice exam (trigram similarity below 0.5).

| Task | New questions | Disagreements | Fixed (key / wording / distractor) | Kept (reviewer wrong) | Notes |
| ---- | ------------- | ------------- | ---------------------------------- | --------------------- | ----- |
| saa-c03 1.1 | 30 | 0 | none needed | none | Reviewer confirmed 0022 (`aws login` for root CLI access), 0032 (Fargate task isolation) and 0033 (role-chaining session limit) on reference pages. 0042 (no cross-partition access) confirmed on the cross-account tutorial page. |
| saa-c03 1.2 | 30 | 0 | wording: 0029 | none | 0029 option c now names the egress-only internet gateway in full. Writer reworded 0037b (0.60 similarity to a Skill Builder option). Bastion hosts and interface endpoint pricing left out (no reference page yet). |
| saa-c03 1.3 | 30 | 0 | none needed | none | Reviewer confirmed 0026 (RDS blue/green with a new KMS key), 0047 (S3 Object Lock event holds) and 0050 (ACM managed renewal eligibility) on reference pages. |
| saa-c03 2.1 | 30 | 0 | none needed | none | Writer reworded 0041d (0.50 similarity to a Skill Builder option). Reviewer confirmed 0029 (EventBridge Pipes to an event bus), 0038 (EKS Auto Mode), 0049 (MemoryDB multi-Region writes) and 0050 (Aurora DSQL) on reference pages. Lambda duration limits left out: the reference now gives different values per function type. |
| saa-c03 2.2 | 30 | 0 | none needed | none | Writer reworded 0025a (0.60 similarity to a Skill Builder option). 0044 rests on the DR whitepaper's scale-out guidance and Service Quotas. Global Accelerator endpoint types and CloudFront origin-failover status codes left out (no reference page yet). |
