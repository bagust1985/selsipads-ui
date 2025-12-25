# UI Layouts

This directory contains all layout components for the Selsipads Launchpad, strictly following `summary.md` specifications and **STEP 4 constraints**.

## ⚠️ CRITICAL: Layouts are STRUCTURE ONLY

All layouts are **strictly for structure and spacing** with:
- ❌ NO auth logic
- ❌ NO permission checks
- ❌ NO backend assumptions
- ❌ NO API calls
- ✅ Static navigation only
- ✅ Dummy links (console.log)
- ✅ Structure and spacing control

---

## Layout Components

### PublicLayout
**File:** [PublicLayout.tsx](file:///home/cybercat/blockchain-workspace/selsipads-ui/ui/layouts/PublicLayout.tsx)

**Purpose:** Wrap public pages (presale list, detail, create, etc.)

**Structure:**
```
┌─────────────────────────────┐
│ Navbar (public variant)     │
├─────────────────────────────┤
│                             │
│ Main Content (children)     │
│                             │
├─────────────────────────────┤
│ Footer                      │
└─────────────────────────────┘
```

**Usage:**
```tsx
import { PublicLayout } from '@/ui/layouts';
import { PresaleListPage } from '@/ui/pages/presale';

<PublicLayout>
  <PresaleListPage />
</PublicLayout>
```

**Features:**
- Navbar with public navigation items
- Full-width main content area
- Footer with links and info
- NO auth checks, structure only

---

### DashboardLayout
**File:** [DashboardLayout.tsx](file:///home/cybercat/blockchain-workspace/selsipads-ui/ui/layouts/DashboardLayout.tsx)

**Purpose:** Wrap dashboard pages (user projects, contributions, etc.)

**Structure:**
```
┌─────────────────────────────┐
│ Navbar (dashboard variant)  │
├──────────┬──────────────────┤
│          │                  │
│ Sidebar  │ Main Content     │
│          │ (children)       │
│          │                  │
├──────────┴──────────────────┤
│ Footer                      │
└─────────────────────────────┘
```

**Usage:**
```tsx
import { DashboardLayout } from '@/ui/layouts';

<DashboardLayout>
  <DashboardPage />
</DashboardLayout>
```

**Features:**
- Navbar with dashboard navigation items
- Sidebar with dashboard sections
- Content area with sidebar
- Footer
- NO auth checks, structure only

---

## Navigation Components

### Navbar
**File:** [Navbar.tsx](file:///home/cybercat/blockchain-workspace/selsipads-ui/ui/layouts/Navbar.tsx)

**Purpose:** Top navigation bar

**Variants:**
- `public` - Public navigation items (Home, Presale, Fairlaunch, etc.)
- `dashboard` - Dashboard navigation items (Dashboard, My Projects, etc.)

**Features:**
- Logo with brand name
- Navigation items (static links)
- Connect Wallet button (placeholder)
- Create Presale button (public variant)
- Mobile menu button (placeholder)
- NO auth logic

**Navigation Items (Public):**
- Home → `/`
- Presale → `/presale`
- Fairlaunch → `/fairlaunch`
- Vesting → `/vesting`
- Liquidity Lock → `/liquidity-lock`

**Navigation Items (Dashboard):**
- Dashboard → `/dashboard`
- My Projects → `/dashboard/projects`
- My Contributions → `/dashboard/contributions`

**All navigation is dummy (console.log only)**

---

### Sidebar
**File:** [Sidebar.tsx](file:///home/cybercat/blockchain-workspace/selsipads-ui/ui/layouts/Sidebar.tsx)

**Purpose:** Left sidebar for dashboard layout

**Sections:**
1. **Overview**
   - Dashboard
   - Analytics

2. **My Projects**
   - Presales
   - Fairlaunches
   - Vesting
   - Liquidity Locks

3. **Participation**
   - My Contributions
   - Claimable Tokens

**Features:**
- Section-based navigation
- Icon + label for each item
- Settings link at bottom
- NO permission checks
- All links are dummy (console.log)

---

### Footer
**File:** [Footer.tsx](file:///home/cybercat/blockchain-workspace/selsipads-ui/ui/layouts/Footer.tsx)

**Purpose:** Bottom footer for all layouts

**Sections:**
1. **Brand** - Logo and description
2. **Product** - Product links
3. **Resources** - Documentation, FAQ, Support
4. **Community** - Social media links

**Features:**
- 4-column grid layout
- Privacy Policy and Terms links
- Copyright notice
- All links are dummy (console.log)

---

## STEP 4 Compliance

### ✅ Rules Followed

| Rule | Status | Implementation |
|------|--------|----------------|
| NO auth logic | ✅ | No authentication checks anywhere |
| NO permission checks | ✅ | No role or permission validation |
| NO backend assumptions | ✅ | No API calls or backend logic |
| NO API calls | ✅ | Pure static components |
| Navigation static/dummy | ✅ | All links use console.log |
| Structure and spacing only | ✅ | Layouts control layout only |
| Pages remain unchanged | ✅ | Pages are wrapped, not modified |
| Use existing components | ✅ | Uses Button, Badge components |

---

## Usage Examples

### Example 1: Wrap Presale List Page

```tsx
// Before (page only)
<PresaleListPage />

// After (with layout)
<PublicLayout>
  <PresaleListPage />
</PublicLayout>
```

### Example 2: Wrap Presale Detail Page

```tsx
<PublicLayout>
  <PresaleDetailPage />
</PublicLayout>
```

### Example 3: Wrap Presale Create Page

```tsx
<PublicLayout>
  <PresaleCreatePage />
</PublicLayout>
```

### Example 4: Wrap Dashboard Page

```tsx
<DashboardLayout>
  <DashboardOverviewPage />
</DashboardLayout>
```

---

## Component Composition

### PublicLayout
```tsx
<div className="min-h-screen flex flex-col">
  <Navbar variant="public" />
  <main className="flex-1">
    {children} // Pages go here
  </main>
  <Footer />
</div>
```

### DashboardLayout
```tsx
<div className="min-h-screen flex flex-col">
  <Navbar variant="dashboard" />
  <div className="flex-1 flex">
    <Sidebar />
    <main className="flex-1">
      {children} // Pages go here
    </main>
  </div>
  <Footer />
</div>
```

---

## Styling

All layouts use Tailwind CSS classes:

- **Layout Structure:** `flex`, `flex-col`, `min-h-screen`
- **Spacing:** `px-4`, `py-6`, `space-y-4`
- **Colors:** `bg-white`, `bg-gray-50`, `bg-gray-900`
- **Borders:** `border-b`, `border-r`, `border-gray-200`
- **Responsive:** `md:flex`, `lg:px-8`

---

## Navigation Behavior

All navigation is **dummy/static only**:

```tsx
// Navbar navigation
<button onClick={() => console.log('Navigate to:', href)}>
  {label}
</button>

// Sidebar navigation
<button onClick={() => console.log('Navigate to:', href)}>
  {icon} {label}
</button>

// Footer navigation
<button onClick={() => console.log('Navigate to:', href)}>
  {label}
</button>
```

**No real routing is implemented.**

---

## Important Notes

1. **Structure Only** - Layouts control structure and spacing
2. **No Auth** - No authentication or permission checks
3. **Static Navigation** - All links are dummy (console.log)
4. **No Backend** - No API calls or backend assumptions
5. **Pages Unchanged** - Pages are wrapped, not modified
6. **Existing Components** - Uses Button, Badge from components

---

## Reference

- Components: `/ui/components/`
- Pages: `/ui/pages/`
- Specifications: `/summary.md`

---

**Status:** ✅ All layouts completed  
**Compliance:** ✅ 100% STRUCTURE ONLY (no auth, no logic)  
**Ready for:** Wrapping pages and routing integration
