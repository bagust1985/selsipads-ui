# Wallet Connect UI Mapping Specification

## UI ONLY — WALLET CONNECT MAPPING

### Purpose
This document defines how Wallet Connect affects existing Selsipads UI.

**IMPORTANT:** This is a DESIGN SPEC only. No implementation code, no SDK integration, no backend logic.

---

## UI State Transitions

### Global Session State Changes

| Before Connect | After Connect | UI Impact |
|----------------|---------------|-----------|
| `sessionState: "guest"` | `sessionState: "authenticated"` | All UI components read sessionState and update display |

### UI Data Flow

```
Guest State
  ↓ [User clicks "Connect Wallet"]
WalletSelectModal (UI only)
  ↓ [User selects wallet]
Placeholder Loading (UI only)
  ↓ [Simulated success]
Authenticated State
  ↓ [UI refreshes with wallet data]
```

---

## UI Areas Mapping

### 1. Global Navbar

#### BEFORE Connect (guest state)

**Component:** `Navbar`

**Button:** `ConnectWalletButton`

**Props:**
```tsx
interface ConnectWalletButtonProps {
    sessionState: 'guest' | 'wallet_connected' | 'authenticated';
    onClick: () => void; // Opens WalletSelectModal
}
```

**UI Display:**
```
[Connect Wallet] button
- Style: Primary, outline
- Position: Top-right navbar
- Text: "Connect Wallet"
- Click action: Opens WalletSelectModal
```

**Copy Text:**
- Button: "Connect Wallet"
- Hover tooltip: "Connect your wallet to participate"

#### AFTER Connect (authenticated state)

**Component:** `WalletBadge`

**Props:**
```tsx
interface WalletBadgeProps {
    walletAddress: string;
    walletType: 'evm' | 'solana';
    sessionState: 'authenticated';
    onClick: () => void; // Opens disconnect confirmation
}
```

**UI Display:**
```
[0x1234...5678] [EVM] badge
- Style: Pill shape, outlined
- Position: Replaces "Connect Wallet" button
- Text: Formatted wallet address (6 chars ... 4 chars)
- Badge: EVM or SOLANA
- Click action: Opens disconnect confirmation (placeholder)
```

**Copy Text:**
- Badge text: "0x1234...5678"
- Hover tooltip: "Click to disconnect"

---

### 2. User Profile Page

#### BEFORE Connect (guest state)

**Component:** `UserProfilePage`

**UI Display:**

| Section | Content |
|---------|---------|
| User Identity | "Not Connected" wallet address |
| Wallet Type | "N/A" badge |
| Session Badge | "Guest" (gray/neutral) |
| Activity Summary | All zeros (0 participations, 0 contributed, etc.) |
| Participation History | "No participation history" |

**Copy Text:**
- Wallet Address: "Not Connected"
- Wallet Type: "N/A"
- Session Badge: "Guest"
- Activity Summary: 0 / 0 / 0 / 0
- History: "No participation history"

**Placeholder UI:**
```tsx
<div className="text-center py-8">
  <p className="text-gray-500 mb-4">Connect your wallet to view your profile</p>
  <ConnectWalletButton />
</div>
```

#### AFTER Connect (authenticated state)

**Component:** `UserProfilePage`

**UI Display:**

| Section | Content |
|---------|---------|
| User Identity | Formatted wallet address from mock data |
| Wallet Type | "EVM" or "SOLANA" badge |
| Session Badge | "Authenticated" (green/success) |
| Activity Summary | Mock data from user.mock.json |
| Participation History | List from user.mock.json |

**Copy Text:**
- Wallet Address: "0x1234...5678" or "SoLabc...6789"
- Wallet Type: "EVM" or "SOLANA"
- Session Badge: "Authenticated"
- Activity Summary: 3 / 12.5 / 250000 / 0 (from mock data)
- History: [List of participations from mock]

**No UI Change:** Same layout, only data changes from mock

---

### 3. Referral Page

#### BEFORE Connect (guest state)

**Component:** `ReferralPage`

**UI Display:**

| Section | Content |
|---------|---------|
| Referral Code | "Connect wallet to view" |
| Referral Link | "Connect wallet to view" |
| Stats | All zeros or "Locked" |
| Copy Buttons | Disabled |

**Copy Text:**
- Referral Code: "Connect wallet to view"
- Referral Link: "Connect wallet to view"
- Total Referrals: "0"
- Active Referrals: "0"
- Pending Rewards: "Locked"
- Claimed Rewards: "Locked"
- Referred Users: "Connect wallet to view"

**Placeholder UI:**
```tsx
<div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
  <p className="text-sm text-yellow-800">
    <strong>Connect Wallet:</strong> Connect your wallet to view your referral program.
  </p>
</div>
```

#### AFTER Connect (authenticated state)

