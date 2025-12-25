# Selsipads UI - Multichain Launchpad

Multichain launchpad platform for token presales and fairlaunches built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
selsipads-ui/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── globals.css        # Global styles
│   └── presale/           # Presale routes
│       ├── page.tsx       # Presale list
│       ├── [id]/page.tsx  # Presale detail
│       └── create/page.tsx # Create presale
├── ui/                     # UI Components & Logic
│   ├── components/        # Reusable components (15)
│   ├── layouts/           # Layout components
│   ├── pages/             # Page components
│   ├── states/            # State definitions
│   ├── mocks/             # Mock data (JSON)
│   ├── types/             # TypeScript types
│   └── utils/             # Utility functions
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## 🎨 Features

- ✅ **15 Reusable Components** - Button, Card, Input, Modal, Tabs, etc.
- ✅ **State Management** - TypeScript state definitions
- ✅ **Mock Data** - JSON mock data for development
- ✅ **Layouts** - PublicLayout and DashboardLayout
- ✅ **Routing** - Next.js App Router
- ✅ **TypeScript** - Full type safety
- ✅ **Tailwind CSS** - Utility-first styling

## 📄 Available Routes

- `/` - Home page
- `/presale` - Presale list
- `/presale/[id]` - Presale detail
- `/presale/create` - Create presale

## 🛠️ Development

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 📚 Documentation

- Components: `/ui/components/README.md`
- Layouts: `/ui/layouts/README.md`
- Pages: `/ui/pages/presale/README.md`
- States: `/ui/states/README.md`

## ⚠️ Important Notes

- **UI ONLY**: This is a UI-only implementation with mock data
- **No Backend**: No API calls or blockchain integration yet
- **No Wallet**: Wallet integration not implemented
- **No Auth**: Authentication not implemented

## 🚧 Next Steps

1. Add global state management (Zustand/Redux)
2. Integrate wallet providers (Solana, EVM)
3. Connect to backend API
4. Add smart contract integration
5. Implement authentication

## 📝 License

MIT
