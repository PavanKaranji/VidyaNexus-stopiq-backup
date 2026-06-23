import 'package:flutter/material.dart';

import 'saas_tokens.dart';

class AppColors {
  const AppColors._();

  // ── Semantic aliases ──
  static const Color neonPink = SaaSColors.secondary;
  static const Color neonOrange = SaaSColors.primaryLight;
  static const Color neonPurple = SaaSColors.primary;
  static const Color electricViolet = SaaSColors.primaryLight;
  static const Color hotMagenta = SaaSColors.secondary;

  // ── Dark mode surfaces ──
  static const Color primaryDarkBg = SaaSColors.backgroundDark;
  static const Color backgroundDark = SaaSColors.backgroundDark;
  static const Color backgroundDarkAlt = Color(0xFF172554);
  static const Color surfaceDark = SaaSColors.surfaceDark;
  static const Color textDark = SaaSColors.textInverse;
  static const Color mutedTextDark = Color(0xFFCBD5E1);
  static const Color subtleTextDark = Color(0xFF94A3B8);
  static const Color cardGlassDark = SaaSColors.surfaceDark;
  static const Color frostOverlayDark = Color(0xFF1E293B);
  static const Color dividerDark = SaaSColors.borderDark;
  static const Color borderDark = SaaSColors.borderDark;

  // ── Light mode surfaces ──
  static const Color primaryLightBg = SaaSColors.backgroundLight;
  static const Color background = SaaSColors.backgroundLight;
  static const Color backgroundAlt = SaaSColors.surfaceMutedLight;
  static const Color surface = SaaSColors.surfaceLight;
  static const Color text = SaaSColors.textStrong;
  static const Color mutedText = SaaSColors.textMuted;
  static const Color subtleText = SaaSColors.textSubtle;
  static const Color cardGlassLight = SaaSColors.surfaceLight;
  static const Color softShadowLight = Color(0x0A1E3A8A);
  static const Color borderLight = SaaSColors.borderLight;
  static const Color dividerLight = SaaSColors.borderLight;

  // ── Core ──
  static const Color primary = SaaSColors.primary;
  static const Color primaryDark = SaaSColors.primaryHover;
  static const Color primaryLight = SaaSColors.primaryLight;
  static const Color secondary = SaaSColors.secondary;
  static const Color secondaryDark = SaaSColors.secondary;
  static const Color button = SaaSColors.primary;

  // ── Status ──
  static const Color success = SaaSColors.success;
  static const Color positive = success;
  static const Color error = SaaSColors.error;
  static const Color negative = error;
  static const Color warning = SaaSColors.warning;
  static const Color neutral = warning;

  // ── Gradients ──
  static const LinearGradient neonGradient = LinearGradient(
    colors: [SaaSColors.gradientStart, SaaSColors.gradientEnd],
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
  );

  static const LinearGradient primaryGradient = LinearGradient(
    colors: [SaaSColors.gradientStart, SaaSColors.gradientEnd],
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
  );

  static const LinearGradient primarySoftGradient = LinearGradient(
    colors: [SaaSColors.gradientStart, SaaSColors.primaryLight],
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
  );

  static const LinearGradient tabSelectedGradient = LinearGradient(
    colors: [SaaSColors.primary, SaaSColors.primaryLight],
    begin: Alignment.centerLeft,
    end: Alignment.centerRight,
  );

  static const Color gradientStart = background;
  static const Color gradientEnd = backgroundAlt;
  static const Color gradientStartDark = backgroundDark;
  static const Color gradientEndDark = backgroundDarkAlt;
  static const Color border = dividerLight;
  static const Color errorDark = error;
  static const Color warningDark = warning;
  static const Color successDark = success;
}
