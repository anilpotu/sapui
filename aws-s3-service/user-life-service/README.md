# User Life-Service

User Life-Service is a full-stack application that unifies four personal data pillars into one secure system:
- Identity
- Health
- Finance
- Social

This scaffold is database-first and includes:
- PostgreSQL + Prisma schema and SQL migration
- Node.js + Express REST API with JWT auth, bcrypt, Joi validation, and Privacy Shield middleware
- React + Tailwind + Lucide dashboard UI
- Docker, Kubernetes manifests, Terraform starter modules, and local run scripts

## 1) Architecture

- Frontend: `frontend/` (React, Tailwind, Lucide, Recharts)
- Backend: `backend/` (Express, Prisma, JWT)
- Infra:
  - Docker: `infra/docker/docker-compose.yml`
  - Kubernetes: `infra/k8s/`
  - Terraform: `infra/terraform/`

## 2) Database Schema (Primary Deliverable)

Prisma schema: `backend/prisma/schema.prisma`
SQL migration: `backend/prisma/migrations/0001_init/migration.sql`

### Core entities

- `User`: root aggregate for all modules
- `Address`, `Phone`: identity details
- `MfaSetting`, `LoginHistory`, `PrivacySetting`: security/privacy controls
- `HealthProfile`, `BiometricRecord`, `MedicalHistory`, `Allergy`, `ChronicCondition`, `Surgery`, `VaccinationRecord`, `Medication`
- `FinancialAccount`, `Transaction`
- `SocialProfile`, `SocialLinkedAccount`
- `EmploymentEducation`

### Relationship summary

- `User` 1:1 `Address`
- `User` 1:N `Phone`
- `User` 1:1 `HealthProfile`
- `HealthProfile` 1:N `BiometricRecord`, `VaccinationRecord`, `Medication`
- `HealthProfile` 1:1 `MedicalHistory`
- `MedicalHistory` 1:N `Allergy`, `ChronicCondition`, `Surgery`
- `User` 1:N `FinancialAccount`
- `FinancialAccount` 1:N `Transaction`
- `User` 1:1 `SocialProfile`
- `SocialProfile` 1:N `SocialLinkedAccount` (unique provider per profile)
- `User` 1:1 `EmploymentEducation`
- `User` 1:N `LoginHistory`
- `User` 1:1 `MfaSetting` and `PrivacySetting`

## 3) API Surface (REST)

Base path: `/api/v1`

- Auth
  - `POST /auth/register`
  - `POST /auth/login`
- Identity
  - `GET /identity`
  - `PUT /identity`
- Health
  - `GET /health`
  - `POST /health`
  - `POST /health/medications`
- Finance
  - `GET /finance`
  - `POST /finance/accounts`
  - `GET /finance/accounts/:accountId`
  - `PUT /finance/accounts/:accountId`
  - `DELETE /finance/accounts/:accountId`
  - `POST /finance/accounts/:accountId/transactions`
  - `GET /finance/summary`
- Social
  - `GET /social`
  - `POST /social`
  - `POST /social/links`
- Security
  - `GET /security/login-history`
  - `GET /security/privacy-settings`
  - `PUT /security/privacy-settings`
- Dashboard
  - `GET /dashboard`

## 4) Initialize Database

Prerequisites:
- Node.js 20+
- Docker + Docker Compose

Steps:

1. Start services:
```bash
cd user-life-service
docker compose -f infra/docker/docker-compose.yml up -d --build
```

2. Install backend deps and generate Prisma client:
```bash
cd backend
npm install
npx prisma generate
```

3. Apply migration:
```bash
npx prisma migrate deploy
```

4. Optional seed data:
```bash
npm run prisma:seed
```

## 5) Local Run (Scripted)

From project root:
```bash
./scripts/run-local.sh
```

## 6) Kubernetes

Apply manifests:
```bash
kubectl apply -f infra/k8s/namespace.yaml
kubectl apply -f infra/k8s/postgres.yaml
kubectl apply -f infra/k8s/backend.yaml
kubectl apply -f infra/k8s/frontend.yaml
```

## 7) Terraform (Dev Starter)

```bash
cd infra/terraform/envs/dev
cp terraform.tfvars.example terraform.tfvars
terraform init
terraform plan
terraform apply
```

Note: Terraform here provisions baseline VPC + RDS scaffolding. Add EKS/ECS modules as needed for production orchestration.
