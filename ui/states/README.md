# UI State Definitions

This directory contains all UI state definitions for the Selsipads Launchpad, strictly following the specifications in `summary.md`.

## Overview

The UI state architecture follows a **3-layer hierarchy** as defined in the specification:

1. **System State Layer** - Controls global system availability
2. **Session State Layer** - Controls user authentication and access
3. **Module State Layer** - Controls individual feature lifecycles

## State Files

### Core Layers

#### `system.state.ts`
- **States**: `booting`, `maintenance`, `degraded`, `operational`
- **Purpose**: Determines if the system allows any user interactions
- **Rule**: Only `operational` state allows UI actions

#### `session.state.ts`
- **States**: `guest`, `wallet_connected`, `authenticated`, `restricted`, `banned`
- **Purpose**: Determines user authentication level
- **Rule**: Only `authenticated` state allows full interactions

### Module States

#### `presale.state.ts`
- **Lifecycle**: `idle` → `draft` → `configuring` → `validating` → `ready` → `published` → `upcoming` → `live` → `filled|ended` → `archived`
- **Sub-mode**: `claimable` (UI flag, not a state)
- **Purpose**: Manages presale project lifecycle

#### `fairlaunch.state.ts`
- **Lifecycle**: `idle` → `draft` → `configuring` → `validating` → `ready` → `published` → `live` → `ended` → `archived`
- **Sub-mode**: `claimable` (UI flag, not a state)
- **Purpose**: Manages fairlaunch project lifecycle

#### `vesting.state.ts`
- **Lifecycle**: `idle` → `draft` → `configuring` → `validating` → `ready` → `published` → `active` → `paused` → `ended` → `archived`
- **Purpose**: Manages token vesting schedules

#### `liquidity-lock.state.ts`
- **Lifecycle**: `idle` → `draft` → `configuring` → `validating` → `ready` → `published` → `active` → `ended` → `archived`
- **Purpose**: Manages liquidity token locks

### Error Handling

#### `error.state.ts`
- **Purpose**: Error overlay UI (NOT a lifecycle state)
- **Rule**: Errors do NOT change the main state
- **Severities**: `info`, `warning`, `error`, `critical`

## Action Rules (CRITICAL)

Based on `summary.md - ACTION RULE (WAJIB)`, a UI button is ONLY active if:

```typescript
system_state === 'operational' &&
session_state === 'authenticated' &&
module_state_allows_action === true
```

This rule is enforced by the `canPerformAction()` function in `index.ts`.

## State Transition Rules

### STRICT RULES (from summary.md)

❌ **FORBIDDEN**:
- Skipping states in the lifecycle
- Creating new states not in the specification
- Interpreting states differently
- Making assumptions about backend/API/blockchain

✅ **ALLOWED**:
- Moving to the next valid state in sequence
- Using helper functions to determine state capabilities
- Using sub-mode flags (like `isClaimable`) for UI variations

## Mock Data

All states have corresponding mock data in `/ui/mocks/`:
- `presale.mock.json` - 5 presale examples in various states
- `fairlaunch.mock.json` - 5 fairlaunch examples in various states
- `vesting.mock.json` - 5 vesting schedules in various states
- `liquidity-lock.mock.json` - 6 liquidity locks in various states
- `user.mock.json` - 5 user profiles with different session states

## Usage Example

```typescript
import {
  SystemState,
  SessionState,
  PresaleState,
  canPerformAction,
  canContributeToPresale,
} from '@/ui/states';

// Check if user can contribute to a presale
const systemState: SystemState = 'operational';
const sessionState: SessionState = 'authenticated';
const presale: PresaleState = { /* ... */ state: 'live' };

const canContribute = canPerformAction({
  systemState,
  sessionState,
  moduleStateAllows: canContributeToPresale(presale.state),
});

if (canContribute) {
  // Show active contribute button
} else {
  // Show disabled contribute button
}
```

## Helper Functions

Each state file includes helper functions:

### System State
- `isSystemOperational(state)` - Check if system is operational

### Session State
- `isSessionAuthenticated(state)` - Check if user is authenticated
- `isSessionActive(state)` - Check if session allows any interaction

### Presale State
- `canContributeToPresale(state)` - Check if contributions are allowed
- `canClaimPresale(state, isClaimable)` - Check if claiming is allowed
- `isPresaleActive(state)` - Check if presale is active
- `getNextPresaleState(current)` - Get next valid state

### Fairlaunch State
- `canContributeToFairlaunch(state)` - Check if contributions are allowed
- `canClaimFairlaunch(state, isClaimable)` - Check if claiming is allowed
- `isFairlaunchActive(state)` - Check if fairlaunch is active
- `getNextFairlaunchState(current)` - Get next valid state

### Vesting State
- `canClaimVesting(state, nextReleaseTime)` - Check if vesting can be claimed
- `isVestingActive(state)` - Check if vesting is active
- `calculateVestedAmount(...)` - Calculate vested amount (mock)

### Liquidity Lock State
- `canUnlockLiquidity(state, unlockTime)` - Check if liquidity can be unlocked
- `isLiquidityLockActive(state)` - Check if lock is active
- `getRemainingLockTime(unlockTime)` - Get remaining lock time in days

## Important Notes

1. **UI-First Architecture**: All states are designed for UI-only operation with mock data
2. **No Backend Assumptions**: No API calls, blockchain interactions, or backend logic
3. **State Machine Compliance**: All state transitions must follow the defined flows
4. **Error Handling**: Errors are overlays, not state changes
5. **Action Validation**: Always use `canPerformAction()` for CTA activation

## Reference

All specifications are based on `/summary.md` - the single source of truth for UI/UX implementation.