**Component:** `ReferralPage`

**UI Display:**

| Section | Content |
|---------|---------|
| Referral Code | "SELSIPADS2025" (from inline mock) |
| Referral Link | "https://selsipads.io?ref=SELSIPADS2025" |
| Stats | From inline mock data |
| Copy Buttons | Enabled (console.log only) |

**Copy Text:**
- Referral Code: "SELSIPADS2025"
- Referral Link: "https://selsipads.io?ref=SELSIPADS2025"
- Total Referrals: "12"
- Active Referrals: "8"
- Pending Rewards: "0"
- Claimed Rewards: "0"
- Referred Users: [List from mock]

**No UI Change:** Same layout, only data changes from mock

---

### 4. XP & Tier Page

#### BEFORE Connect (guest state)

**Component:** `XpTierPage`

**UI Display:**

| Section | Content |
|---------|---------|
| Total XP | "Connect wallet to view" |
| Current Tier | "N/A" |
| Level | "0" |
| Progress | "Connect wallet to view" |
| Tier Benefits | "Connect wallet to unlock" |
| Tier Table | All tiers shown as "Locked" |

**Copy Text:**
- Total XP: "Connect wallet to view"
- Current Tier: "N/A"
- Level: "0"
- Progress to Next Tier: "Connect wallet to view"
- XP Needed: "Connect wallet to view"
- Benefits: "Connect wallet to unlock"
- Table Status: "Locked" for all tiers

**Placeholder UI:**
```tsx
<div className="text-center py-8">
  <p className="text-gray-500 mb-4">Connect your wallet to view your XP & Tier</p>
  <ConnectWalletButton />
</div>
```

#### AFTER Connect (authenticated state)

**Component:** `XpTierPage`

**UI Display:**

| Section | Content |
|---------|---------|
| Total XP | "0" (from inline mock) |
| Current Tier | "Bronze" (from inline mock) |
| Level | "1" |
| Progress | "0%" (from inline mock) |
| Tier Benefits | Bronze benefits list |
| Tier Table | Bronze unlocked, others locked |

**Copy Text:**
- Total XP: "0"
- Current Tier: "Bronze"
- Level: "1"
- Progress to Next Tier: "0%"
- XP Needed: "0"
- Benefits: [Bronze benefits from mock]
- Table Status: Bronze "Unlocked", others "Locked"

**No UI Change:** Same layout, only data changes from mock

---

### 5. Reward Preview Page

#### BEFORE Connect (guest state)

**Component:** `RewardPreviewPage`

**UI Display:**

| Section | Content |
|---------|---------|
| Eligibility | "Ineligible - Connect wallet" |
| Total Rewards | "Connect wallet to view" |
| Claimable | "Locked" |
| Claimed | "Locked" |
| Pending | "Locked" |
| Breakdown | All categories "Connect wallet to view" |
| Recent Transactions | "No transactions" |

**Copy Text:**
- Eligibility: "Ineligible - Connect wallet"
- Total Rewards: "Connect wallet to view"
- Claimable: "Locked"
- Claimed: "Locked"
- Pending: "Locked"
- Breakdown Categories: "Connect wallet to view"
- Transactions: "No transactions"

**Placeholder UI:**
```tsx
<div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
  <p className="text-sm text-yellow-800">
    <strong>Connect Wallet:</strong> Connect your wallet to view your rewards.
  </p>
</div>
```

#### AFTER Connect (authenticated state)

**Component:** `RewardPreviewPage`

**UI Display:**

| Section | Content |
|---------|---------|
| Eligibility | "Ineligible" (from inline mock) |
| Total Rewards | "0" (from inline mock) |
| Claimable | "0" (from inline mock) |
| Claimed | "0" (from inline mock) |
| Pending | "0" (from inline mock) |
| Breakdown | All categories from inline mock |
| Recent Transactions | [List from mock] |

**Copy Text:**
- Eligibility: "Ineligible"
- Total Rewards: "0"
- Claimable: "0"
- Claimed: "0"
- Pending: "0"
- Breakdown Categories: [From mock data]
- Transactions: [From mock data]

**No UI Change:** Same layout, only data changes from mock

---

## Placeholder Components (SPEC ONLY)

### 1. ConnectWalletButton

**Purpose:** Open wallet selection modal

**Props:**
```tsx
interface ConnectWalletButtonProps {
    sessionState: 'guest' | 'wallet_connected' | 'authenticated';
    onClick: () => void;
    variant?: 'primary' | 'outline';
    size?: 'sm' | 'md' | 'lg';
}
```

**UI Behavior:**
- Always shows "Connect Wallet" text
- Click triggers `onClick` (console.log only)
- No actual wallet connection

**Copy Text:**
- Default: "Connect Wallet"

---

### 2. WalletSelectModal

