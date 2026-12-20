export const SNOW_ZONES = [
  {
    id: 'khardung_la',
    name: 'Khardung La North Approach',
    region: 'Ladakh • Himalayas',
    altitude: '5,359 m',
    temp: '-18°C',
    status: 'HIGH_RISK',
    riskScore: 82,
    peers: 3,
    dates: '18 – 26 DEC',
    tagline: 'High-altitude avalanche & black-ice corridor with zero cellular coverage.',
    description:
      'Evaluated locally via offline GNSS polygon intersections. Multi-sensor fusion monitors sudden free-fall, impact, and hypothermia immobility without internet.',
    rescuePost: 'ITBP / BRO Khardung Base Post',
    rescueEta: '22 min (3.2 km)',
    confidence: 91,
    reporters: { authority: 2, guide: 3, tourist: 4 },
    advisories: [
      'Black ice & fresh avalanche drift reported near North Pullu.',
      'Sub-zero battery drain active — enable Survival Mode below 25%.',
      'BLE Mesh active: 3 passing convoy/guide nodes within 90m.',
    ],
  },
  {
    id: 'kunzum_spiti',
    name: 'Kunzum Pass – Spiti Corridor',
    region: 'Spiti Valley • Himachal',
    altitude: '4,551 m',
    temp: '-16°C',
    status: 'HIGH_RISK',
    riskScore: 76,
    peers: 2,
    dates: '18 – 26 DEC',
    tagline: 'Zero-signal dead zone with high-altitude slide & hypothermia risk.',
    description:
      'Store-and-forward BLE mesh relay zone connecting stranded trekkers to passing guides, BRO patrol trucks, and base-camp gateways.',
    rescuePost: 'SDRF Spiti Alpine Quick-Response',
    rescueEta: '28 min (5.4 km)',
    confidence: 86,
    reporters: { authority: 1, guide: 2, tourist: 3 },
    advisories: [
      'Complete cellular dead zone beyond Batal.',
      'Interactive 15-minute hypothermia inactivity check-in armed.',
      'Compact Base64 SMS + BLE relay fallback ready.',
    ],
  },
  {
    id: 'rohtang_atal',
    name: 'Rohtang – Atal Tunnel North Portal',
    region: 'Himachal Pradesh',
    altitude: '3,978 m',
    temp: '-11°C',
    status: 'CAUTION',
    riskScore: 58,
    peers: 5,
    dates: '18 – 26 DEC',
    tagline: 'Whiteout & sub-zero windchill caution corridor.',
    description:
      'Offline-cached trail polygon monitoring sudden snowstorms, portal closures, and convoy BLE relay beacons along the Manali–Leh winter axis.',
    rescuePost: 'BRO Atal North Portal Post',
    rescueEta: '14 min (2.1 km)',
    confidence: 78,
    reporters: { authority: 2, guide: 1, tourist: 2 },
    advisories: [
      'Visibility below 40m due to blowing snow near Sissu.',
      'Convoy BLE relay active — 5 nearby peer nodes detected.',
    ],
  },
  {
    id: 'tungnath_ridge',
    name: 'Tungnath – Chandrashila Winter Ridge',
    region: 'Uttarakhand',
    altitude: '3,680 m',
    temp: '-9°C',
    status: 'CAUTION',
    riskScore: 49,
    peers: 4,
    dates: '18 – 26 DEC',
    tagline: 'Rapid fog, steep ice ridge, and SDRF alpine response sector.',
    description:
      'Pre-cached alpine trail geofence with multi-sensor fall detection and interactive check-in prompts for solo winter trekkers.',
    rescuePost: 'SDRF Chopta Winter Post',
    rescueEta: '19 min (2.8 km)',
    confidence: 74,
    reporters: { authority: 1, guide: 2, tourist: 1 },
    advisories: [
      'Crampons recommended on final 600m ridge ascent.',
      'Offline breadcrumb black-box logging every 30 seconds.',
    ],
  },
  {
    id: 'pangong_corridor',
    name: 'Leh – Pangong Safe Corridor',
    region: 'Ladakh',
    altitude: '4,250 m',
    temp: '-7°C',
    status: 'SAFE',
    riskScore: 21,
    peers: 6,
    dates: '18 – 26 DEC',
    tagline: 'Monitored patrol corridor with base-camp relay coverage.',
    description:
      'Active ITBP & BRO patrol corridor with reliable base-camp gateway handoff for store-and-forward emergency packets.',
    rescuePost: 'ITBP Chang La Forward Post',
    rescueEta: '11 min (1.9 km)',
    confidence: 94,
    reporters: { authority: 3, guide: 2, tourist: 2 },
    advisories: [
      'Corridor clear for winter convoy transit.',
      'Base-camp gateway online for instant SOS & telemetry sync.',
    ],
  },
];

