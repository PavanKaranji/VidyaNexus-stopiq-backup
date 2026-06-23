import 'package:flutter/material.dart';

/// Vidya Nexus - Soft Light Professional Theme
class SaaSColors {
  const SaaSColors._();

  // ── Primary Indigo System ──
  static const Color primary = Color(0xFF4F46E5); // Indigo
  static const Color primaryLight = Color(0xFF818CF8);
  static const Color primaryHover = Color(0xFF4338CA);
  static const Color primarySoft = Color(0xFFE0E7FF);
  static const Color secondary = Color(0xFF3730A3);

  // ── Gradient endpoints ──
  static const Color gradientStart = Color(0xFF4F46E5);
  static const Color gradientEnd = Color(0xFF818CF8);

  // ── Light surfaces ──
  static const Color backgroundLight = Color(0xFFF6F8FC); // Light Background
  static const Color surfaceLight = Color(0xFFFFFFFF); // Solid White Cards
  static const Color surfaceMutedLight = Color(0xFFF3F4F6);
  static const Color borderLight = Color(0xFFE5E7EB);

  // ── Dark surfaces (Fallback if needed, though light is preferred) ──
  static const Color backgroundDark = Color(0xFF111827);
  static const Color surfaceDark = Color(0xFF1F2937);
  static const Color borderDark = Color(0xFF374151);

  // ── Text ──
  static const Color textStrong = Color(0xFF1A1D1F); // Dark, high contrast
  static const Color textDefault = Color(0xFF374151);
  static const Color textMuted = Color(0xFF6B7280); // Secondary text
  static const Color textSubtle = Color(0xFF9CA3AF);
  static const Color textInverse = Color(0xFFFFFFFF); // White text on primary buttons

  // ── Status (State-driven UI) ──
  static const Color success = Color(0xFF10B981); // Green (Completed)
  static const Color successSubtle = Color(0xFFECFDF5);
  static const Color warning = Color(0xFFF59E0B); // Yellow (Pending)
  static const Color warningSubtle = Color(0xFFFEF3C7);
  static const Color error = Color(0xFFEF4444); // Red (Not marked)
  static const Color errorSubtle = Color(0xFFFEF2F2);
  static const Color info = Color(0xFF3B82F6); // Blue
  static const Color infoSubtle = Color(0xFFEFF6FF);
}

class SaaSSpacing {
  const SaaSSpacing._();

  static const double xxs = 4;
  static const double xs = 8;
  static const double sm = 12;
  static const double md = 16;
  static const double lg = 20;
  static const double xl = 24;
  static const double xxl = 32;
  static const double xxxl = 40;
  static const double hero = 48;
}

class SaaSRadii {
  const SaaSRadii._();

  static const double sm = 12;
  static const double md = 16;
  static const double lg = 20;
  static const double xl = 24;
  static const double full = 999;
}

class SaaSTypography {
  const SaaSTypography._();

  static const String baseFontFamily = 'Inter';
  static const double h1 = 28;
  static const double h2 = 22;
  static const double h3 = 18;
  static const double title = 16;
  static const double body = 14;
  static const double caption = 12;
}

class SaaSLayout {
  const SaaSLayout._();

  static const double appBarHeight = 72;
  static const double cardPadding = 16;
  static const double pagePadding = 16;
  static const double sectionGap = 24;
  static const double stickyHeaderHeight = 44;
}
