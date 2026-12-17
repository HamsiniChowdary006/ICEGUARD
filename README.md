# ❄️ ICEGUARD — Isolated Cold-zone Emergency & Geospatial Rescue Dispatch

> **Autonomous offline-first emergency response and Bluetooth Low Energy (BLE) mesh relay system for tourists in remote, high-altitude snow regions of India.**

[![Team](https://img.shields.io/badge/Team-FrostByte-blue.svg)](#team-frostbyte)
[![Event](https://img.shields.io/badge/Hackathon-WinterHacks-cyan.svg)](#)
[![Region](https://img.shields.io/badge/Focus-Indian%20Himalayas%20%26%20Snow%20Zones-white.svg)](#)

---

## 📌 Problem Statement

Every year, trekkers and tourists traveling through remote high-altitude snow regions in India—such as **Ladakh, Spiti Valley, Rohtang/Atal Tunnel corridors, Kedarnath/Tungnath, Sikkim, and Kashmir**—face severe risks:
- **Zero Cellular Coverage:** Mountain passes, glaciers, and snowbound valleys have little to no mobile or internet connectivity.
- **Extreme Cold & Isolation:** Sub-zero temperatures drain batteries rapidly, and stranded tourists may have no nearby help or line-of-sight communication.
- **Delayed Rescue Coordination:** Without last-known GPS coordinates, altitude/weather context, or verified identity, Search & Rescue (S&R) teams (BRO, ITBP, SDRF, local authorities) lose critical response time.

---

## 💡 Proposed Solution

**ICEGUARD** (built by Team **FrostByte**) is an **offline-first tourist safety and emergency relay platform** built for zero-connectivity snow environments:

1. **Bluetooth Low Energy (BLE) Mesh & Store-and-Forward SOS:**
   - When a stranded tourist triggers an SOS (or a fall/immobility alert is detected), their phone broadcasts a compact, encrypted emergency packet over **BLE / Nearby Connections**.
   - Any passing trekker, guide, convoy vehicle, or base-camp node within Bluetooth range automatically **stores and forwards** the SOS packet hop-by-hop until a device reaches cellular/satellite/Wi-Fi coverage and relays it to the rescue backend.
2. **On-Device Offline Geofencing & Avalanche/Snow-Zone Alerts:**
   - Pre-cached offline trail polygons and high-risk snow/avalanche/whiteout zones evaluated locally on-device using GNSS/GPS—zero internet required.
3. **Smart Fall, Hypothermia-Inactivity & SOS Trigger:**
   - Multi-sensor fusion (accelerometer, gyroscope, barometer/altitude, GPS) with an interactive check-in prompt to avoid false alarms while catching real emergencies if a tourist becomes unresponsive.
4. **Low-Battery / Sub-Zero Survival Mode:**
   - Ultra-compact binary/Base64 SOS payloads and low-duty-cycle BLE advertising to preserve battery in freezing temperatures.
5. **Privacy-Preserving Digital Tourist ID:**
   - Ephemeral cryptographic ID commitment so rescuers get verified emergency identity & medical/group details without exposing raw PII publicly on relay nodes.
6. **Rescue & Authority Command Dashboard:**
   - Live map displaying relayed SOS beacons, hop trails, altitude, battery level, and nearest rescue unit routing.

---

## 🏗️ Planned Architecture

```text
[Stranded Tourist Device]
   │  (No Cell / No Internet)
   │  BLE Mesh / Nearby Connections (Store-and-Forward)
   ▼
[Passing Trekker / Guide / Vehicle Node] ──► [Next Hop Node]
   │  (Reaches Signal / Base Camp)
   ▼
[Backend API & WebSocket Gateway]
   │
   ├──► [Rescue Command Dashboard (Live Map & Triage)]
   └──► [Nearest S&R / Local Authority Dispatch]
```

---

## 👥 Team FrostByte

| Member | Role / Handle |
| :--- | :--- |
| **Sumit Das** | `@Sumit-ai-dev` |
| **Pushkar Kulkarni** | `@pushkarkulkarni` |
| **Hamsini Chowdary Daruvuri** | `@Hamsini` (Team Leader) |
| **Shravani Noothi** | `@shravaninoothi` |

---

## 📚 Reference Inspiration

- Inspired by the offline mesh, geospatial safety, and privacy-preserving digital ID architecture explored in `AEGIS-Autonomous-Emergency-Geospatial-Identity-Safeguard-`.
