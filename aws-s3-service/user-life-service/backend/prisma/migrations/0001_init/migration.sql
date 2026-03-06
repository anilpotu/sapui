CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TYPE "AccountType" AS ENUM ('CHECKING', 'SAVINGS', 'INVESTMENT');
CREATE TYPE "OAuthProvider" AS ENUM ('GITHUB', 'LINKEDIN', 'X');

CREATE TABLE "User" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "fullName" TEXT NOT NULL,
  "dateOfBirth" TIMESTAMP NOT NULL,
  "verifiedEmail" TEXT UNIQUE NOT NULL,
  "passwordHash" TEXT NOT NULL,
  "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Address" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "userId" UUID UNIQUE NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
  "line1" TEXT NOT NULL,
  "line2" TEXT,
  "city" TEXT NOT NULL,
  "state" TEXT NOT NULL,
  "postalCode" TEXT NOT NULL,
  "country" TEXT NOT NULL,
  "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Phone" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "userId" UUID NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
  "number" TEXT NOT NULL,
  "isPrimary" BOOLEAN NOT NULL DEFAULT FALSE,
  "verified" BOOLEAN NOT NULL DEFAULT FALSE,
  "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE ("userId", "number")
);

CREATE TABLE "MfaSetting" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "userId" UUID UNIQUE NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
  "enabled" BOOLEAN NOT NULL DEFAULT FALSE,
  "method" TEXT,
  "secretPlaceholder" TEXT,
  "backupCodesHash" TEXT,
  "lastUpdatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "HealthProfile" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "userId" UUID UNIQUE NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
  "bloodType" TEXT,
  "heightCm" NUMERIC(5,2),
  "weightKg" NUMERIC(5,2),
  "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "BiometricRecord" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "healthProfileId" UUID NOT NULL REFERENCES "HealthProfile"("id") ON DELETE CASCADE,
  "heightCm" NUMERIC(5,2),
  "weightKg" NUMERIC(5,2),
  "recordedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "MedicalHistory" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "healthProfileId" UUID UNIQUE NOT NULL REFERENCES "HealthProfile"("id") ON DELETE CASCADE,
  "notes" TEXT,
  "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Allergy" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "medicalHistoryId" UUID NOT NULL REFERENCES "MedicalHistory"("id") ON DELETE CASCADE,
  "name" TEXT NOT NULL,
  "severity" TEXT
);

CREATE TABLE "ChronicCondition" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "medicalHistoryId" UUID NOT NULL REFERENCES "MedicalHistory"("id") ON DELETE CASCADE,
  "name" TEXT NOT NULL,
  "diagnosedAt" TIMESTAMP
);

CREATE TABLE "Surgery" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "medicalHistoryId" UUID NOT NULL REFERENCES "MedicalHistory"("id") ON DELETE CASCADE,
  "name" TEXT NOT NULL,
  "surgeryDate" TIMESTAMP
);

CREATE TABLE "VaccinationRecord" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "healthProfileId" UUID NOT NULL REFERENCES "HealthProfile"("id") ON DELETE CASCADE,
  "vaccineName" TEXT NOT NULL,
  "administeredOn" TIMESTAMP NOT NULL,
  "provider" TEXT
);

CREATE TABLE "Medication" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "healthProfileId" UUID NOT NULL REFERENCES "HealthProfile"("id") ON DELETE CASCADE,
  "name" TEXT NOT NULL,
  "dosage" TEXT,
  "startDate" TIMESTAMP,
  "endDate" TIMESTAMP,
  "active" BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE "FinancialAccount" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "userId" UUID NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
  "bankName" TEXT NOT NULL,
  "accountType" "AccountType" NOT NULL,
  "maskedAccountNumber" TEXT NOT NULL,
  "balance" NUMERIC(14,2) NOT NULL DEFAULT 0,
  "currency" TEXT NOT NULL DEFAULT 'USD',
  "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Transaction" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "financialAccountId" UUID NOT NULL REFERENCES "FinancialAccount"("id") ON DELETE CASCADE,
  "amount" NUMERIC(14,2) NOT NULL,
  "description" TEXT NOT NULL,
  "transactionDate" TIMESTAMP NOT NULL,
  "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "SocialProfile" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "userId" UUID UNIQUE NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
  "bio" TEXT,
  "profilePictureUrl" TEXT,
  "interests" TEXT[] NOT NULL DEFAULT '{}',
  "followerCount" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "SocialLinkedAccount" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "socialProfileId" UUID NOT NULL REFERENCES "SocialProfile"("id") ON DELETE CASCADE,
  "provider" "OAuthProvider" NOT NULL,
  "accountHandle" TEXT NOT NULL,
  "oauthAccessTokenRef" TEXT,
  "linkedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE ("socialProfileId", "provider")
);

CREATE TABLE "EmploymentEducation" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "userId" UUID UNIQUE NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
  "currentEmployer" TEXT,
  "jobTitle" TEXT,
  "highestDegree" TEXT,
  "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "LoginHistory" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "userId" UUID NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
  "ipAddress" TEXT NOT NULL,
  "userAgent" TEXT NOT NULL,
  "successful" BOOLEAN NOT NULL DEFAULT TRUE,
  "loggedInAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "PrivacySetting" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "userId" UUID UNIQUE NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
  "dataSharingEnabled" BOOLEAN NOT NULL DEFAULT FALSE,
  "profileVisibility" TEXT NOT NULL DEFAULT 'PRIVATE',
  "notifyOnNewLogin" BOOLEAN NOT NULL DEFAULT TRUE,
  "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX "idx_financial_account_user" ON "FinancialAccount"("userId");
CREATE INDEX "idx_transaction_account_date" ON "Transaction"("financialAccountId", "transactionDate");
CREATE INDEX "idx_login_history_user_date" ON "LoginHistory"("userId", "loggedInAt");
