# UI Components

This directory contains all reusable UI components for the Selsipads Launchpad, strictly following the specifications in `summary.md`.

## Component Philosophy

All components follow these **ABSOLUTE RULES**:

1. **Stateless or Props-Driven Only** - Components receive data via props
2. **Read-Only Toward UI State** - No state mutations
3. **Deterministic** - Same input = Same output
4. **No Business Logic** - Only visual rendering
5. **No API Calls** - UI ONLY — MOCK
6. **No Backend Assumptions** - No blockchain interactions

## Component Categories

### Base Components

#### `Button.tsx`
Visual button component with variants and sizes.

**Props:**
- `variant`: `primary` | `secondary` | `outline` | `ghost` | `danger`
- `size`: `sm` | `md` | `lg`
- `isLoading`: boolean
- `isDisabled`: boolean
- `fullWidth`: boolean

**Example:**
```tsx
<Button variant="primary" size="md" onClick={handleClick}>
  Click Me
</Button>
```

#### `Badge.tsx`
Visual badge component for displaying status/labels.

**Props:**
- `variant`: `default` | `success` | `warning` | `danger` | `info` | `neutral`
- `size`: `sm` | `md` | `lg`
- `icon`: React.ReactNode

**Example:**
```tsx
<Badge variant="success" size="md">
  Active
</Badge>
```

#### `Modal.tsx`
Visual modal overlay component.

**Props:**
- `isOpen`: boolean
- `onClose`: () => void
- `title`: string
- `size`: `sm` | `md` | `lg` | `xl` | `full`
- `footer`: React.ReactNode
- `showCloseButton`: boolean

**Example:**
```tsx
<Modal isOpen={isOpen} onClose={handleClose} title="Confirm Action">
  <p>Are you sure?</p>
</Modal>
```

#### `Card.tsx`
Visual card container component.

**Props:**
- `variant`: `default` | `bordered` | `elevated`
- `header`: React.ReactNode
- `footer`: React.ReactNode
- `onClick`: () => void

**Example:**
```tsx
<Card variant="elevated" header={<h3>Title</h3>}>
  <p>Content</p>
</Card>
```

#### `Input.tsx`
Visual input field component.

**Props:**
- `variant`: `default` | `error` | `success`
- `size`: `sm` | `md` | `lg`
- `label`: string
- `helperText`: string
- `errorText`: string
- `leftIcon`: React.ReactNode
- `rightIcon`: React.ReactNode

**Example:**
```tsx
<Input
  label="Amount"
  placeholder="Enter amount"
  errorText={error}
/>
```

#### `Tabs.tsx`
Visual tabs component for navigation.

**Props:**
- `tabs`: Tab[]
- `activeTab`: string
- `onTabChange`: (tabId: string) => void
- `variant`: `default` | `pills`

**Example:**
```tsx
<Tabs
  tabs={[
    { id: 'presale', label: 'Presale' },
    { id: 'fairlaunch', label: 'Fairlaunch' }
  ]}
  activeTab={activeTab}
  onTabChange={setActiveTab}
/>
```

#### `Tooltip.tsx`
Visual tooltip component.

**Props:**
- `content`: React.ReactNode
- `position`: `top` | `bottom` | `left` | `right`

**Example:**
```tsx
<Tooltip content="Click to contribute" position="top">
  <Button>Contribute</Button>
</Tooltip>
```

### Progress & Stepper

#### `ProgressBar.tsx`
Visual progress bar for displaying completion percentage.

**Props:**
- `percentage`: number (0-100)
- `variant`: `default` | `success` | `warning` | `danger`
- `size`: `sm` | `md` | `lg`
- `showLabel`: boolean
- `label`: string

**Example:**
```tsx
<ProgressBar
  percentage={75.5}
  variant="success"
  showLabel
  label="Presale Progress"
/>
```

#### `Stepper.tsx`
Visual stepper for displaying multi-step processes.

**Props:**
- `steps`: Step[]
- `orientation`: `horizontal` | `vertical`

**Step Interface:**
```tsx
{
  id: string;
  label: string;
  description?: string;
  status: 'completed' | 'current' | 'upcoming' | 'error';
}
```

**Example:**
```tsx
<Stepper
  orientation="horizontal"
  steps={[
    { id: '1', label: 'Configure', status: 'completed' },
    { id: '2', label: 'Validate', status: 'current' },
    { id: '3', label: 'Publish', status: 'upcoming' }
  ]}
/>
```

### Specialized Components

#### `StatusBadge.tsx`
Displays lifecycle state as a visual badge.

**Props:**
- `state`: LifecycleState (from state definitions)

**Example:**
```tsx
<StatusBadge state={presale.state} />
```