**Purpose:** Display wallet options (visual only)

**Props:**
```tsx
interface WalletSelectModalProps {
    isOpen: boolean;
    onClose: () => void;
    onWalletSelect: (wallet: 'metamask' | 'phantom' | 'walletconnect') => void;
}
```

**UI Content:**
- Modal title: "Connect Wallet"
- List of wallet options:
  - MetaMask (EVM)
  - Phantom (Solana)
  - WalletConnect (Multi-chain)

**Copy Text:**
- Title: "Connect Wallet"
- Subtitle: "Select your preferred wallet"
- Option 1: "MetaMask"
- Option 2: "Phantom"
- Option 3: "WalletConnect"
- Footer: "Don't have a wallet? Get started"

**UI Behavior:**
- Visual display only
- Click on wallet option triggers `onWalletSelect` (console.log only)
- No actual SDK connection

---

### 3. WalletBadge

**Purpose:** Display connected wallet in navbar

**Props:**
```tsx
interface WalletBadgeProps {
    walletAddress: string;
    walletType: 'evm' | 'solana';
    onClick: () => void;
}
```

**UI Content:**
- Formatted wallet address (6 chars ... 4 chars)
- Wallet type badge (EVM/SOLANA)
- Click triggers disconnect confirmation (placeholder)

**Copy Text:**
- Address: "0x1234...5678" or "SoLabc...6789"
- Badge: "EVM" or "SOLANA"

**UI Behavior:**
- Click triggers `onClick` (console.log only)
- No actual disconnect

---

## Data Refresh Logic (CONCEPTUAL ONLY)

### How Data Refreshes After Connect

**NOTE:** This is CONCEPTUAL explanation only. No implementation.

```
User clicks "Connect Wallet"
  ↓
WalletSelectModal opens
  ↓
User selects wallet
  ↓
UI shows loading placeholder (2 seconds)
  ↓
sessionState updates: "guest" → "authenticated"
  ↓
walletAddress set from mock user data
  ↓
All components re-render with new sessionState
  ↓
Pages read mock data based on authenticated state
  ↓
UI displays updated content (same layout, different data)
```

### Data Sources After Connect

| Page | Data Source (Authenticated) |
|------|---------------------------|
| User Profile | user.mock.json[0] (authenticated user) |
| Referral | Inline mock data |
| XP & Tier | Inline mock data |
| Rewards | Inline mock data |

---

## UI Text Messages Summary

### Pre-Connect Messages

| Page | Message |
|------|---------|
| Navbar | "Connect Wallet" |
| Profile | "Not Connected", "N/A", "Guest", "No participation history" |
| Referral | "Connect wallet to view", "Locked" |
| XP & Tier | "Connect wallet to view", "N/A", "Locked" |
| Rewards | "Ineligible - Connect wallet", "Locked" |

### Post-Connect Messages

| Page | Message |
|------|---------|
| Navbar | "0x1234...5678", "EVM" |
| Profile | "0x1234...5678", "EVM", "Authenticated", mock data values |
| Referral | "SELSIPADS2025", mock stats, mock users |
| XP & Tier | "Bronze", "0 XP", mock benefits, "Unlocked" (Bronze) |
| Rewards | "Ineligible", "0", mock breakdown, mock transactions |

---

## State Transition Table

| Current State | Action | Next State | UI Change |
|---------------|--------|------------|-----------|
| `guest` | User clicks "Connect Wallet" | `guest` (modal opens) | WalletSelectModal appears |
| `guest` | User selects wallet | `loading` (placeholder) | Loading overlay |
| `loading` | Success simulated | `authenticated` | All pages re-render with data |
| `authenticated` | User clicks wallet badge | `authenticated` (modal opens) | Disconnect confirmation (placeholder) |
| `authenticated` | User confirms disconnect | `guest` | All pages revert to guest state |

---

## Consistency Rules

1. **No UI Refactor:** All existing UI layouts remain identical
2. **Data-Only Changes:** Only mock data values change, not structure
3. **Consistent Copy:** Same "Connect wallet" messaging across all pages
4. **Placeholder Actions:** All wallet actions are console.log only
5. **Session State Source of Truth:** All UI reads sessionState to determine display

---

## Implementation Notes (FOR FUTURE)

**This spec is for UI mapping only. Future implementation will need:**

1. Wallet SDK integration (MetaMask, Phantom, etc.)
2. Signature verification
3. API authentication
4. Real backend data fetching
5. Smart contract interaction

**This spec does NOT cover any of these.**

---

**Status:** ✅ Wallet Connect UI Mapping Specification Complete  
**Type:** Design Spec (No Code Implementation)  
**Compliance:** ✅ 100% aligned with UI-ONLY, NO-IMPLEMENTATION constraints  
**Ready for:** Future wallet integration when backend is available
