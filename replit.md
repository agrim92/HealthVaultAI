# Private Health Vault

## Overview

Private Health Vault is a secure, privacy-first health data management platform that enables users to store, encrypt, and share their medical records. Built on blockchain technology (Solana) with end-to-end encryption, the application provides military-grade security for sensitive health information while allowing AI-powered analytics on encrypted data through Arcium's Multi-Party Computation (MPC) technology.

The platform combines client-side encryption with wallet-based authentication to ensure that users maintain complete control over their health data. Records are encrypted before upload, stored securely in cloud object storage, and can be selectively shared with healthcare providers through time-limited, permission-based access controls.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

**October 10, 2025 - Phantom Wallet Integration**
- Implemented direct Phantom wallet integration using window.phantom.solana API
- Created PhantomWalletProvider context for centralized wallet state management
- Replaced Solana wallet adapter with simpler direct Phantom integration
- Added session restoration (checks phantom.isConnected on mount)
- Implemented account change event listeners
- Fixed navigation flow to await wallet connection before redirecting
- Successfully tested end-to-end wallet connection, navigation, and disconnect flow

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript and Vite for build tooling

**UI Component System**: Radix UI primitives with shadcn/ui components, styled using Tailwind CSS with a custom design system based on Material Design principles adapted for healthcare applications

**State Management**: 
- TanStack Query (React Query) for server state management and API data fetching
- Local React state for UI interactions
- PhantomWalletProvider context for shared Phantom wallet state across the application

**Routing**: Wouter for lightweight client-side routing

**Design Philosophy**: The application follows a "medical-grade trust" design approach with clear visual hierarchy, professional aesthetics, and transparent security indicators. The color system uses medical blue tones for trust, green for encrypted/verified states, and red for sensitive actions.

### Backend Architecture

**Runtime**: Node.js with Express framework

**API Structure**: RESTful API with the following key endpoints:
- `/api/health-records/upload` - Generate presigned URLs for secure file uploads
- `/api/health-records` - CRUD operations for health record metadata
- `/api/health-records/share` - Manage shared access permissions

**Development Mode**: Vite middleware integration for hot module replacement during development

**Request Handling**: Custom logging middleware for API request tracking and debugging

### Data Storage Solutions

**Object Storage**: Google Cloud Storage via `@google-cloud/storage` SDK
- Uses Replit's sidecar authentication pattern for credential management
- Implements custom Access Control Lists (ACL) for fine-grained permissions
- Supports wallet address-based access groups
- Presigned URLs for secure client-side file uploads

**In-Memory Storage** (Current Implementation): MemStorage class provides temporary data persistence using JavaScript Maps for:
- User accounts
- Health record metadata
- Shared access permissions

**Database Schema** (Prepared for PostgreSQL with Drizzle ORM):
- `users` table: User authentication data
- `health_records` table: Encrypted file metadata including encryption keys, IVs, and file URLs
- `shared_access` table: Permission grants with expiration timestamps

**Encryption Strategy**: AES-256-GCM encryption implemented in server-side crypto utilities:
- Client generates encryption keys
- Files encrypted before upload
- Encryption metadata (IV, auth tag, key) stored separately from file content
- Supports decryption only with proper key material

### Authentication and Authorization

**Wallet-Based Authentication**: Phantom wallet (Solana) integration for user authentication
- Direct integration with window.phantom.solana API
- PhantomWalletProvider (`client/src/components/PhantomWalletProvider.tsx`) manages wallet state globally
- Checks for existing connection on mount (phantom.isConnected) to restore sessions
- Listens for accountChanged events to handle wallet switches
- Wallet address passed via custom `x-wallet-address` header to API endpoints
- No traditional password or email authentication required

**Access Control**: Object-level ACL policies enforce:
- Owner permissions for all uploaded records
- Wallet address-based sharing with specific permissions (READ/WRITE)
- Public vs. private visibility settings
- Time-based access expiration

### External Dependencies

**Blockchain Integration** (Planned):
- **Solana**: Blockchain platform for wallet authentication and NFT/DID identity
- **Arcium**: Multi-Party Computation (MPC) network for AI analytics on encrypted data

**Cloud Services**:
- **Google Cloud Storage**: Object storage for encrypted health records
- **Replit Sidecar**: Authentication proxy for Google Cloud credentials

**Database** (Configured, not yet active):
- **Neon Database** (`@neondatabase/serverless`): Serverless PostgreSQL database
- **Drizzle ORM**: Type-safe database client with schema migration support

**UI Libraries**:
- **Radix UI**: Unstyled, accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library
- **React Hook Form**: Form state management with Zod validation
- **date-fns**: Date manipulation utilities

**Development Tools**:
- **TypeScript**: Type safety across full stack
- **Vite**: Fast build tool and development server
- **ESBuild**: JavaScript bundler for production builds
- **tsx**: TypeScript execution for development server