export const SCREEN_EXPLAINERS = {
  home: {
    title: 'Home — Offline Safety & Hypothermia Check-In',
    aegisSource: 'HomeScreen.kt + HomeViewModel.kt',
    summary:
      'Displays live on-device GNSS coordinates, active Himalayan snow-zone geofence status, BLE mesh peer count, and the interactive Hypothermia / Inactivity Check-In state machine.',
    highlights: [
      'Runs 100% offline using Room DB + on-device GNSS polygon checks.',
      'Interactive Check-In prevents false-positive SOS alerts while catching real hypothermia immobility.',
      'One-tap access to SOS & Sub-Zero Survival Mode.',
    ],
  },
  zones: {
    title: 'Snow Zones — Pre-Cached Offline Geofences',
    aegisSource: 'ZonesScreen.kt + DemoSafetyZoneRepository.kt',
    summary:
      'Lists pre-cached Himalayan corridors (Khardung La, Kunzum Pass, Rohtang/Atal Tunnel, Tungnath, Pangong) with altitude, ambient temperature, risk score, and nearby BLE peers.',
    highlights: [
      'Polygons & risk ratings cached locally before entering zero-signal passes.',
      'Color-coded severity badges (SAFE, CAUTION, HIGH_RISK).',
      'Click any zone to inspect hazard confidence & nearest ITBP/BRO/SDRF unit.',
    ],
  },
  detail: {
    title: 'Zone Detail — Sybil-Resistant Hazard Confidence',
    aegisSource: 'ZoneDetailScreen.kt + HazardConfidenceEngine.js',
    summary:
      'Combines weighted hazard reports (Authority 3x, Verified Guide 2x, Tourist 1x) inside a 2-hour temporal window and routes to the closest capable S&R post.',
    highlights: [
      'Deduplicates reporters to resist Sybil spam.',
      'Shows nearest ITBP / BRO / SDRF post with terrain-aware ETA.',
      'Displays cold-weather & avalanche advisories.',
    ],
  },
  sos: {
    title: 'Emergency SOS & Sub-Zero Survival Mode',
    aegisSource: 'EmergencyViewModel.kt + DualChannelTransport',
    summary:
      'Triggers a resilient multi-channel SOS: WebSockets when online, ultra-compact Base64 SMS fallback on weak 2G, and BLE / Nearby Connections store-and-forward in total dead zones.',
    highlights: [
      'Sub-Zero Survival Mode switches BLE advertising to low-duty-cycle to preserve freezing Li-ion batteries.',
      'Compact 96-byte binary/Base64 payload carries GPS, altitude, battery, and voucher hash.',
      'Stores & forwards automatically across passing trekkers and convoys.',
    ],
  },
  id: {
    title: 'Digital Tourist ID — Zero-PII Keccak-256 Voucher',
    aegisSource: 'TouristIdScreen.kt + AegisTouristID.sol',
    summary:
      'Stores only canonical keccak256(touristId + ":" + salt) commitments and trip validity timestamps on-chain — zero raw Passport or Aadhaar PII is ever exposed on relay nodes.',
    highlights: [
      'Verified by ITBP/BRO checkpoints offline via signed QR voucher.',
      'Carries emergency blood group & altitude-acclimatization status.',
      'Revocable and time-bounded (e.g., 18 Dec – 26 Dec 2026).',
    ],
  },
};

export const MESH_SIM_STEPS = [
  {
    id: 0,
    title: 'Stranded Trekker (Dead Zone)',
    role: 'Origin Node • 0% Cell',
    location: 'Kunzum Pass (32.398°N, 77.636°E • 4,551m)',
    status: 'SOS Triggered • -16°C • 18% Battery',
    detail:
      'Trekker triggers SOS (or fails hypothermia inactivity check-in). Device enters Sub-Zero Survival Mode and broadcasts an encrypted 96-byte BLE / Nearby Connections packet.',
    hopCount: 0,
    transport: 'BLE Low-Duty Advertising',
    awsState: 'Pending (Air-gapped)',
  },
  {
    id: 1,
    title: 'Passing Trekker (Hop 1)',
    role: 'Store-and-Forward Relay',
    location: '1.2 km West Ridge (BLE Range ~265 m)',
    status: 'Packet Cached in Room DB RelayInbox',
    detail:
      'A passing trekker’s ICEGUARD app silently receives, verifies signature, stores the SOS packet in RelayInboxEntity, and continues walking toward the pass.',
    hopCount: 1,
    transport: 'Google Nearby Connections (BLE + Wi-Fi Direct)',
    awsState: 'Pending (Carried out of dead zone)',
  },
  {
    id: 2,
    title: 'BRO Patrol Convoy (Hop 2)',
    role: 'Mobile Vehicle Relay',
    location: 'Batal–Gramphoo Axis (32.362°N, 77.520°E)',
    status: 'Relayed to Vehicle Node',
    detail:
      'Convoy vehicle picks up the queued SOS packet from the trekker’s phone over BLE mesh and carries it toward the Atal Tunnel North Portal.',
    hopCount: 2,
    transport: 'BLE Mesh Store-and-Forward',
    awsState: 'Approaching Gateway',
  },
  {
    id: 3,
    title: 'Base Camp → AWS → ITBP/SDRF Dispatch',
    role: 'Cloud Ingestion & Rescue',
    location: 'Atal North Portal Gateway → AWS ap-south-1',
    status: 'Dispatched • Search Area Reduced 87.1%',
    detail:
      'Gateway reaches 4G/VSAT, pushes payload to Amazon API Gateway WebSockets + Lambda + RDS PostGIS. RescueabilityEngine routes the nearest ITBP/SDRF unit immediately.',
    hopCount: 3,
    transport: 'HTTPS / WSS → AWS API Gateway → SNS',
    awsState: 'Ingested & Dispatched (200 OK)',
  },
];

