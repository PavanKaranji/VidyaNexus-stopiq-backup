import 'package:flutter/material.dart';

class AppColors {
  // ═══════════════════════════════════════════════════════════════════════════
  // NEON GRADIENT COLORS
  // ═══════════════════════════════════════════════════════════════════════════
  static const Color neonPink = Color(0xFFFF4FD8);
  static const Color neonOrange = Color(0xFFFF8A29);
  static const Color neonPurple = Color(0xFFA258FF);
  static const Color electricViolet = Color(0xFF6B3CFF);
  static const Color hotMagenta = Color(0xFFFF3ADB);

  // ═══════════════════════════════════════════════════════════════════════════
  // DARK THEME COLORS
  // ═══════════════════════════════════════════════════════════════════════════
  static const Color primaryDarkBg = Color(0xFF1B1033);
  static const Color backgroundDark = primaryDarkBg;
  static const Color backgroundDarkAlt = Color(0xFF251547);
  static const Color surfaceDark = Color(0xFF2A1B4A);
  static const Color textDark = Color(0xFFFFFFFF);
  static const Color mutedTextDark = Color(0xA6FFFFFF); // 65% opacity
  static const Color subtleTextDark = Color(0x73FFFFFF); // 45% opacity
  
  // Glass layers (dark)
  static const Color cardGlassDark = Color(0x14FFFFFF); // 8% opacity
  static const Color frostOverlayDark = Color(0x2EFFFFFF); // 18% opacity
  static const Color dividerDark = Color(0x1FFFFFFF); // 12% opacity
  static const Color borderDark = Color(0x26FFFFFF); // 15% opacity

  // ═══════════════════════════════════════════════════════════════════════════
  // LIGHT THEME COLORS
  // ═══════════════════════════════════════════════════════════════════════════
  static const Color primaryLightBg = Color(0xFFF5F7FF);
  static const Color background = primaryLightBg;
  static const Color backgroundAlt = Color(0xFFE8ECFF);
  static const Color surface = Colors.white;
  static const Color text = Color(0xFF1A1A1A);
  static const Color mutedText = Color(0xFF5A5A6E); // Solid color for better contrast
  static const Color subtleText = Color(0xFF8888A0); // Solid color for better contrast
  
  // Glass layers (light)
  static const Color cardGlassLight = Color(0x73FFFFFF); // 45% opacity
  static const Color softShadowLight = Color(0x14000000); // 8% opacity
  static const Color borderLight = Color(0x99FFFFFF); // 60% opacity
  static const Color dividerLight = Color(0x33000000); // 20% opacity for better visibility

  // ═══════════════════════════════════════════════════════════════════════════
  // PRIMARY COLORS (NEON BASED)
  // ═══════════════════════════════════════════════════════════════════════════
  static const Color primary = neonPurple;
  static const Color primaryDark = electricViolet;
  static const Color secondary = neonOrange;
  static const Color secondaryDark = neonOrange;
  static const Color button = neonPink;

  // ═══════════════════════════════════════════════════════════════════════════
  // FEEDBACK COLORS
  // ═══════════════════════════════════════════════════════════════════════════
  static const Color success = Color(0xFF1FCC5A);
  static const Color positive = success;
  static const Color error = Color(0xFFE94545);
  static const Color negative = error;
  static const Color warning = Color(0xFFFFC107);
  static const Color neutral = warning;

  // ═══════════════════════════════════════════════════════════════════════════
  // GRADIENTS
  // ═══════════════════════════════════════════════════════════════════════════
  static const LinearGradient neonGradient = LinearGradient(
    colors: [neonPink, neonOrange],
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
  );

  static const LinearGradient primaryGradient = LinearGradient(
    colors: [neonPurple, neonPink],
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
  );

  static const LinearGradient tabSelectedGradient = LinearGradient(
    colors: [neonPurple, neonPink],
    begin: Alignment.centerLeft,
    end: Alignment.centerRight,
  );

  // Legacy compatibility
  static const Color gradientStart = background;
  static const Color gradientEnd = backgroundAlt;
  static const Color gradientStartDark = backgroundDark;
  static const Color gradientEndDark = backgroundDarkAlt;
  static const Color border = dividerLight;
  static const Color errorDark = error;
  static const Color warningDark = warning;
  static const Color successDark = success;
}
