# BlockCert – Blockchain-Based Certificate Verification System

![BlockCert Banner](https://img.shields.io/badge/Blockchain-Ethereum%20%7C%20Solidity%200.8.24-blue?style=for-the-badge&logo=ethereum)
![React](https://img.shields.io/badge/Frontend-React%20%7C%20Vite%20%7C%20TypeScript-61DAFB?style=for-the-badge&logo=react)
![Tailwind](https://img.shields.io/badge/Styling-Tailwind%20CSS-38B2AC?style=for-the-badge&logo=tailwind-css)
![Node](https://img.shields.io/badge/Backend-Node.js%20%7C%20Express-339933?style=for-the-badge&logo=node.js)
![Hardhat](https://img.shields.io/badge/Framework-Hardhat-yellow?style=for-the-badge)

BlockCert is a complete, decentralized certificate issuance and verification web application. It enables accredited colleges, universities, and institutions to issue digital diplomas and certificates anchored to an Ethereum blockchain. Using canonical SHA-256 cryptographic hashing and smart contracts, BlockCert eliminates counterfeit diplomas, credential forgery, and unauthorized alterations while protecting student privacy.

---

## 🌟 Key Features

- **Decentralized Certificate Registry**: `CertificateRegistry.sol` smart contract implementing OpenZeppelin's `AccessControl` for authorized university issuers.
- **Canonical Cryptographic Proofs**: Deterministic SHA-256 hashing across smart contract, backend, and frontend ensures tamper detection down to a single character.
- **Real-Time Tamper Detection Sandbox**: Live interactive simulator where users can modify certificate attributes (e.g. name or course) to observe hash divergence and instant rejection.
- **Multi-Modal Verification Engine**:
  - Instant verification by Certificate ID.
  - Live webcam QR Code scanning or QR image upload.
  - Anti-tamper data recalculation.
- **Official PDF & QR Code Generation**: Download high-resolution landscape academic certificates with gold guilloche borders, official seals, and embedded verification QR codes.
- **MetaMask + Demo Mode Support**: Seamless MetaMask wallet integration with fallback **Demo Issuer Mode** for running and evaluating the application without browser extensions.
- **Resilient Dual-Mode Storage**: Supports MongoDB for non-sensitive metadata, with automatic fallback to a local persistent JSON file store so the backend starts out-of-the-box in any environment.
- **Comprehensive Smart Contract Tests**: 15 automated unit tests covering access control, duplicate ID prevention, hash verification, and revocation.

---

## 🏗️ Project Structure

```
blockcert/
├── blockchain/                 # Hardhat smart contract development
│   ├── contracts/
│   │   └── CertificateRegistry.sol   # Solidity smart contract
│   ├── scripts/
│   │   └── deploy.cjs                # Deployment and config exporter
│   ├── test/
│   │   └── CertificateRegistry.test.cjs # 15 Chai/Ethers unit tests
│   ├── hardhat.config.cjs            # Hardhat configuration
│   └── package.json
├── backend/                    # Express.js REST API
│   ├── src/
│   │   ├── config/                   # Database & contract configuration
│   │   ├── controllers/              # Certificates & Stats controllers
│   │   ├── middleware/               # Error handling & request validation
│   │   ├── models/                   # Mongoose Certificate schema
│   │   ├── routes/                   # API routes
│   │   ├── services/                 # Hash, QR, PDF, & Blockchain services
│   │   └── server.js                 # Express server entry point
│   ├── storage/                      # Local PDF certificates & JSON fallback
│   ├── .env.example
│   └── package.json
├── frontend/                   # React 18 + Vite + TypeScript Client
│   ├── src/
│   │   ├── components/               # Navbar, Footer, QR modals, Revoke modal
│   │   ├── context/                  # WalletContext & ToastContext
│   │   ├── pages/                    # 8 complete application pages
│   │   ├── services/                 # API client, Web3 service, Crypto hashing
│   │   ├── types/                    # TypeScript interfaces
│   │   ├── App.tsx                   # Main router container
│   │   └── index.css                 # Tailwind directives and styles
│   ├── tailwind.config.js
│   └── package.json
├── docs/                       # Technical documentation
│   ├── ARCHITECTURE.md               # System design & cryptographic specs
│   ├── API_DOCS.md                   # REST API documentation
│   └── SECURITY.md                   # Security model & threat mitigation
└── README.md
```

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js**: v18 or higher (v24.x recommended)
- **npm**: v9 or higher
- Optional: **MetaMask** browser extension (or use built-in Demo Mode)
- Optional: **MongoDB** running on `localhost:27017` (auto-falls back to local JSON if not installed)

---

### Step 1: Install Dependencies

```bash
# 1. Blockchain dependencies
cd blockchain
npm install

# 2. Backend dependencies
cd ../backend
npm install

# 3. Frontend dependencies
cd ../frontend
npm install
```

---

### Step 2: Run Smart Contract Unit Tests

Verify the `CertificateRegistry` contract against all security requirements:
```bash
cd blockchain
npx hardhat test
```
*Expected result: 15 passing tests.*

---

### Step 3: Deploy Smart Contracts

Deploy the `CertificateRegistry` contract to the local Hardhat network:
```bash
cd blockchain
npx hardhat run scripts/deploy.cjs
```
This automatically updates contract addresses and ABI definitions in both `backend/src/config/contractConfig.json` and `frontend/src/contracts/contractConfig.json`.

*(Optional: If you want to run a persistent local node for MetaMask transactions)*:
```bash
# In a separate terminal
cd blockchain
npx hardhat node

# Deploy to persistent node:
npx hardhat run scripts/deploy.cjs --network localhost
```

---

### Step 4: Start the Backend Server

```bash
cd backend
npm start
```
The backend API will start on `http://localhost:5000`.
- Health check: `http://localhost:5000/api/health`
- Stats API: `http://localhost:5000/api/stats`
- Certificates: `http://localhost:5000/api/certificates`

---

### Step 5: Start the Frontend Application

```bash
cd frontend
npm run dev
```
The React frontend will be accessible at: `http://localhost:5173`.

---

## 💻 End-to-End Demo Walkthrough

### 1. Public Verification
1. Open `http://localhost:5173` in your browser.
2. In the hero search bar, click on sample **BC-2026-CS8942 (MIT)** or enter any Certificate ID.
3. Observe the green **AUTHENTIC CREDENTIAL VERIFIED** verdict, matching the on-chain SHA-256 fingerprint.
4. Click **Download PDF Certificate** to inspect the generated official diploma with embedded QR code.

### 2. Testing Anti-Tamper Security
1. Navigate to the **Verify Credential** tab.
2. Verify an authentic certificate.
3. Click **Test Anti-Tamper Simulation (Modify Data)**.
4. Modify the student name or course by a single letter.
5. Click **Simulate Verification with Modified Data**.
6. Observe the red **TAMPERED / FORGED CREDENTIAL** alert, proving the cryptographic digest failed verification.

### 3. Issuing a New Credential
1. Navigate to the **Issue Certificate** page.
2. If MetaMask is not connected, click **Activate Demo Issuer** (or connect your MetaMask wallet on Hardhat Localhost 31337).
3. Fill in graduate details:
   - Recipient Name: `David Zhao`
   - Student ID: `STAN-2026-8812`
   - Course: `B.S. in Computer Science & Artificial Intelligence`
   - University: `Stanford University`
4. Notice the **Real-Time SHA-256 Canonical Fingerprint** updates live as you type.
5. Click **Issue Certificate on Blockchain**.
6. The contract records the hash, the transaction confirms, and a celebration confetti triggers.
7. Click **View Certificate** or **Download PDF** to inspect the newly issued credential.

### 4. Revocation Workflow
1. Navigate to the **Dashboard** page.
2. Locate any active certificate in the registry table.
3. Click the red **Revoke** shield icon.
4. Enter the official revocation reason (e.g., *“Administrative recall”*).
5. Confirm revocation. The certificate permanently flips to **Revoked** status across the registry and verification engine.

---

## 🔒 Security Highlights

- **OpenZeppelin Access Control**: Granular `ISSUER_ROLE` ensures only accredited institutional keys can issue degrees.
- **Zero-Knowledge Architecture**: Personal student information is never leaked to the public blockchain; only mathematical SHA-256 digests are recorded.
- **No Duplicate IDs**: The smart contract prevents duplicate IDs using on-chain tracking.
- **Anti-Rate-Limiting & Helmet Protection**: Backend API enforces rate limiting (300 requests/15m) and secure headers.
- **Safe Environment**: No private keys or secrets are stored in version control.

---

## 📄 License
MIT License. Built for enterprise universities, credential authorities, and blockchain verification networks.
