# 🏥 Private Health Vault

A secure, privacy-first health data management platform built on Solana blockchain with end-to-end encryption. Users maintain complete control over their medical records through wallet-based authentication and client-side encryption.

## 🌟 Features

### Core Capabilities
- **🔐 End-to-End Encryption** - AES-256-GCM encryption performed client-side before upload
- **👛 Phantom Wallet Authentication** - No passwords or email required - authenticate with your Solana wallet
- **☁️ Secure Cloud Storage** - Encrypted files stored in Google Cloud Storage with granular access controls
- **🤝 Selective Sharing** - Share encrypted records with healthcare providers using wallet addresses
- **🔒 Zero-Knowledge Architecture** - Encryption keys never leave your device
- **🧠 AI-Ready** - Designed for future integration with Arcium's Multi-Party Computation (MPC) for private analytics

### Security Features
- Client-side file encryption before upload
- Wallet address-based access control
- Time-limited sharing permissions
- Session restoration and account change detection
- No traditional authentication (no password database to breach)

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** - Fast build tooling
- **Tailwind CSS** + **shadcn/ui** - Modern component system
- **TanStack Query** - Server state management
- **Wouter** - Lightweight routing
- **Web Crypto API** - Client-side encryption

### Backend
- **Node.js** + **Express** - RESTful API
- **Drizzle ORM** - Type-safe database queries
- **Google Cloud Storage** - Object storage via Replit sidecar
- **In-memory storage** - Current implementation (PostgreSQL schema ready)

### Blockchain
- **Solana** - High-performance blockchain
- **Phantom Wallet** - Direct integration via `window.phantom.solana` API
- **@solana/web3.js** - Blockchain interaction library

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- [Phantom Wallet](https://phantom.app/) browser extension installed
- Replit account (for object storage) or Google Cloud Storage credentials

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/private-health-vault.git
   cd private-health-vault
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and configure:
   - `SESSION_SECRET` - Strong random string for session encryption
   - `DATABASE_URL` - PostgreSQL connection string (optional)
   - Object storage credentials (if not using Replit sidecar)

4. **Start the development server**
   ```bash
   npm run dev
   ```
   
   The app will be available at `http://localhost:5000`

5. **Connect Phantom Wallet**
   - Click "Connect Phantom" in the app
   - Approve the connection in your Phantom wallet
   - You're ready to upload encrypted health records!

## 🔒 Security Architecture

### Encryption Flow
1. **Client generates encryption key** - Random 256-bit AES-GCM key
2. **File encrypted locally** - Encryption happens in browser using Web Crypto API
3. **Encrypted file uploaded** - Presigned URL provides secure upload path
4. **Metadata stored separately** - Encryption key, IV, and auth tag stored with record metadata
5. **Decryption on-demand** - Files decrypted client-side when accessed

### Authentication Flow
1. **Wallet connection** - User connects Phantom wallet
2. **Session established** - Wallet address serves as user identifier
3. **API requests authenticated** - `x-wallet-address` header validates ownership
4. **Session persistence** - Connection state maintained across page navigation

### Access Control
- **Owner-only access** - Only the wallet that uploaded a file can access it by default
- **Granular sharing** - Share with specific wallet addresses
- **Time-based expiration** - Set expiration dates on shared access
- **Read/write permissions** - Fine-grained permission controls

## 📁 Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components (Landing, Dashboard)
│   │   ├── lib/           # Utilities and helpers
│   │   └── hooks/         # Custom React hooks
├── server/                # Backend Express application
│   ├── routes.ts         # API endpoints
│   ├── storage.ts        # Data persistence layer
│   ├── objectStorage.ts  # Google Cloud Storage integration
│   └── crypto.ts         # Encryption utilities
├── shared/               # Shared types and schemas
│   └── schema.ts         # Database schema and Zod types
└── db/                   # Database migrations (Drizzle)
```

## 🔧 Development

### Running Tests
```bash
npm test
```

### Database Migrations
```bash
# Generate migration
npm run db:generate

# Run migrations
npm run db:migrate
```

### Build for Production
```bash
npm run build
```

## 🌐 Deployment

This application is designed to run on Replit with built-in object storage and sidecar authentication. For other platforms:

1. Configure Google Cloud Storage credentials
2. Set up PostgreSQL database
3. Configure environment variables
4. Deploy frontend and backend together (Vite serves from Express)

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Standards
- TypeScript for all new code
- Follow existing code style
- Add tests for new features
- Update documentation as needed

## 🔐 Security Considerations

### For Development
- Never commit `.env` files
- Use `.env.example` for documentation
- Test with fake health data only
- Enable GitHub secret scanning
- Keep dependencies updated

### For Production
- Use strong `SESSION_SECRET` (32+ random characters)
- Enable HTTPS/TLS
- Set up proper CORS policies
- Regular security audits
- Monitor for dependency vulnerabilities
- Consider HIPAA compliance if handling real PHI

### Important Notes
- This is a proof-of-concept application
- For production use with real health data, consult legal and security experts
- HIPAA compliance requires additional safeguards
- Encryption keys are stored in application database - consider hardware security modules (HSM) for production

## 🚧 Roadmap

- [ ] Arcium MPC integration for private analytics
- [ ] Multi-wallet support (Solflare, Backpack)
- [ ] Decentralized storage options (IPFS, Arweave)
- [ ] NFT-based access credentials
- [ ] Healthcare provider portal
- [ ] Mobile application (React Native)
- [ ] Biometric authentication
- [ ] FHIR standard compliance

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Solana Foundation** - Blockchain infrastructure
- **Phantom** - Wallet integration
- **Arcium** - Encrypted compute capabilities (integration planned)
- **shadcn/ui** - Beautiful component system
- **Replit** - Development and deployment platform

## 📧 Contact

For questions, security concerns, or collaboration inquiries, please open an issue on GitHub.

---

**⚠️ Disclaimer**: This software is provided for educational and research purposes. For production use with actual protected health information (PHI), ensure compliance with relevant regulations (HIPAA, GDPR, etc.) and consult with legal and security professionals.
