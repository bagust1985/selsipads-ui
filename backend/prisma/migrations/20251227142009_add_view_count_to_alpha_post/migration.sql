-- AlterTable
ALTER TABLE "AlphaPost" ADD COLUMN     "viewCount" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "WalletNonce" ALTER COLUMN "expiresAt" SET DEFAULT now() + interval '5 minutes';
