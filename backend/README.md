# STEP 7A — AUTH + PROFILE ONLY
# STEP 7B — REFERRAL ONLY
# STEP 7C — XP BACKEND ONLY
# STEP 7D — REWARD PREVIEW ONLY
# STEP 7E — SIGNATURE VERIFICATION ONLY

Backend implementation for wallet-based authentication, profile, referral, XP, and rewards endpoints.

## Endpoints

### Auth
- `POST /api/auth/wallet` - Authenticate wallet (trusted) - **DEPRECATED**
- `POST /api/auth/logout` - Logout
- `GET /api/auth/nonce/:walletAddress` - Generate one-time nonce for wallet (Step 7E)
- `POST /api/auth/verify` - Verify signature and create session (Step 7E)

### Profile
- `GET /api/profile/me` - Get current user profile (requires session)

### Referral
- `GET /api/referral/summary` - Get referral code, link, and stats (requires session)
- `GET /api/referral/list` - Get list of referred users (requires session)

### XP (Internal + UI)
- `POST /api/xp/record` - Internal endpoint to append XP events (no auth)
- `GET /api/xp/summary` - Get XP & Tier info for UI (requires session)
- `GET /api/xp/tiers` - Get tier definition (requires session)

### Rewards (Preview Only)
- `GET /api/rewards/preview` - Get reward preview data for UI (requires session)

### Social-Fi Lite

**Alpha Feed**
- `GET /api/alpha/feed?type=all&cursor=&limit=20` - Get alpha posts (public)
- `GET /api/alpha/tag/:symbol?cursor=&limit=20` - Filter by cashtag (public)

**Alpha Posts**
- `POST /api/alpha` - Create post (auth required)
- `POST /api/alpha/:postId/react` - React to post (auth required)
- `DELETE /api/alpha/:postId/react` - Remove reaction (auth required)

**Comments**
- `GET /api/alpha/:postId/comments` - Get comments (public)
- `POST /api/alpha/:postId/comments` - Add comment (auth required)

**Follow System**
- `POST /api/social/follow/:userId` - Follow user (auth required)
- `DELETE /api/social/follow/:userId` - Unfollow user (auth required)

**Profile Extensions**
- `GET /api/profile/:userId` - Get profile with social stats (public)
- `GET /api/profile/:userId/alpha` - Get user's alpha posts (public)

## Setup

```bash
cd backend
npm install
cp .env.example .env
# Update DATABASE_URL and JWT_SECRET in .env
npx prisma migrate dev --name init
npx prisma generate
npm run dev
```

## Features

### Step 7A - Auth + Profile
- Trusted wallet authentication (NO signature verification yet)
- HttpOnly cookie-based JWT (15 min expiry)
- Session management with Prisma
- Read-only profile stats aggregation
- Total XP = SUM(xp_records.points)
- Presales joined = COUNT(presale_participants)
- Referrals = COUNT(referrals where referrer_user_id)

### Step 7B - Referral
- Referral code generation (from username or wallet)
- Referral link derivation (no URL shortening)
- Referral stats aggregation (COUNT from referrals table)
- Referral list with username, wallet, status
- relatedPresale field (nullable, not stored yet)
- Ordering: newest first

### Step 7C - XP Backend
- XP event recording (append-only)
- XP records are immutable
- XP summary aggregation (totalXP, tier, progress)
- Tier mapping (read-only from tiers table)
- Progress calculation (read-only math)
- Internal endpoint (/record) - no auth required
- UI endpoints (/summary, /tiers) - require session

### Step 7D - Reward Preview
- Reward preview endpoint (read-only)
- Eligibility flag (derived, simple)
- Reward breakdown (static/derived)
- Reward history (read-only)
- Aggregation from existing tables
- NO claim logic
- NO token transfer
- NO smart contract interaction

## Database Schema

- User
- Wallet
- Session
- XPRecord
- PresaleParticipant
- Referral
- Tier (static/config)
- Reward (read-only for preview)

## Notes

- NO wallet SDK integration
- NO smart contract logic
- NO referral/XP/reward calculation logic (read-only SUM/COUNT)
- NO role/permission system
- NO referral claim logic (Step 7B is READ-ONLY)
- NO reward calculation
- NO XP mutation (beyond append-only insert)
- NO XP deletion
- NO XP decay
- NO multiplier application (Step 7C is foundational data layer)
- NO reward claiming (Step 7D is PREVIEW ONLY)
- NO token transfer
- NO Merkle tree
- NO signature verification (Step 7D aggregates existing data)
- Reward preview is NOT a promise
- Reward preview is NOT claimable
- Step 7E - Signature verification with nonce + ethers + @solana/web3.js
- Nonce is single-use
- Signature is never stored
- Wallet must match signer
- EVM + Solana support