**Mapping:**
- `live`, `active`, `operational` → Success (green)
- `upcoming`, `published`, `ready` → Info (blue)
- `ended`, `archived`, `filled` → Neutral (gray)
- `draft`, `configuring`, `validating` → Warning (yellow)
- `paused`, `restricted`, `banned` → Danger (red)

#### `ActionButton.tsx`
Button that respects action rules from `summary.md`.

**CRITICAL:** Uses `canPerformAction()` for enable/disable logic.

**Props:**
- `actionContext`: ActionContext
- `disabledMessage`: string
- All Button props

**Example:**
```tsx
<ActionButton
  actionContext={{
    systemState: 'operational',
    sessionState: 'authenticated',
    moduleStateAllows: canContributeToPresale(presale.state)
  }}
  disabledMessage="Connect wallet to contribute"
  variant="primary"
>
  Contribute
</ActionButton>
```

#### `CountdownTimer.tsx`
Mock countdown timer for UI display.

**TIME RULE:** Uses mock utilities only. Never calculates real blockchain time.

**Props:**
- `targetDate`: Date
- `variant`: `default` | `compact` | `detailed`
- `onExpire`: () => void

**Example:**
```tsx
<CountdownTimer
  targetDate={presale.config.endTime}
  variant="detailed"
  onExpire={handleExpire}
/>
```

### Overlays

#### `ErrorOverlay.tsx`
Error overlay component (NOT a lifecycle state).

**Based on:** `summary.md - ERROR HANDLING`

**Props:**
- `error`: ErrorState
- `onDismiss`: () => void
- `onAction`: () => void

**Example:**
```tsx
<ErrorOverlay
  error={{
    id: '1',
    severity: 'error',
    title: 'Transaction Failed',
    message: 'Please try again',
    dismissible: true
  }}
  onDismiss={handleDismiss}
/>
```

#### `LoadingOverlay.tsx`
Visual loading overlay.

**Props:**
- `isLoading`: boolean
- `message`: string
- `fullScreen`: boolean

**Example:**
```tsx
<LoadingOverlay
  isLoading={isLoading}
  message="Processing transaction..."
/>
```

## Usage Guidelines

### 1. Component Composition

Components are designed to be composed together:

```tsx
<Card variant="elevated">
  <StatusBadge state={presale.state} />
  <h3>{presale.config.tokenName}</h3>
  <ProgressBar percentage={presale.progress.percentage} />
  <CountdownTimer targetDate={presale.config.endTime} />
  <ActionButton
    actionContext={actionContext}
    variant="primary"
  >
    Contribute
  </ActionButton>
</Card>
```

### 2. Action Rule Compliance

**ALWAYS** use `ActionButton` for CTAs that require state validation:

```tsx
import { canPerformAction, canContributeToPresale } from '@/ui/states';

const actionContext = {
  systemState: 'operational',
  sessionState: 'authenticated',
  moduleStateAllows: canContributeToPresale(presale.state)
};

<ActionButton actionContext={actionContext}>
  Contribute
</ActionButton>
```

### 3. Time Display

**ALWAYS** use `CountdownTimer` for time-based displays:

```tsx
// ✅ CORRECT
<CountdownTimer targetDate={presale.config.endTime} />

// ❌ WRONG - Never calculate time manually
const remaining = presale.config.endTime - Date.now();
```

### 4. Error Display

Errors are overlays, NOT state changes:

```tsx
// ✅ CORRECT
<ErrorOverlay error={error} onDismiss={clearError} />

// ❌ WRONG - Don't change lifecycle state for errors
presale.state = 'error'; // This violates state machine
```

## Styling

All components use Tailwind CSS classes. The design follows modern web standards:

- **Colors:** Curated palettes (blue, green, yellow, red, gray)
- **Spacing:** Consistent padding and margins
- **Transitions:** Smooth animations for better UX
- **Responsive:** Mobile-first approach

## Testing Components

Components are deterministic and can be tested with simple props:

```tsx
// Same props = Same output
<StatusBadge state="live" /> // Always renders green "Live" badge
<ProgressBar percentage={50} /> // Always renders 50% filled bar
```

## Important Notes

1. **No State Management** - Components don't manage global state
2. **No Side Effects** - Components don't trigger API calls or blockchain interactions
3. **No Routing** - Components don't handle navigation
4. **Props Only** - All data comes from props
5. **Visual Only** - Components only render, they don't compute

## Reference

All components comply with:
- `/summary.md` - UI/UX specifications
- `/ui/states/` - State definitions
- Step 2 constraints - Component-only development

---

**Status:** ✅ All components completed and ready for page integration  
**Next Step:** Build pages that compose these components
