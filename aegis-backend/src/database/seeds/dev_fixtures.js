/**
 * DEVELOPMENT SEED FIXTURES
 * Clearly labeled initial development data for local testing & preview.
 * Do NOT treat development seed data as real production statistics.
 */
module.exports = {
  devResponders: [
    {
      id: 'RES-01',
      name: 'ITBP Alpine Rescue Alpha (Rohtang North Portal)',
      type: 'RESCUE',
      lat: 32.371,
      lon: 77.246,
      status: 'AVAILABLE',
      vehicle: 'SNOW_PATROL_4X4',
      medicalCapability: true,
      ropeMountainCapability: true,
      waterRescueCapability: false,
      teamSize: 4,
      primarySegmentId: 'SEG-KUNZUM-PASS'
    },
    {
      id: 'RES-02',
      name: 'BRO High-Altitude Convoy & S&R (Khardung La)',
      type: 'RESCUE',
      lat: 34.279,
      lon: 77.604,
      status: 'AVAILABLE',
      vehicle: '4WD_AMBULANCE',
      medicalCapability: true,
      ropeMountainCapability: true,
      waterRescueCapability: false,
      teamSize: 6,
      primarySegmentId: 'SEG-ATAL-TUNNEL-HWY'
    },
    {
      id: 'POL-04',
      name: 'SDRF Winter Quick-Response Unit (Spiti Sector)',
      type: 'POLICE',
      lat: 32.246,
      lon: 78.034,
      status: 'AVAILABLE',
      vehicle: 'RESCUE_TRUCK',
      medicalCapability: true,
      ropeMountainCapability: true,
      waterRescueCapability: false,
      teamSize: 5,
      primarySegmentId: 'SEG-SPITI-CORRIDOR'
    }
  ],
  devRouteSegments: [
    {
      segmentId: 'SEG-KUNZUM-PASS',
      responderId: 'RES-01',
      fromNode: 'Rohtang North Portal',
      toNode: 'Kunzum Pass Sector',
      distanceKm: 4.5,
      expectedTravelTimeMins: 18.0,
      surfaceType: 'SNOW_TRACK',
      slopeCost: 1.4,
      isBlocked: true,
      hazard: 'Kunzum Approach BLOCKED by Fresh Avalanche Drift'
    },
    {
      segmentId: 'SEG-ATAL-TUNNEL-HWY',
      responderId: 'RES-02',
      fromNode: 'Atal Tunnel South Portal',
      toNode: 'Sissu Base Camp',
      distanceKm: 9.2,
      expectedTravelTimeMins: 16.0,
      surfaceType: 'PAVED',
      slopeCost: 1.1,
      isBlocked: false,
      hazard: null
    }
  ],
  devGeofences: [
    {
      id: 'GF-01',
      name: 'Leh – Pangong Monitored Corridor [DEV FIXTURE]',
      riskLevel: 'SAFE',
      color: '#10B981',
      coordinates: [
        [77.56, 34.14], [77.63, 34.14], [77.63, 34.19], [77.56, 34.19], [77.56, 34.14]
      ]
    },
    {
      id: 'GF-02',
      name: 'Rohtang – Atal Tunnel Whiteout Caution Zone [DEV FIXTURE]',
      riskLevel: 'CAUTION',
      color: '#F59E0B',
      coordinates: [
        [77.21, 32.35], [77.28, 32.35], [77.28, 32.40], [77.21, 32.40], [77.21, 32.35]
      ]
    },
    {
      id: 'GF-03',
      name: 'Kunzum Pass – Spiti Avalanche & Dead Zone [DEV FIXTURE]',
      riskLevel: 'HIGH_RISK',
      color: '#EF4444',
      coordinates: [
        [77.60, 32.38], [77.68, 32.38], [77.68, 32.44], [77.60, 32.44], [77.60, 32.38]
      ]
    }
  ]
};
