# Referral Pages

This directory contains all referral-related pages for the Selsipads Launchpad, strictly following `summary.md` specifications and **STEP 3 constraints**.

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

### ReferralPage
**File:** [ReferralPage.tsx](file:///home/cybercat/blockchain-workspace/selsipads-ui/ui/pages/referral/ReferralPage.tsx)

**Purpose:** Display referral information and stats (**STRICTLY READ-ONLY**)

**Features:**
- ✅ Referral code display
- ✅ Referral link display
- ✅ Referral stats (total referrals, active referrals, pending/claimed rewards)
- ✅ Referred users list
- ✅ Copy/share buttons (placeholder only - console logs)
- ✅ No actual copy/share functionality
- ✅ No referral reward calculation
- ✅ No claim or eligibility logic
- ✅ Pure visual display of inline mock data

**Data Source:** Inline mock data in component (no external file)

**Components Used:**
- Card, Badge, Button

**REMOVED (as per rules):**
- ❌ Actual copy to clipboard functionality
- ❌ Share functionality
- ❌ Referral reward calculation
- ❌ Claim rewards functionality
- ❌ Eligibility logic
- ❌ Backend API calls
- ❌ Referral XP calculation
- ❌ Any state mutations

**What's Displayed:**
```tsx
// Read-only referral info display
<p>{mockReferralData.referralCode}</p>
<p>{mockReferralData.referralLink}</p>

// Stats display
<p>{mockReferralData.stats.totalReferrals}</p>
<p>{mockReferralData.stats.activeReferrals}</p>
<p>{mockReferralData.stats.pendingRewards}</p>
<p>{mockReferralData.stats.claimedRewards}</p>

// Referred users list
{mockReferralData.referredUsers.map((user) => (
  <ReferralUserCard key={user.id} user={user} />
))}

// Placeholder buttons
<Button variant="outline" size="sm" onClick={() => console.log('UI ONLY — Copy')}>
  Copy Code
</Button>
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
- ✅ **NO referral reward or XP calculation** - Display only
- ✅ **NO claim or eligibility logic** - Display only
- ✅ **NO new lifecycle states** - No state changes

### 🎯 Key Principles

#### 1. READ-ONLY Display
All pages display mock data without any mutations:

```tsx
// ReferralPage - READ-ONLY
const mockReferralData = {
    referralCode: 'SELSIPADS2025',
    referralLink: 'https://selsipads.io?ref=SELSIPADS2025',
    stats: { totalReferrals: 12, ... },
    referredUsers: [...],
};

// Display only, no actions
<p>{mockReferralData.referralCode}</p>
<Badge variant="info">{mockReferralData.stats.totalReferrals}</Badge>
```

#### 2. Visual Components Only
Pages compose visual components without logic:

```tsx
// ReferralPage - Visual composition
<Card variant="elevated">
  <p>{referralCode}</p>
  <Button onClick={() => console.log('UI ONLY')}>Copy</Button>
</Card>
<Card variant="elevated">
  <Badge>{stat}</Badge>
</Card>
```

#### 3. Placeholder Actions Only
All actions are console log placeholders:

```tsx
// UI ONLY — REFERRAL
// Copy button is placeholder only
<Button
    variant="outline"
    size="sm"
    onClick={() => console.log('UI ONLY — Copy referral code')}
>
    Copy Code
</Button>

// ❌ REMOVED: Actual copy functionality
// navigator.clipboard.writeText(referralCode);

// ✅ Placeholder only
onClick={() => console.log('UI ONLY — Copy')}
```

#### 4. No Reward Calculation
Display only, no calculations:

```tsx
// ❌ REMOVED: Reward calculation
// const calculateReward = (referral) => { ... }

// ❌ REMOVED: Claim logic
// const handleClaimReward = () => { ... }

// ✅ Display only
<p>{mockReferralData.stats.pendingRewards}</p>
```

---

## Usage Examples

### Example 1: Referral Page (READ-ONLY)

```tsx
<ReferralPage />
// Shows referral info, stats, and referred users
// Copy/share buttons are placeholders only
// No reward calculation or claim logic
```

---

## Component Composition

Pages compose existing components:

```tsx
// ReferralPage
<Card variant="elevated">
  <p>{referralCode}</p>
  <Button onClick={() => console.log()}>Copy</Button>
</Card>
<Card>
  <p>{stat}</p>
</Card>
<Card>
  <ReferralUserCard />
</Card>
```

---

## Data Flow

```
Inline Mock → Page State (display only) → Components → UI
      ↓
No mutations
No validation
No calculations
No actions
No reward logic
```

---

## Important Notes

1. **READ-ONLY** - Pages never mutate any state
2. **VISUAL ONLY** - All interactions are visual demonstrations
3. **NO LOGIC** - No business logic, validation, or calculations
4. **PLACEHOLDER ACTIONS** - Copy/share buttons are console logs only
5. **MOCK DATA** - All data from inline mock
6. **NO NAVIGATION** - No navigation or routing
7. **NO REWARD LOGIC** - No referral reward or XP calculation
8. **NO CLAIM LOGIC** - No claim or eligibility logic

---

## Reference

- State definitions: `/ui/states/`
- Components: `/ui/components/`
- Mock data: Inline in component (no external file)
- Specifications: `/summary.md`

---

**Status:** ✅ All referral pages completed (READ-ONLY / VISUAL ONLY)  
**Compliance:** ✅ 100% aligned with STEP 3 constraints  
**Ready for:** Backend integration when available
