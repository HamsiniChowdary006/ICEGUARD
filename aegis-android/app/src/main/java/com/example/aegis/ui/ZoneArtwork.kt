package com.example.aegis.ui

import androidx.annotation.DrawableRes
import com.example.aegis.R

/** Maps zone ids to bundled imagery (keeps the domain model free of Android types). */
object ZoneArtwork {
  @DrawableRes
  fun imageFor(zoneId: String): Int =
    when (zoneId) {
      "khardung_la" -> R.drawable.zone_cherrapunji
      "rohtang_atal" -> R.drawable.zone_valley
      "kunzum_spiti" -> R.drawable.zone_roots
      "tungnath_ridge" -> R.drawable.zone_river
      "pangong_corridor" -> R.drawable.zone_valley
      else -> R.drawable.zone_cherrapunji
    }

  @DrawableRes
  val rescuePostImage: Int = R.drawable.rescue_post
}
