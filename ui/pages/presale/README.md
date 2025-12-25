# Presale Pages

This directory contains all presale-related pages for the Selsipads Launchpad, strictly following `summary.md` specifications and **STEP 3 constraints**.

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

### PresaleListPage
**File:** [PresaleList.tsx](file:///home/cybercat/blockchain-workspace/selsipads-ui/ui/pages/presale/PresaleList.tsx)

**Purpose:** Display list of presales from mock data (READ-ONLY)

**Features:**
- Tabs for filtering (All, Live, Upcoming, Ended)
- Search by token name or symbol
- Grid layout with presale cards
- Shows progress, countdown, and status
- Click to view details (dummy navigation)

**Data Source:** `/ui/mocks/presale.mock.json`

**Components Used:**
- Card, Badge, StatusBadge
- ProgressBar, CountdownTimer
- Tabs, Input, Button

---

### PresaleDetailPage
**File:** [PresaleDetail.tsx](file:///home/cybercat/blockchain-workspace/selsipads-ui/ui/pages/presale/PresaleDetail.tsx)

**Purpose:** Display detailed presale information (**STRICTLY READ-ONLY**)

**Features:**
- ✅ Presale overview with progress and countdown
- ✅ Tabs for Overview and Contributions
- ✅ Display-only buttons (disabled)
- ✅ No modals, no inputs, no interactions
- ✅ Pure visual display of mock data

**Data Source:** `/ui/mocks/presale.mock.json` (first item for demo)

**Components Used:**
- Card, Badge, StatusBadge
- ProgressBar, CountdownTimer
- Tabs, Button

**REMOVED (as per revision):**
- ❌ Contribute modal
- ❌ Amount input
- ❌ ActionButton with action context
- ❌ Mock contribution simulation
- ❌ Success states
- ❌ Error/Loading overlays

**What's Displayed:**
```tsx
// Display-only button (disabled)
<Button variant="primary" size="lg" fullWidth isDisabled>
  {presale.state === 'live' ? 'Contribute (Connect Wallet)' : 
   presale.state === 'upcoming' ? 'Presale Not Started' :
   presale.isClaimable ? 'Claim Tokens (Connect Wallet)' :
   'Presale Ended'}
</Button>
<p className="text-xs text-gray-500 text-center mt-2">
  UI ONLY — MOCK (No wallet integration)
</p>
```

---

### PresaleCreatePage
**File:** [PresaleCreate.tsx](file:///home/cybercat/blockchain-workspace/selsipads-ui/ui/pages/presale/PresaleCreate.tsx)

**Purpose:** Visual stepper demonstration (**STRICTLY VISUAL ONLY**)

**Features:**
- ✅ 3-step stepper (Configure → Validate → Publish)
- ✅ Step 1: Form inputs (visual only)
- ✅ Step 2: Review display (visual only)
- ✅ Step 3: Confirmation display (visual only)
- ✅ Previous/Next navigation (visual only)
- ✅ Publish button is **DISABLED**

**REMOVED (as per revision):**
- ❌ Form validation
- ❌ Step validation
- ❌ Mock publish simulation
- ❌ Success modal
- ❌ Loading overlay
- ❌ Error overlay
- ❌ Any business logic

**What's Displayed:**
```tsx
// Final step button (disabled)
<Button variant="primary" isDisabled>
  Publish Presale (Placeholder)
</Button>

// UI ONLY Notice
<div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
  <p className="text-sm text-yellow-800">
    <strong>UI ONLY — MOCK:</strong> This is a visual demonstration only. 
    No validation or publishing logic is implemented.
  </p>
</div>
```

---

## STEP 3 Compliance (REVISED)

### ✅ Rules Followed

- ✅ **NO API calls** - All data from mock JSON
- ✅ **NO backend assumptions** - No blockchain interactions
- ✅ **NO global store** - Local state only for UI
- ✅ **NO lifecycle mutations** - Read-only toward state
- ✅ **NO business logic** - Pure visual display
- ✅ **NO validation** - No form validation
- ✅ **NO simulations** - No mock submissions
- ✅ **Navigation is static/dummy** - Console logs only
- ✅ **Pages orchestrate components visually** - Composition only

### 🎯 Key Principles

#### 1. READ-ONLY Display
All pages display mock data without any mutations:

```tsx
// PresaleDetailPage - READ-ONLY
const mockPresale = presaleMockData[0] as PresaleState;

// Display only, no actions
<StatusBadge state={mockPresale.state} />
<ProgressBar percentage={mockPresale.progress.percentage} />
```

#### 2. Visual Components Only
Pages compose visual components without logic:

```tsx
// PresaleListPage - Visual composition
<Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
<Input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
<Card>
  <StatusBadge />
  <ProgressBar />
</Card>
```

#### 3. Disabled Actions
All action buttons are disabled placeholders:

```tsx
// PresaleDetailPage - Disabled button
<Button variant="primary" isDisabled>
  Contribute (Connect Wallet)
</Button>

// PresaleCreatePage - Disabled publish
<Button variant="primary" isDisabled>
  Publish Presale (Placeholder)
</Button>
```

#### 4. No Simulations
No mock business logic or simulations:

```tsx
// ❌ REMOVED: Mock contribution
// const handleContribute = () => { ... }

// ❌ REMOVED: Mock publish
// const handlePublish = () => { ... }

// ❌ REMOVED: Success modals
// <Modal isOpen={isSuccessModalOpen} ... />
```

---

## Usage Examples

### Example 1: List Page (READ-ONLY)

```tsx
<PresaleListPage />
// Shows all presales with tabs and search
// Click card to view details (console log only)
// No actions, pure display
```

### Example 2: Detail Page (READ-ONLY)

```tsx
<PresaleDetailPage />
// Shows presale details
// All buttons disabled
// No modals, no inputs
// Pure visual display
```

### Example 3: Create Page (VISUAL ONLY)

```tsx
<PresaleCreatePage />
// 3-step visual stepper
// Form inputs (no validation)
// Publish button disabled
// Pure visual demonstration
```

---

## Component Composition

Pages compose existing components:

```tsx
// PresaleListPage
<Tabs /> + <Input /> + <Card>
  <StatusBadge />
  <ProgressBar />
  <CountdownTimer />
  <Button />
</Card>

// PresaleDetailPage (READ-ONLY)
<Card>
  <StatusBadge />
  <ProgressBar />
  <CountdownTimer />
  <Button isDisabled />
</Card>
<Tabs />

// PresaleCreatePage (VISUAL ONLY)
<Stepper />
<Card>
  <Input /> (visual only)
  <Badge />
</Card>
<Button isDisabled /> (publish)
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
```

---

## Important Notes

1. **READ-ONLY** - Pages never mutate any state
2. **VISUAL ONLY** - All interactions are visual demonstrations
3. **NO LOGIC** - No business logic, validation, or simulations
4. **DISABLED ACTIONS** - All action buttons are placeholders
5. **MOCK DATA** - All data from JSON files
6. **DUMMY NAVIGATION** - Console logs only

---

## Reference

- State definitions: `/ui/states/`
- Components: `/ui/components/`
- Mock data: `/ui/mocks/presale.mock.json`
- Specifications: `/summary.md`

---

**Status:** ✅ All presale pages revised (READ-ONLY / VISUAL ONLY)  
**Compliance:** ✅ 100% aligned with STEP 3 constraints (REVISED)  
**Ready for:** Backend integration when available