export const REAL_SCREENSHOTS = [
  {
    file: '/screenshots/01_home.png',
    title: 'Home & Safety Status',
    aegisScreen: 'HomeScreen.kt',
    iceguardMapping:
      'Becomes the Himalayan Cold-Zone Home screen with offline GNSS coordinates, active snow-zone banner, and hypothermia check-in.',
  },
  {
    file: '/screenshots/02_zones.png',
    title: 'Offline Safety Zones',
    aegisScreen: 'ZonesScreen.kt',
    iceguardMapping:
      'Adapted to pre-cached Ladakh, Spiti, Rohtang, and Tungnath snow corridors with elevation and risk badges.',
  },
  {
    file: '/screenshots/03_detail.png',
    title: 'Zone Detail & Rescue Post',
    aegisScreen: 'ZoneDetailScreen.kt',
    iceguardMapping:
      'Displays avalanche/whiteout advisories, Sybil-resistant hazard confidence, and nearest ITBP / BRO / SDRF post.',
  },
  {
    file: '/screenshots/04_sos.png',
    title: 'Emergency SOS Dispatch',
    aegisScreen: 'EmergencyViewModel.kt',
    iceguardMapping:
      'Enhanced with Sub-Zero Battery Survival Mode, Base64 SMS fallback, and BLE mesh store-and-forward broadcast.',
  },
  {
    file: '/screenshots/06_tourist_id.png',
    title: 'Zero-PII Digital Tourist ID',
    aegisScreen: 'TouristIdScreen.kt',
    iceguardMapping:
      'Backed by AegisTouristID.sol keccak256 commitments so rescuers verify identity without exposing raw PII on relay nodes.',
  },
];

export const ARCH_LAYERS = [
  {
    step: '01',
    title: 'Edge Android App',
    tech: 'Kotlin • Jetpack Compose • Room DB • BLE Mesh',
    desc: 'Evaluates offline GNSS geofences, logs encrypted breadcrumbs, and relays SOS packets via Google Nearby Connections.',
  },
  {
    step: '02',
    title: 'Sensor Fusion & Check-In',
    tech: 'BEFORE / EVENT / AFTER • Barometer • Accel • Gyro',
    desc: 'Filters vehicle bumps and phone drops while catching real falls and sub-zero hypothermia immobility.',
  },
  {
    step: '03',
    title: 'Zero-PII Blockchain ID',
    tech: 'AegisTouristID.sol • Keccak-256 • Sepolia',
    desc: 'Stores only hashed commitments and validity windows on-chain; raw passport/Aadhaar never leaves the user.',
  },
  {
    step: '04',
    title: 'AWS Cloud & Geospatial',
    tech: 'Amplify • API Gateway • Lambda • RDS PostGIS • SNS',
    desc: 'Ingests relayed SOS beacons, computes RescueabilityEngine & SearchProbabilityEngine (87.1% area reduction), and alerts S&R.',
  },
  {
    step: '05',
    title: 'Rescue Command Center',
    tech: 'React • Leaflet • OpenStreetMap • WebSockets',
    desc: 'Live tactical map for ITBP, BRO, and SDRF showing hop trails, altitude, battery, and nearest responder routing.',
  },
];

