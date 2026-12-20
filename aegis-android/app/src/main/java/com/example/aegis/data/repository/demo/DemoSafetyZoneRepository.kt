package com.example.aegis.data.repository.demo

import com.example.aegis.data.repository.SafetyZoneRepository
import com.example.aegis.domain.model.RescuePost
import com.example.aegis.domain.model.SafetyZone
import com.example.aegis.domain.model.ZoneStatus
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.flow

/**
 * DEMO / PREVIEW data source. Exists so the UI can be developed against the
 * real repository contract before Room sync lands. Production code must depend
 * on [SafetyZoneRepository], never on this class or its data.
 */
class DemoSafetyZoneRepository : SafetyZoneRepository {

  override fun observeZones(): Flow<List<SafetyZone>> = flow { emit(previewZones) }

  override suspend fun getZoneById(zoneId: String): SafetyZone? =
    previewZones.firstOrNull { it.id == zoneId }

  override fun getRescuePost(): RescuePost = previewRescuePost

  private companion object {
    val previewZones =
      listOf(
        SafetyZone(
          id = "khardung_la",
          name = "Khardung La North Approach",
          tagline = "High-altitude avalanche & black-ice corridor — zero cell coverage.",
          description =
            "Cold-zone geofence powered by AEGIS Core. Evaluates offline GNSS polygon " +
              "boundaries, BLE mesh peer hops, and sub-zero hypothermia inactivity locally.",
          region = "🇮🇳 LADAKH • HIMALAYAS",
          status = ZoneStatus.HIGH_RISK,
          riskScore = 82,
          dates = "18 – 26 DEC",
          duration = "7 days",
          elevation = "5,359 m",
          peers = 3,
        ),
        SafetyZone(
          id = "rohtang_atal",
          name = "Rohtang – Atal Tunnel North Portal",
          tagline = "Whiteout & sub-zero windchill caution corridor.",
          description =
            "Offline-cached trail polygon monitoring sudden snowstorms, road closures, and " +
              "convoy BLE relay beacons along the Manali–Leh winter axis.",
          region = "🇮🇳 HIMACHAL PRADESH",
          status = ZoneStatus.CAUTION,
          riskScore = 58,
          dates = "18 – 26 DEC",
          duration = "3 days",
          elevation = "3,978 m",
          peers = 5,
        ),
        SafetyZone(
          id = "kunzum_spiti",
          name = "Kunzum Pass – Spiti Corridor",
          tagline = "Zero-signal dead zone with high-altitude slide & hypothermia risk.",
          description =
            "Store-and-forward BLE mesh relay zone connecting trekkers, guides, and BRO " +
              "patrol vehicles to base-camp gateways.",
          region = "🇮🇳 SPITI VALLEY",
          status = ZoneStatus.HIGH_RISK,
          riskScore = 76,
          dates = "18 – 26 DEC",
          duration = "4 days",
          elevation = "4,551 m",
          peers = 2,
        ),
        SafetyZone(
          id = "tungnath_ridge",
          name = "Tungnath – Chandrashila Winter Ridge",
          tagline = "Rapid fog, steep ice ridge, and SDRF alpine response sector.",
          description =
            "Pre-cached alpine trail geofence with multi-sensor fall detection and " +
              "interactive check-in prompts for solo winter trekkers.",
          region = "🇮🇳 UTTARAKHAND",
          status = ZoneStatus.CAUTION,
          riskScore = 49,
          dates = "18 – 26 DEC",
          duration = "2 days",
          elevation = "3,680 m",
          peers = 4,
        ),
        SafetyZone(
          id = "pangong_corridor",
          name = "Leh – Pangong Safe Corridor",
          tagline = "Monitored patrol corridor with base-camp relay coverage.",
          description =
            "Active ITBP & BRO patrol corridor with reliable base-camp gateway handoff " +
              "for store-and-forward emergency packets.",
          region = "🇮🇳 LADAKH",
          status = ZoneStatus.SAFE,
          riskScore = 21,
          dates = "18 – 26 DEC",
          duration = "2 days",
          elevation = "4,250 m",
          peers = 6,
        ),
      )

    val previewRescuePost =
      RescuePost(
        name = "ITBP / BRO Khardung Base Post",
        location = "Nubra–Leh Axis, Ladakh",
        distance = "3.2 km",
        eta = "22 min",
        rating = "4.9",
      )
  }
}
