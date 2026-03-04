# python-aws

A mono-repository containing cloud-native Python services and infrastructure for AWS deployments.

## Projects

### [`aws-s3-service/`](./aws-s3-service/README.md)

FastAPI microservice for S3 file operations, user data management (personal, financial, health), PostgreSQL persistence, SNS notifications, and SQS message processing.

- Dual deployment: **ECS Fargate** (Jenkins CI/CD) and **EKS Kubernetes** (GitLab CI/CD + Helm + Istio)
- Infrastructure provisioned with **Terraform** (modular, per-environment)
- Background SQS consumer with exponential backoff

See [`aws-s3-service/README.md`](./aws-s3-service/README.md) for full documentation.
