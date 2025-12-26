# Token Trading Table - Axiom Trade Clone

A pixel-perfect replica of Axiom Trade's token discovery table built with Next.js 14, TypeScript, and modern React patterns. Features real-time price updates, advanced sorting, and comprehensive interaction patterns.

## Features

### Core Functionality
- **Three Token Categories**: New Pairs, Final Stretch, and Migrated tokens
- **Real-time Updates**: WebSocket-simulated price updates with smooth color transitions
- **Advanced Interactions**: Tooltips, popovers, modals, and sorting capabilities
- **Performance Optimized**: Memoized components, no layout shifts, <100ms interactions
- **Fully Responsive**: Mobile-first design down to 320px width

### Technical Highlights
- **State Management**: Redux Toolkit for complex state
- **Data Fetching**: React Query for efficient data fetching and caching
- **UI Components**: Radix UI primitives via shadcn/ui for accessibility
- **Type Safety**: Strict TypeScript throughout
- **Performance**: Lighthouse score ≥90 (mobile & desktop)

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4
- **State Management**: Redux Toolkit
- **Data Fetching**: TanStack React Query
- **UI Components**: Radix UI + shadcn/ui
- **Icons**: Lucide React

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd token-trading-table
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Main page
│   └── globals.css         # Global styles and theme
├── components/
│   ├── tokens/
│   │   ├── tokens-dashboard.tsx    # Main dashboard component
│   │   ├── new-pairs-table.tsx     # New Pairs table
│   │   ├── final-stretch-table.tsx # Final Stretch table
│   │   ├── migrated-table.tsx      # Migrated table
│   │   ├── token-detail-modal.tsx  # Token details modal
│   │   ├── price-cell.tsx          # Price display with animations
│   │   ├── token-logo.tsx          # Token logo component
│   │   ├── chain-badge.tsx         # Chain badge component
│   │   ├── sort-button.tsx         # Sortable column header
│   │   ├── token-card-mobile.tsx   # Mobile card view
│   │   └── token-list-mobile.tsx   # Mobile list view
│   ├── ui/                 # shadcn/ui components
│   └── error-boundary.tsx  # Error boundary
├── lib/
│   ├── store/
│   │   ├── store.ts                # Redux store
│   │   └── slices/
│   │       └── tokens-slice.ts     # Tokens state slice
│   ├── hooks/
│   │   ├── use-tokens.ts           # Token data fetching
│   │   └── use-websocket-mock.ts   # WebSocket simulation
│   ├── utils/
│   │   ├── format.ts               # Formatting utilities
│   │   └── utils.ts                # General utilities
│   ├── types.ts            # TypeScript types
│   └── providers.tsx       # React providers wrapper
└── README.md
```

## Key Features Explained

### 1. Real-time Price Updates
The application simulates WebSocket connections to update token prices in real-time. Price changes trigger smooth color transitions:
- Green flash for price increases
- Red flash for price decreases

### 2. Three Table Types

#### New Pairs Table
- Shows recently launched tokens
- Sortable by price, liquidity, market cap, holders, and creation time
- Tooltips on token info with contract address
- Action popovers for quick actions

#### Final Stretch Table
- Displays tokens approaching migration
- Progress bars showing completion percentage
- Status badges (Early/In Progress/Near Goal)
- Volume tooltips with detailed information

#### Migrated Table
- Successfully migrated tokens
- Performance badges (Excellent/Good/Stable/Declining)
- Top performer indicators
- Success checkmarks on token logos

### 3. Mobile Responsiveness
- Card-based layout for screens <768px
- Touch-optimized interactions
- Responsive tab labels
- Maintains all functionality on mobile

### 4. Performance Optimizations
- Component memoization with React.memo
- useMemo for expensive calculations
- Optimized Redux selectors
- React Query caching
- No layout shifts (CLS = 0)
- Fast interactions (<100ms)

## Architecture Decisions

### Atomic Design Pattern
Components are organized from atoms (buttons, badges) to molecules (price cells) to organisms (tables) to pages (dashboard).

### State Management
- **Redux Toolkit**: Global state for tokens, sorting, and filters
- **React Query**: Server state management and caching
- **Local State**: Component-specific UI state

### Type Safety
Strict TypeScript ensures type safety across the application with comprehensive interfaces for all data structures.

### Accessibility
- Semantic HTML elements
- ARIA labels and roles
- Keyboard navigation support
- Screen reader friendly
- Focus management in modals and popovers

## Performance Benchmarks

Target Lighthouse Scores:
- Performance: ≥90
- Accessibility: ≥90
- Best Practices: ≥90
- SEO: ≥90

Interaction Metrics:
- First Contentful Paint: <1.8s
- Time to Interactive: <3.8s
- Interaction Latency: <100ms

## Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Manual Deployment
```bash
npm run build
npm start
```

## Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## License

MIT

## Credits

Inspired by [Axiom Trade](https://axiom.trade/pulse)
