-- CreateEnum
CREATE TYPE "KYCStatus" AS ENUM ('not_submitted', 'under_review', 'approved', 'rejected');

-- CreateEnum
CREATE TYPE "ProjectDocType" AS ENUM ('whitepaper', 'tokenomics', 'team_info', 'website', 'github', 'other');

-- CreateEnum
CREATE TYPE "DocReviewStatus" AS ENUM ('submitted', 'approved', 'rejected');

-- CreateEnum
CREATE TYPE "PresaleStatus" AS ENUM ('draft', 'submitted', 'kyc_approved', 'ready_to_launch', 'active', 'ended', 'rejected');

-- AlterTable
ALTER TABLE "WalletNonce" ALTER COLUMN "expiresAt" SET DEFAULT now() + interval '5 minutes';

-- CreateTable
CREATE TABLE "DeveloperKYC" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "status" "KYCStatus" NOT NULL DEFAULT 'not_submitted',
    "fullName" TEXT,
    "nationality" TEXT,
    "idDocType" TEXT,
    "idDocUrl" TEXT,
    "selfieUrl" TEXT,
    "companyName" TEXT,
    "companyDocUrl" TEXT,
    "submittedAt" TIMESTAMP(3),
    "reviewedAt" TIMESTAMP(3),
    "reviewerId" TEXT,
    "rejectReason" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DeveloperKYC_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "KYCReviewLog" (
    "id" TEXT NOT NULL,
    "kycId" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "note" TEXT,
    "adminId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "KYCReviewLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Presale" (
    "id" TEXT NOT NULL,
    "ownerId" TEXT NOT NULL,
    "title" TEXT NOT NULL DEFAULT '',
    "status" "PresaleStatus" NOT NULL DEFAULT 'draft',
    "chain" TEXT,
    "tokenAddress" TEXT,
    "tokenName" TEXT,
    "tokenSymbol" TEXT,
    "tokenDecimals" INTEGER,
    "tokenTotalSupply" TEXT,
    "description" TEXT,
    "tokensForSale" TEXT,
    "softCap" TEXT,
    "hardCap" TEXT,
    "minBuy" TEXT,
    "maxBuy" TEXT,
    "startTime" TIMESTAMP(3),
    "endTime" TIMESTAMP(3),
    "lockDuration" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Presale_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProjectDocument" (
    "id" TEXT NOT NULL,
    "presaleId" TEXT NOT NULL,
    "type" "ProjectDocType" NOT NULL,
    "title" TEXT NOT NULL,
    "fileUrl" TEXT,
    "externalUrl" TEXT,
    "status" "DocReviewStatus" NOT NULL DEFAULT 'submitted',
    "submittedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "reviewedAt" TIMESTAMP(3),
    "reviewerId" TEXT,
    "rejectReason" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ProjectDocument_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProjectDocReviewLog" (
    "id" TEXT NOT NULL,
    "documentId" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "note" TEXT,
    "adminId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ProjectDocReviewLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "DeveloperKYC_userId_key" ON "DeveloperKYC"("userId");

-- CreateIndex
CREATE INDEX "Presale_ownerId_idx" ON "Presale"("ownerId");

-- CreateIndex
CREATE INDEX "Presale_status_idx" ON "Presale"("status");

-- AddForeignKey
ALTER TABLE "DeveloperKYC" ADD CONSTRAINT "DeveloperKYC_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "KYCReviewLog" ADD CONSTRAINT "KYCReviewLog_kycId_fkey" FOREIGN KEY ("kycId") REFERENCES "DeveloperKYC"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProjectDocument" ADD CONSTRAINT "ProjectDocument_presaleId_fkey" FOREIGN KEY ("presaleId") REFERENCES "Presale"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProjectDocReviewLog" ADD CONSTRAINT "ProjectDocReviewLog_documentId_fkey" FOREIGN KEY ("documentId") REFERENCES "ProjectDocument"("id") ON DELETE CASCADE ON UPDATE CASCADE;
