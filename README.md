# ❄️ ICEGUARD — Isolated Cold-zone Emergency & Geospatial Rescue Dispatch

> **Autonomous offline-first emergency response, BLE mesh relay, and zero-PII digital identity system for tourists in remote, high-altitude snow regions of India — powered by the AEGIS Core architecture.**

[![Team](https://img.shields.io/badge/Team-FrostByte-blue.svg)](#team-frostbyte)
[![Event](https://img.shields.io/badge/Hackathon-AWS%20WinterHacks-cyan.svg)](#)
[![Region](https://img.shields.io/badge/Focus-Indian%20Himalayas%20%26%20Snow%20Zones-white.svg)](#)

---

## 📌 Problem Statement

Every year, trekkers and tourists traveling through remote high-altitude snow regions in India—such as **Ladakh, Spiti Valley, Rohtang/Atal Tunnel corridors, Kedarnath/Tungnath, Sikkim, and Kashmir**—face severe risks:
- **Zero Cellular Coverage:** Mountain passes, glaciers, and snowbound valleys have little to no mobile or internet connectivity.
- **Extreme Cold & Isolation:** Sub-zero temperatures drain batteries rapidly, and stranded tourists may have no nearby help or line-of-sight communication.
- **Delayed Rescue Coordination:** Without last-known GPS coordinates, altitude/weather context, or verified identity, Search & Rescue (S&R) teams (**ITBP, BRO, SDRF**, local authorities) lose critical response time.

---

## 💡 How ICEGUARD + AEGIS Core Works

ICEGUARD adapts the full-stack **AEGIS** (*Autonomous Emergency & Geospatial Identity Safeguard*) platform for extreme cold-zone rescue:

1. **Interactive Showcase & Documentation Website (`iceguard-web/`)**:
   - AWS-deployable React + Vite web application featuring an **interactive 5-screen mobile app preview**, a **live BLE Mesh Store-and-Forward simulator**, **real Android Jetpack Compose screenshots**, and **complete AWS & system architecture documentation**.
2. **Bluetooth Low Energy (BLE) Mesh & Store-and-Forward SOS (`aegis-android/`)**:
   - Stranded devices broadcast compact, encrypted emergency packets over **BLE / Google Nearby Connections**. Passing trekkers, guides, and BRO patrol convoys store-and-forward packets until a node reaches cellular/VSAT coverage.
3. **On-Device Offline Geofencing & Avalanche/Snow-Zone Alerts**:
   - Pre-cached Himalayan polygons (**Khardung La, Kunzum Pass, Rohtang/Atal Tunnel, Tungnath Ridge, Leh–Pangong**) evaluated locally via GNSS with zero internet.
4. **Multi-Sensor Fusion & Hypothermia Check-In**:
   - `BEFORE → EVENT → AFTER` filter eliminates false positives while an interactive check-in state machine catches hypothermia-induced immobility.
5. **Sub-Zero Survival Mode & Dual-Channel Fallback**:
   - Low-duty-cycle BLE advertising + ultra-compact Base64 SMS fallback (`AEGIS2|...`) preserves battery in freezing temperatures.
6. **Privacy-Preserving Digital Tourist ID (`aegis-contracts/`)**:
   - `AegisTouristID.sol` stores only canonical `keccak256` commitments on-chain so relay nodes never see raw Passport/Aadhaar PII.
7. **Rescue & Authority Command Center (`aegis-dashboard/` + `aegis-backend/`)**:
   - Live Leaflet + OpenStreetMap command dashboard powered by `RescueabilityEngine`, `HazardConfidenceEngine`, and `SearchProbabilityEngine` (**87.1% search area reduction**).

---

## 📂 Repository Structure

```text
├── iceguard-web/        # AWS-ready ICEGUARD Showcase, Interactive Demo & Docs (React + Vite)
├── aegis-android/       # Native Android App (Kotlin, Jetpack Compose, Room DB, BLE Mesh) — adapted for Himalayan snow zones
├── aegis-backend/       # Express & WebSockets API Gateway (PostGIS / Spatial Engines) — adapted with ITBP/BRO/SDRF fixtures
├── aegis-contracts/     # Solidity Smart Contracts (Hardhat, AegisTouristID.sol)
├── aegis-dashboard/     # Rescue Command Center Web UI (React, Leaflet, OpenStreetMap)
├── docs/                # Deep System Architecture, API Specs & Explainers
├── screenshots/         # Real Android App Screenshots from AEGIS
└── AWS_DEPLOYMENT.md    # Step-by-step AWS Amplify & S3 + CloudFront deployment guide
```

---

## 🚀 Quick Start

### 1. Run the ICEGUARD Showcase & Demo Website (`iceguard-web`)
```bash
cd iceguard-web
npm install
npm run dev
# Opens at http://localhost:5173
```

### 2. Run the Backend API & Tests (`aegis-backend`)
```bash
cd aegis-backend
npm install
npm test
npm start
# Server starts on http://localhost:5000 (REST + WebSockets)
```

### 3. Run the Rescue Command Center (`aegis-dashboard`)
```bash
cd aegis-dashboard
npm install
npm run dev
```

### 4. Deploy to AWS
See **[AWS_DEPLOYMENT.md](AWS_DEPLOYMENT.md)** for **AWS Amplify** (`iceguard-web/amplify.yml`) and **Amazon S3 + CloudFront** deployment steps.

---

## 👥 Team FrostByte

| Member | Role / Handle |
| :--- | :--- |
| **Hamsini Chowdary Daruvuri** | `@Hamsini` (Team Leader) |
| **Sumit Das** | `@Sumit-ai-dev` |
| **Pushkar Kulkarni** | `@pushkarkulkarni` |
| **Shravani Noothi** | `@shravaninoothi` |
