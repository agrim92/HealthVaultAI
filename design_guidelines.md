# Private Health Vault - Design Guidelines

## Design Approach: Healthcare Utility System

**Selected Framework**: Material Design foundation with healthcare-specific adaptations, drawing inspiration from Apple Health's clarity and Stripe's trust-building patterns.

**Core Principle**: Medical-grade trust through professional design, clear information hierarchy, and transparent security indicators.

---

## Color System

### Primary Palette
- **Primary Blue**: 210 85% 45% (Medical trust, security)
- **Primary Dark**: 210 90% 25% (Headers, key actions)
- **Success Green**: 145 65% 45% (Encrypted status, verified data)
- **Alert Red**: 0 75% 55% (Sensitive actions, warnings)

### Neutrals & Backgrounds
- **Background Light**: 210 20% 98%
- **Background Dark**: 215 25% 12%
- **Card/Surface Light**: 0 0% 100%
- **Card/Surface Dark**: 215 20% 16%
- **Border Light**: 210 15% 88%
- **Border Dark**: 215 15% 25%

### Accent (Use Sparingly)
- **Blockchain Purple**: 260 60% 55% (Web3 features, NFT identity)
- **Insight Teal**: 180 55% 50% (AI analytics indicators)

---

## Typography

**Primary Font**: Inter (Google Fonts) - Clean, medical-grade legibility
**Mono Font**: JetBrains Mono - For encryption keys, hashes, wallet addresses

### Scale
- **Display**: text-5xl to text-6xl, font-bold (Landing hero)
- **H1**: text-4xl, font-bold (Dashboard headers)
- **H2**: text-3xl, font-semibold (Section titles)
- **H3**: text-2xl, font-semibold (Card headers)
- **Body**: text-base, font-normal (Primary content)
- **Caption**: text-sm, font-medium (Metadata, timestamps)
- **Mono**: text-xs to text-sm (Technical data)

---

## Layout System

**Spacing Scale**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 24
- Micro spacing: p-2, gap-2 (tight elements)
- Component spacing: p-4, p-6 (cards, inputs)
- Section spacing: py-12, py-16, py-24 (page sections)
- Container: max-w-7xl for landing, max-w-6xl for dashboard

**Grid System**:
- Landing: 2-3 columns (md:grid-cols-2, lg:grid-cols-3)
- Dashboard: Flexible cards with grid-cols-1, md:grid-cols-2, xl:grid-cols-3

---

## Component Library

### Navigation
- **Top Bar**: Fixed header with logo, wallet connection status, user profile
- **Sidebar** (Dashboard): Collapsible nav with icons - Records, Analytics, Sharing, Settings
- **Breadcrumbs**: Show data hierarchy and encryption levels

### Data Display
- **Health Record Cards**: Clean white/dark cards with encryption status badge (green lock icon)
- **Metric Widgets**: Large numbers with trend indicators, sparkline charts
- **Timeline View**: Chronological health events with visual connection lines
- **Permission Matrix**: Grid showing who has access to what data with toggle controls

### Input & Upload
- **File Upload Zone**: Drag-drop area with encryption indicator, progress bars showing encryption status
- **Form Fields**: Rounded inputs (rounded-lg) with clear labels and validation states
- **Date Pickers**: Medical context (appointment dates, prescription refills)
- **Multi-select**: For choosing data categories to share

### Trust & Security Elements
- **Encryption Badge**: Pill-shaped indicator (bg-green-100 dark:bg-green-900, text-green-700 dark:text-green-300)
- **Compute Status**: Shows Arcium processing with animated dots
- **Wallet Indicator**: Solana address (truncated) with verified checkmark
- **Audit Trail**: Compact list showing all data access events

### Modals & Overlays
- **Share Dialog**: Multi-step modal for granting permissions (select data → choose recipient → set duration → confirm)
- **Encryption Details**: Technical overlay showing encryption method, key info
- **Connect Wallet**: Standard Web3 connection flow with provider options

---

## Landing Page Structure

### Hero Section (h-screen max-h-[800px])
- **Layout**: Two-column (60/40 split on desktop)
- **Left**: Bold headline "Your Health Data, Fully Encrypted, Always Yours" + subtitle + dual CTAs (primary "Create Vault", secondary "Learn How It Works")
- **Right**: Isometric illustration of encrypted vault or animated lock/shield visual
- **Background**: Subtle gradient from primary blue to deeper blue

### Features Grid (py-24)
- 3-column grid showcasing: End-to-End Encryption, AI Analytics on Encrypted Data, Permissioned Sharing
- Each card: Icon (rounded-xl bg-primary/10), title, description, "Learn more" link

### How It Works (py-24, bg-muted)
- 4-step horizontal flow with connecting lines
- Steps: Upload → Encrypt → Analyze → Share
- Each step: Number badge, illustration, concise explanation

### Security Trust Section (py-24)
- **Left**: Technical specs (Arcium compute, Solana blockchain, encryption standards)
- **Right**: Visual representation of encryption flow diagram

### CTA Section (py-24)
- Centered, bold call-to-action with wallet connection preview
- Secondary info: "No signup needed, connect your Solana wallet to start"

---

## Dashboard Layout

### Main View
- **Header**: Vault name, total encrypted records, last sync time
- **Quick Stats**: 4-metric row (Total Records, Shared Items, Pending Requests, Storage Used)
- **Recent Records**: Card grid with thumbnail, title, date, encryption status
- **Activity Feed**: Right sidebar showing recent access, shares, computations

### Record Detail View
- **Top**: Record title, upload date, file type, encryption details toggle
- **Content**: Decrypted view (requires authentication) or encrypted placeholder
- **Actions Bar**: Download, Share, Delete with confirmation
- **Metadata Panel**: Tags, categories, related records

### Analytics Dashboard
- **Charts**: Line graphs for health trends (use Chart.js or Recharts)
- **Privacy Notice**: Banner showing "Computed on encrypted data via Arcium"
- **Insights Cards**: AI-generated summaries with confidence scores

---

## Images

**Landing Hero**: High-quality illustration of a digital vault with glowing lock/shield, holographic health data symbols floating around it. Style: Modern 3D isometric with blue-purple gradient lighting.

**Features Section**: Custom icons for each feature - use Heroicons for base, customize with brand colors:
- Encryption: Lock with circuit pattern
- Analytics: Brain with data nodes
- Sharing: Connected users with permission locks

**How It Works Flow**: Simple line illustrations showing data transformation at each step, using brand color scheme.

**No generic stock photos** - use technical illustrations and UI mockups instead.

---

## Animations (Minimal)

- **Encryption Status**: Subtle pulse on green lock icon when processing
- **Upload Progress**: Smooth progress bar fill with percentage
- **Hover States**: Subtle lift (translate-y-1) on cards
- **Loading**: Spinning lock icon for Arcium compute operations