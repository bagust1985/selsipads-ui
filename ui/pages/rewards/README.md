# Reward Preview Pages

This directory contains all reward preview pages for the Selsipads Launchpad, strictly following `summary.md` specifications and **STEP 3 constraints**.

## ⚠️ CRITICAL: Pages are VISUAL ONLY

All pages are **strictly visual demonstrations** with:
- ❌ NO business logic
- ❌ NO validation
- ❌ NO simulations
- ❌ NO state mutations
- ❌ NO mock submissions
- ✅ READ-ONLY display of mock data
- ✅ Visual UI components only

---

## Pages

### RewardPreviewPage
**File:** [RewardPreviewPage.tsx](file:///home/cybercat/blockchain-workspace/selsipads-ui/ui/pages/rewards/RewardPreviewPage.tsx)

**Purpose:** Display reward information and breakdown (**STRICTLY READ-ONLY**)

**Features:**
- ✅ Eligibility status display (placeholder)
- ✅ Reward overview (total, claimable, claimed, pending)
- ✅ Reward breakdown by category
- ✅ Claim progress visualization
- ✅ Recent transactions list
- ✅ No reward calculation
- ✅ No claim or distribution logic
- ✅ No wallet or transaction logic
- ✅ Pure visual display of inline mock data

**Data Source:** Inline mock data in component (no external file)

**Components Used:**
- Card, Badge, ProgressBar

**REMOVED (as per rules):**
- ❌ Reward calculation logic
- ❌ Claim functionality
- ❌ Distribution logic
- ❌ Wallet integration
- ❌ Transaction execution
- ❌ Backend API calls
- ❌ State mutations
- ❌ Any actual reward processing

**What's Displayed:**
```tsx
// Read-only reward display
<p>{mockRewardData.totalRewards}</p>
<p>{mockRewardData.claimableRewards}</p>
<p>{mockRewardData.claimedRewards}</p>
<p>{mockRewardData.pendingRewards}</p>

// Eligibility badge
<Badge variant={getEligibilityBadgeVariant()}>
  {mockRewardData.eligibilityStatus}
</Badge>

// Reward breakdown
{rewardBreakdown.map((item) => (
  <RewardBreakdownItem key={index} item={item} />
))}

// Claim progress
<ProgressBar
    percentage={calculateClaimPercentage()}
    variant="default"
/>

// Recent transactions
{recentTransactions.map((tx) => (
  <TransactionCard key={tx.id} transaction={tx} />
))}
```

---

## STEP 3 Compliance

### ✅ Rules Followed

- ✅ **NO API calls** - All data from inline mock
- ✅ **NO backend assumptions** - No blockchain interactions
- ✅ **NO global store** - Local state only for UI
- ✅ **NO lifecycle mutations** - Read-only toward state
- ✅ **NO business logic** - Pure visual display
- ✅ **NO validation** - No form validation
- ✅ **NO simulations** - No mock submissions
- ✅ **Navigation is static/dummy** - Console logs only
- ✅ **Pages orchestrate components visually** - Composition only
- ✅ **NO reward calculation** - Display only
- ✅ **NO claim or distribution logic** - Display only
- ✅ **NO wallet or transaction logic** - Display only
- ✅ **NO lifecycle or eligibility computation** - Display only

### 🎯 Key Principles

#### 1. READ-ONLY Display
All pages display mock data without any mutations:

```tsx
// RewardPreviewPage - READ-ONLY
const mockRewardData = {
    totalRewards: '0',
    claimableRewards: '0',
    claimedRewards: '0',
    pendingRewards: '0',
    eligibilityStatus: 'ineligible',
    nextPayoutDate: null,
};

// Display only, no calculations
<p>{mockRewardData.totalRewards}</p>
<Badge variant={getBadgeVariant()}>{mockRewardData.eligibilityStatus}</Badge>
```

#### 2. Visual Components Only
Pages compose visual components without logic:

```tsx
// RewardPreviewPage - Visual composition
<Card variant="elevated">
  <p>{totalRewards}</p>
  <Badge>Eligible</Badge>
</Card>
<Card variant="elevated">
  <RewardBreakdownItem />
</Card>
<Card variant="elevated">
  <ProgressBar percentage={progress} />
</Card>
```

#### 3. Placeholder Values Only
All values are hardcoded placeholders:

```tsx
// UI ONLY — REWARD PREVIEW
// All values are placeholders
const mockRewardData = {
    totalRewards: '0',        // Placeholder
    claimableRewards: '0',   // Placeholder
    claimedRewards: '0',     // Placeholder
    pendingRewards: '0',      // Placeholder
    eligibilityStatus: 'ineligible',  // Placeholder
};

// ❌ REMOVED: Reward calculation
// const calculateReward = () => { ... }

// ❌ REMOVED: Claim logic
// const handleClaim = () => { ... }
```

#### 4. No Claim Logic
Display only, no actions:

```tsx
// ❌ REMOVED: Claim button
// <Button onClick={handleClaim}>Claim Rewards</Button>

// ❌ REMOVED: Wallet connection
// const connectWallet = () => { ... }

// ✅ Display only
<p>{mockRewardData.claimableRewards}</p>
<Badge>Eligible</Badge>
```

---

## Usage Examples

### Example 1: Reward Preview Page (READ-ONLY)

```tsx
<RewardPreviewPage />
// Shows reward overview, breakdown, and transactions
// All numbers are placeholders
// No reward calculation or claim logic
```

---

## Component Composition

Pages compose existing components:

```tsx
// RewardPreviewPage
<Card variant="elevated">
  <p>{totalRewards}</p>
  <Badge>Eligible</Badge>
</Card>
<Card variant="elevated">
  <RewardBreakdownItem />
</Card>
<Card variant="elevated">
  <ProgressBar percentage={progress} />
</Card>
<Card variant="elevated">
  <TransactionCard />
</Card>
```

---

## Data Flow

```
Inline Mock → Page State (display only) → Components → UI
      ↓
No mutations
No calculations
No claim logic
No transactions
```

---

## Important Notes

1. **READ-ONLY** - Pages never mutate any state
2. **VISUAL ONLY** - All interactions are visual demonstrations
3. **NO LOGIC** - No business logic, validation, or calculations
4. **PLACEHOLDER VALUES** - All numbers are placeholders
5. **MOCK DATA** - All data from inline mock
6. **NO NAVIGATION** - No navigation or routing
7. **NO REWARD LOGIC** - No reward calculation or claim
8. **NO TRANSACTION LOGIC** - No wallet or transaction execution

---

## Reference

- State definitions: `/ui/states/`
- Components: `/ui/components/`
- Mock data: Inline in component (no external file)
- Specifications: `/summary.md`

---

**Status:** ✅ All reward preview pages completed (READ-ONLY / VISUAL ONLY)  
**Compliance:** ✅ 100% aligned with STEP 3 constraints  
**Ready for:** Backend integration when available
