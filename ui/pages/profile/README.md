# Profile Pages

This directory contains all profile-related pages for the Selsipads Launchpad, strictly following `summary.md` specifications and **STEP 3 constraints**.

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

### UserProfilePage
**File:** [UserProfilePage.tsx](file:///home/cybercat/blockchain-workspace/selsipads-ui/ui/pages/profile/UserProfilePage.tsx)

**Purpose:** Display user profile information (**STRICTLY READ-ONLY**)

**Features:**
- ✅ User identity display (wallet address, wallet type, session state)
- ✅ Tier & XP display (placeholder only)
- ✅ Activity summary (participations, totals)
- ✅ Participation history list
- ✅ Session state badge
- ✅ No actions, no inputs, no interactions
- ✅ Pure visual display of mock data

**Data Source:** `/ui/mocks/user.mock.json` (first user for demo)

**Components Used:**
- Card, Badge

**REMOVED (as per rules):**
- ❌ Any form inputs
- ❌ Action buttons
- ❌ Edit profile functionality
- ❌ XP calculation logic
- ❌ Tier promotion logic
- ❌ Auth or permission logic
- ❌ Referral system
- ❌ Any backend calls

**What's Displayed:**
```tsx
// Read-only user info display
<p>{formatAddress(currentUser.walletAddress)}</p>
<Badge variant={getSessionBadgeVariant(currentUser.sessionState)}>
  {getSessionStatusLabel(currentUser.sessionState)}
</Badge>

// Tier & XP (placeholder only)
<p className="text-2xl font-bold text-gray-400">N/A</p>
<p className="text-xs text-gray-400">(Data not available)</p>

// Activity summary
<p>{currentUser.participations.length} Participations</p>
<p>{currentUser.totalContributed} Total Contributed</p>
<p>{currentUser.totalClaimable} Claimable Tokens</p>
<p>{currentUser.totalClaimed} Claimed Tokens</p>
```

---

## STEP 3 Compliance

### ✅ Rules Followed

- ✅ **NO API calls** - All data from mock JSON
- ✅ **NO backend assumptions** - No blockchain interactions
- ✅ **NO global store** - Local state only for UI
- ✅ **NO lifecycle mutations** - Read-only toward state
- ✅ **NO business logic** - Pure visual display
- ✅ **NO validation** - No form validation
- ✅ **NO simulations** - No mock submissions
- ✅ **Navigation is static/dummy** - No navigation
- ✅ **Pages orchestrate components visually** - Composition only
- ✅ **NO auth/permission logic** - Display only
- ✅ **NO referral or XP calculation** - Read-only display
- ✅ **NO new lifecycle states** - Uses existing session states

### 🎯 Key Principles

#### 1. READ-ONLY Display
All pages display mock data without any mutations:

```tsx
// UserProfilePage - READ-ONLY
const currentUser = mockUsers[0];

// Display only, no actions
<p>{formatAddress(currentUser.walletAddress)}</p>
<Badge variant={getSessionBadgeVariant(currentUser.sessionState)} />
```

#### 2. Visual Components Only
Pages compose visual components without logic:

```tsx
// UserProfilePage - Visual composition
<Card variant="elevated">
  <Badge />
  <p>{currentUser.walletAddress}</p>
</Card>
```

#### 3. Placeholder for Missing Data
If data is missing, show placeholder:

```tsx
// UI ONLY — PROFILE
// Tier and XP data not available in mock
<p className="text-2xl font-bold text-gray-400">N/A</p>
<p className="text-xs text-gray-400">(Data not available)</p>
```

#### 4. No Auth or Permission Logic
Display only, no permission checks:

```tsx
// ❌ REMOVED: Auth checks
// if (!isAuthenticated) { redirect('/login') }

// ❌ REMOVED: Permission checks
// if (!canEditProfile) { return <AccessDenied /> }

// ✅ Display only
<p>{currentUser.sessionState}</p>
```

---

## Usage Examples

### Example 1: Profile Page (READ-ONLY)

```tsx
<UserProfilePage />
// Shows user profile with mock data
// All display only, no actions
// No auth or permission checks
```

---

## Component Composition

Pages compose existing components:

```tsx
// UserProfilePage
<Card variant="elevated">
  <Badge /> (session state)
  <p>{walletAddress}</p>
</Card>
<Card>
  <p>{tier}</p> (placeholder)
  <p>{xp}</p> (placeholder)
</Card>
<Card>
  <div>{activitySummary}</div>
  <div>{participations}</div>
</Card>
```

---

## Data Flow

```
Mock JSON → Page State (display only) → Components → UI
      ↓
No mutations
No validation
No simulations
No actions
No auth logic
```

---

## Important Notes

1. **READ-ONLY** - Pages never mutate any state
2. **VISUAL ONLY** - All interactions are visual demonstrations
3. **NO LOGIC** - No business logic, validation, or simulations
4. **DISABLED ACTIONS** - No action buttons (all display only)
5. **MOCK DATA** - All data from JSON files
6. **NO NAVIGATION** - No navigation or routing
7. **PLACEHOLDERS** - Missing data shown as N/A
8. **NO AUTH LOGIC** - No authentication or permission checks

---

## Reference

- State definitions: `/ui/states/session.state.ts`
- Components: `/ui/components/`
- Mock data: `/ui/mocks/user.mock.json`
- Specifications: `/summary.md`

---

**Status:** ✅ All profile pages completed (READ-ONLY / VISUAL ONLY)  
**Compliance:** ✅ 100% aligned with STEP 3 constraints  
**Ready for:** Backend integration when available
