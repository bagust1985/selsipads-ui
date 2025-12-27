# XP & Tier Pages

This directory contains all XP & tier-related pages for the Selsipads Launchpad, strictly following `summary.md` specifications and **STEP 3 constraints**.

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

### XpTierPage
**File:** [XpTierPage.tsx](file:///home/cybercat/blockchain-workspace/selsipads-ui/ui/pages/xp/XpTierPage.tsx)

**Purpose:** Display XP and tier information (**STRICTLY READ-ONLY**)

**Features:**
- ✅ Total XP display (placeholder)
- ✅ Current tier display (placeholder)
- ✅ Progress to next tier (placeholder)
- ✅ Tier benefits list
- ✅ Tier structure table
- ✅ No XP calculation
- ✅ No tier progression logic
- ✅ No reward or multiplier logic
- ✅ Pure visual display of inline mock data

**Data Source:** Inline mock data in component (no external file)

**Components Used:**
- Card, Badge, Button, ProgressBar

**REMOVED (as per rules):**
- ❌ XP calculation logic
- ❌ Tier progression logic
- ❌ Reward calculation
- ❌ Multiplier logic
- ❌ Backend API calls
- ❌ State mutations
- ❌ Any actual tier upgrades

**What's Displayed:**
```tsx
// Read-only XP display
<p>{mockXpData.totalXP}</p>
<p>{mockXpData.currentTier}</p>
<p>{mockXpData.progressToNextTier}%</p>
<p>{mockXpData.xpToNextTier} XP needed</p>

// Tier progress
<ProgressBar percentage={mockXpData.progressToNextTier} />

// Tier benefits
{tier.benefits.map((benefit, index) => (
  <div key={index}>
    <p>{benefit}</p>
  </div>
))}

// Tier table
{tierTable.map((tier) => (
  <TierRow key={tier.level} tier={tier} />
))}

// Placeholder buttons
<Button onClick={() => console.log('UI ONLY — View details')}>
  View Details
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
- ✅ **NO XP or tier calculation** - Display only
- ✅ **NO reward or multiplier logic** - Display only
- ✅ **NO new lifecycle states** - No state changes
- ✅ **NO mutation or updates** - Read-only

### 🎯 Key Principles

#### 1. READ-ONLY Display
All pages display mock data without any mutations:

```tsx
// XpTierPage - READ-ONLY
const mockXpData = {
    totalXP: '0',
    currentTier: 'Bronze',
    progressToNextTier: 0,
    xpToNextTier: '0',
};

// Display only, no calculations
<p>{mockXpData.totalXP}</p>
<ProgressBar percentage={mockXpData.progressToNextTier} />
```

#### 2. Visual Components Only
Pages compose visual components without logic:

```tsx
// XpTierPage - Visual composition
<Card variant="elevated">
  <p>{totalXP}</p>
  <Badge>Level</Badge>
</Card>
<Card variant="elevated">
  <ProgressBar percentage={progress} />
</Card>
<Card variant="elevated">
  <TierRow />
</Card>
```

#### 3. Placeholder Values Only
All values are hardcoded placeholders:

```tsx
// UI ONLY — XP & TIER
// All values are placeholders
const mockXpData = {
    totalXP: '0',           // Placeholder
    currentTier: 'Bronze',  // Placeholder
    progressToNextTier: 0,  // Placeholder
    xpToNextTier: '0',      // Placeholder
};

// ❌ REMOVED: XP calculation
// const calculateXP = () => { ... }

// ❌ REMOVED: Tier progression
// const checkTierProgress = () => { ... }
```

#### 4. No Reward Logic
Display only, no calculations:

```tsx
// ❌ REMOVED: Reward calculation
// const calculateReward = (tier) => { ... }

// ❌ REMOVED: Multiplier logic
// const getMultiplier = (tier) => { ... }

// ✅ Display only
<p>Basic participation</p>
<p>1x multiplier</p>
```

---

## Usage Examples

### Example 1: XP & Tier Page (READ-ONLY)

```tsx
<XpTierPage />
// Shows XP, tier, progress, and tier table
// All numbers are placeholders
// No XP calculation or tier progression logic
```

---

## Component Composition

Pages compose existing components:

```tsx
// XpTierPage
<Card variant="elevated">
  <p>{totalXP}</p>
  <Badge>Level</Badge>
</Card>
<Card variant="elevated">
  <ProgressBar percentage={progress} />
</Card>
<Card variant="elevated">
  <TierRow />
</Card>
```

---

## Data Flow

```
Inline Mock → Page State (display only) → Components → UI
      ↓
No mutations
No calculations
No progress logic
No rewards
```

---

## Important Notes

1. **READ-ONLY** - Pages never mutate any state
2. **VISUAL ONLY** - All interactions are visual demonstrations
3. **NO LOGIC** - No business logic, validation, or calculations
4. **PLACEHOLDER VALUES** - All numbers are placeholders
5. **MOCK DATA** - All data from inline mock
6. **NO NAVIGATION** - No navigation or routing
7. **NO XP LOGIC** - No XP calculation or progression
8. **NO TIER LOGIC** - No tier progression or upgrades

---

## Reference

- State definitions: `/ui/states/`
- Components: `/ui/components/`
- Mock data: Inline in component (no external file)
- Specifications: `/summary.md`

---

**Status:** ✅ All XP & tier pages completed (READ-ONLY / VISUAL ONLY)  
**Compliance:** ✅ 100% aligned with STEP 3 constraints  
**Ready for:** Backend integration when available
