-- CreateTable
CREATE TABLE "WalletNonce" (
    "id" TEXT NOT NULL,
    "walletAddress" TEXT NOT NULL,
    "nonce" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL DEFAULT now() + interval '5 minutes',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "WalletNonce_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AlphaPost" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "cashtags" TEXT[],
    "reactCount" INTEGER NOT NULL DEFAULT 0,
    "commentCount" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AlphaPost_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AlphaReaction" (
    "id" TEXT NOT NULL,
    "postId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AlphaReaction_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AlphaComment" (
    "id" TEXT NOT NULL,
    "postId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AlphaComment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Follow" (
    "id" TEXT NOT NULL,
    "followerId" TEXT NOT NULL,
    "followingId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Follow_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "WalletNonce_nonce_key" ON "WalletNonce"("nonce");

-- CreateIndex
CREATE INDEX "WalletNonce_walletAddress_idx" ON "WalletNonce"("walletAddress");

-- CreateIndex
CREATE INDEX "WalletNonce_nonce_idx" ON "WalletNonce"("nonce");

-- CreateIndex
CREATE INDEX "AlphaPost_userId_idx" ON "AlphaPost"("userId");

-- CreateIndex
CREATE INDEX "AlphaPost_createdAt_idx" ON "AlphaPost"("createdAt");

-- CreateIndex
CREATE INDEX "AlphaReaction_userId_idx" ON "AlphaReaction"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "AlphaReaction_postId_userId_key" ON "AlphaReaction"("postId", "userId");

-- CreateIndex
CREATE INDEX "AlphaComment_postId_idx" ON "AlphaComment"("postId");

-- CreateIndex
CREATE INDEX "AlphaComment_userId_idx" ON "AlphaComment"("userId");

-- CreateIndex
CREATE INDEX "Follow_followerId_idx" ON "Follow"("followerId");

-- CreateIndex
CREATE INDEX "Follow_followingId_idx" ON "Follow"("followingId");

-- CreateIndex
CREATE UNIQUE INDEX "Follow_followerId_followingId_key" ON "Follow"("followerId", "followingId");

-- AddForeignKey
ALTER TABLE "AlphaReaction" ADD CONSTRAINT "AlphaReaction_postId_fkey" FOREIGN KEY ("postId") REFERENCES "AlphaPost"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AlphaComment" ADD CONSTRAINT "AlphaComment_postId_fkey" FOREIGN KEY ("postId") REFERENCES "AlphaPost"("id") ON DELETE CASCADE ON UPDATE CASCADE;