export const DOC_TABS = [
  {
    id: 'features',
    label: 'Core Capabilities',
    heading: 'How AEGIS Powers ICEGUARD in Extreme Cold Zones',
    body: [
      'ICEGUARD inherits AEGIS’s full offline-first architecture and specializes it for high-altitude Himalayan snow belts (Ladakh, Spiti Valley, Rohtang/Atal Tunnel, Kedarnath/Tungnath, Sikkim).',
      '1. BLE Mesh Store-and-Forward: Stranded devices broadcast compact encrypted SOS packets to passing trekkers, guides, and BRO convoys until any node reaches connectivity.',
      '2. On-Device Offline Geofencing: Pre-cached snow, avalanche, and whiteout polygons run locally via GNSS with zero internet.',
      '3. Sub-Zero Survival Mode: Low-duty-cycle BLE advertising + 96-byte Base64 SMS fallback preserves battery in -15°C to -25°C conditions.',
      '4. Search Area Reduction (87.1%): Breadcrumb black-box trajectories + terrain-aware probability grids shrink search zones from ~78.5 km² to ~10.1 km².',
    ],
    code: `// Compact Dual-Channel SOS Payload (Base64 / BLE Frame)
{
  "v": 2,
  "voucherHash": "0x8f29c4a1...7e9b",
  "lat": 32.3982,
  "lon": 77.6361,
  "altM": 4551,
  "tempC": -16,
  "batPct": 18,
  "trigger": "HYPOTHERMIA_NO_RESPONSE",
  "hops": ["NODE-TRK-14", "NODE-BRO-02"]
}`,
  },
  {
    id: 'sensors',
    label: 'Sensor Fusion',
    heading: 'Multi-Phase Risk Engine & Hypothermia Check-In',
    body: [
      'High-altitude mountain roads and trekking trails produce constant vibration. ICEGUARD uses AEGIS’s 3-phase state machine (BEFORE → EVENT → AFTER) to eliminate false alarms.',
      'Fall / Impact Filter: Linear acceleration spikes are cross-checked against gyroscope orientation and post-event immobility.',
      'Hypothermia Inactivity Monitor: NORMAL → CHECK_REQUIRED → USER_PROMPTED → SAFE_CONFIRMED or NO_RESPONSE (auto-SOS).',
    ],
    code: `STATE MACHINE:
[NORMAL] --(15m immobility in < -5°C zone)--> [CHECK_REQUIRED]
[CHECK_REQUIRED] --(Vibration + Audio Prompt)--> [USER_PROMPTED]
[USER_PROMPTED] --(User taps "I'm Safe")------> [SAFE_CONFIRMED]
[USER_PROMPTED] --(90s timeout / no response)-> [SOS_DISPATCH_BLE_MESH]`,
  },
  {
    id: 'contract',
    label: 'Smart Contract',
    heading: 'AegisTouristID.sol — Privacy-Preserving Identity',
    body: [
      'Relay nodes in a BLE mesh are untrusted third-party phones. ICEGUARD never broadcasts names, Aadhaar, or passport numbers over the mesh.',
      'Instead, only a canonical keccak256(touristId + ":" + salt) commitment is registered on-chain and carried in the SOS packet.',
    ],
    code: `contract AegisTouristID {
    struct IDVoucher {
        bytes32 idHash;
        bytes32 itineraryHash;
        uint256 validFrom;
        uint256 validTo;
        Status status;
    }

    function registerTripVoucher(
        bytes32 _idHash,
        bytes32 _itineraryHash,
        uint256 _validDays
    ) external returns (bool);

    function verifyVoucher(bytes32 _idHash) external returns (bool isValid);
}`,
  },
  {
    id: 'aws',
    label: 'AWS Architecture',
    heading: 'AWS Deployment Stack for WinterHacks',
    body: [
      'Frontend Showcase & Command Dashboard: Hosted on AWS Amplify (or Amazon S3 + CloudFront) with automatic CI/CD from GitHub.',
      'Real-Time Gateway & Compute: Amazon API Gateway (REST + WebSockets) backed by AWS Lambda / ECS Fargate running the Node.js AEGIS spatial engine.',
      'Spatial & Telemetry Storage: Amazon RDS for PostgreSQL (PostGIS) for geofence polygons and responder routing, plus Amazon DynamoDB for high-throughput BLE hop logs and Amazon SNS for ITBP/SDRF SMS dispatch.',
    ],
    code: `# Quick AWS Amplify / S3 Deploy (iceguard-web)
cd iceguard-web
npm ci && npm run build
aws s3 sync dist/ s3://iceguard-winterhacks-web --delete
aws cloudfront create-invalidation --distribution-id <DIST_ID> --paths "/*"`,
  },
];

export const TEAM_FROSTBYTE = [
  { name: 'Hamsini Chowdary Daruvuri', role: 'Team Leader', handle: '@Hamsini' },
  { name: 'Sumit Das', role: 'Core Architecture & Mesh', handle: '@Sumit-ai-dev' },
  { name: 'Pushkar Kulkarni', role: 'Geospatial & Backend', handle: '@pushkarkulkarni' },
  { name: 'Shravani Noothi', role: 'UI/UX & Documentation', handle: '@shravaninoothi' },
];
