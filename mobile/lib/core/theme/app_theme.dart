import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

import 'saas_tokens.dart';

class AppTheme {
  const AppTheme._();

  static const Color background = SaaSColors.backgroundLight;
  static const Color primary = SaaSColors.primary;
  static const Color primaryLight = SaaSColors.primaryLight;
  static const Color mutedText = SaaSColors.textMuted;
  static const Color cardBackground = SaaSColors.surfaceLight;
  static const Color textSecondary = SaaSColors.textMuted;

  static ThemeData light() {
    const colorScheme = ColorScheme(
      brightness: Brightness.light,
      primary: SaaSColors.primary,
      onPrimary: Colors.white,
      secondary: SaaSColors.secondary,
      onSecondary: Colors.white,
      error: SaaSColors.error,
      onError: Colors.white,
      surface: SaaSColors.surfaceLight,
      onSurface: SaaSColors.textStrong,
    );

    final base = ThemeData(useMaterial3: true, colorScheme: colorScheme);

    return _applyTypography(base).copyWith(
      scaffoldBackgroundColor: SaaSColors.backgroundLight,
      appBarTheme: const AppBarTheme(
        backgroundColor: SaaSColors.surfaceLight,
        elevation: 1, // Minimal shadow
        shadowColor: Color(0x0A000000),
        scrolledUnderElevation: 0,
        foregroundColor: SaaSColors.textStrong,
        iconTheme: IconThemeData(color: SaaSColors.textStrong),
        centerTitle: false,
        surfaceTintColor: Colors.transparent,
      ),
      cardTheme: CardThemeData(
        color: SaaSColors.surfaceLight,
        elevation: 4,
        margin: EdgeInsets.zero,
        shadowColor: const Color(0x0D000000), // ~0.05 opacity black
        surfaceTintColor: Colors.transparent,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(SaaSRadii.md), // 16px
          side: const BorderSide(color: Colors.transparent, width: 0),
        ),
      ),
      chipTheme: base.chipTheme.copyWith(
        backgroundColor: SaaSColors.surfaceMutedLight,
        selectedColor: SaaSColors.primary,
        side: const BorderSide(color: SaaSColors.borderLight),
        labelStyle: base.textTheme.labelMedium?.copyWith(
          color: SaaSColors.textDefault,
        ),
        secondaryLabelStyle: base.textTheme.labelMedium?.copyWith(
          color: Colors.white,
        ),
        secondarySelectedColor: SaaSColors.primary,
      ),
      dividerTheme: const DividerThemeData(
        color: SaaSColors.borderLight,
        thickness: 1,
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: SaaSColors.primary,
          foregroundColor: Colors.white,
          elevation: 0,
          minimumSize: const Size(48, 48),
          padding: const EdgeInsets.symmetric(
            horizontal: SaaSSpacing.xl,
            vertical: SaaSSpacing.sm,
          ),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(SaaSRadii.md),
          ),
          shadowColor: const Color(0x331E3A8A),
          textStyle: base.textTheme.titleMedium?.copyWith(
            fontWeight: FontWeight.w600,
          ),
        ),
      ),
      outlinedButtonTheme: OutlinedButtonThemeData(
        style: OutlinedButton.styleFrom(
          foregroundColor: SaaSColors.primary,
          side: const BorderSide(color: SaaSColors.primary, width: 1.5),
          padding: const EdgeInsets.symmetric(
            horizontal: SaaSSpacing.lg,
            vertical: SaaSSpacing.sm,
          ),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(SaaSRadii.md),
          ),
        ),
      ),
      textButtonTheme: TextButtonThemeData(
        style: TextButton.styleFrom(
          foregroundColor: SaaSColors.primary,
          textStyle: base.textTheme.titleMedium?.copyWith(
            fontWeight: FontWeight.w600,
          ),
        ),
      ),
      iconTheme: const IconThemeData(color: SaaSColors.textDefault, size: 22),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: SaaSColors.surfaceLight,
        contentPadding: const EdgeInsets.symmetric(
          horizontal: SaaSSpacing.md,
          vertical: SaaSSpacing.sm,
        ),
        labelStyle: const TextStyle(
          color: SaaSColors.textMuted,
          fontWeight: FontWeight.w500,
        ),
        hintStyle: const TextStyle(color: SaaSColors.textSubtle),
        floatingLabelStyle: const TextStyle(
          color: SaaSColors.primary,
          fontWeight: FontWeight.w600,
        ),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(SaaSRadii.md),
          borderSide: const BorderSide(color: SaaSColors.borderLight),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(SaaSRadii.md),
          borderSide: const BorderSide(
            color: SaaSColors.primaryLight,
            width: 1.5,
          ),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(SaaSRadii.md),
          borderSide: const BorderSide(color: SaaSColors.borderLight),
        ),
        errorBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(SaaSRadii.md),
          borderSide: const BorderSide(color: SaaSColors.error),
        ),
        focusedErrorBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(SaaSRadii.md),
          borderSide: const BorderSide(color: SaaSColors.error, width: 1.5),
        ),
      ),
      listTileTheme: ListTileThemeData(
        dense: false,
        contentPadding: const EdgeInsets.symmetric(
          horizontal: SaaSSpacing.md,
          vertical: SaaSSpacing.xs,
        ),
        iconColor: SaaSColors.primary,
        titleTextStyle: const TextStyle(
          color: SaaSColors.textStrong,
          fontSize: SaaSTypography.title,
          fontWeight: FontWeight.w600,
        ),
        subtitleTextStyle: const TextStyle(
          color: SaaSColors.textMuted,
          fontSize: SaaSTypography.body,
          fontWeight: FontWeight.w500,
        ),
        textColor: SaaSColors.textStrong,
      ),
      navigationBarTheme: NavigationBarThemeData(
        backgroundColor: SaaSColors.surfaceLight,
        elevation: 0,
        indicatorColor: SaaSColors.infoSubtle,
        surfaceTintColor: Colors.transparent,
        iconTheme: WidgetStateProperty.resolveWith((states) {
          final color =
              states.contains(WidgetState.selected)
                  ? SaaSColors.primary
                  : SaaSColors.textMuted;
          return IconThemeData(color: color, size: 22);
        }),
        labelTextStyle: WidgetStateProperty.resolveWith((states) {
          return TextStyle(
            fontSize: 12,
            fontWeight:
                states.contains(WidgetState.selected)
                    ? FontWeight.w600
                    : FontWeight.w500,
            color:
                states.contains(WidgetState.selected)
                    ? SaaSColors.primary
                    : SaaSColors.textMuted,
          );
        }),
      ),
      bottomNavigationBarTheme: const BottomNavigationBarThemeData(
        backgroundColor: SaaSColors.surfaceLight,
        elevation: 0,
        selectedItemColor: SaaSColors.primary,
        unselectedItemColor: SaaSColors.textMuted,
        selectedLabelStyle: TextStyle(
          fontWeight: FontWeight.w600,
          fontSize: 12,
        ),
        unselectedLabelStyle: TextStyle(
          fontWeight: FontWeight.w500,
          fontSize: 12,
        ),
        type: BottomNavigationBarType.fixed,
      ),
      switchTheme: SwitchThemeData(
        thumbColor: WidgetStateProperty.resolveWith((states) {
          if (states.contains(WidgetState.selected)) {
            return SaaSColors.primary;
          }
          return SaaSColors.textMuted;
        }),
        trackColor: WidgetStateProperty.resolveWith((states) {
          if (states.contains(WidgetState.selected)) {
            return SaaSColors.infoSubtle;
          }
          return SaaSColors.borderLight;
        }),
      ),
    );
  }

  static ThemeData dark() {
    const colorScheme = ColorScheme(
      brightness: Brightness.dark,
      primary: SaaSColors.primaryLight,
      onPrimary: Colors.white,
      secondary: SaaSColors.secondary,
      onSecondary: Colors.white,
      error: SaaSColors.error,
      onError: Colors.white,
      surface: SaaSColors.surfaceDark,
      onSurface: SaaSColors.textInverse,
    );

    final base = ThemeData(useMaterial3: true, colorScheme: colorScheme);

    return _applyTypography(base).copyWith(
      scaffoldBackgroundColor: SaaSColors.backgroundDark,
      appBarTheme: const AppBarTheme(
        backgroundColor: SaaSColors.surfaceDark,
        elevation: 0,
        scrolledUnderElevation: 0,
        foregroundColor: SaaSColors.textInverse,
        centerTitle: false,
        surfaceTintColor: Colors.transparent,
      ),
      cardTheme: CardThemeData(
        color: SaaSColors.surfaceDark,
        elevation: 0,
        margin: EdgeInsets.zero,
        shadowColor: Colors.transparent,
        surfaceTintColor: Colors.transparent,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(SaaSRadii.lg),
          side: const BorderSide(color: SaaSColors.borderDark),
        ),
      ),
      chipTheme: base.chipTheme.copyWith(
        backgroundColor: const Color(0xFF1E293B),
        selectedColor: SaaSColors.primaryLight,
        side: const BorderSide(color: SaaSColors.borderDark),
        labelStyle: base.textTheme.labelMedium?.copyWith(
          color: SaaSColors.textInverse,
        ),
        secondaryLabelStyle: base.textTheme.labelMedium?.copyWith(
          color: Colors.white,
        ),
        secondarySelectedColor: SaaSColors.primaryLight,
      ),
      dividerTheme: const DividerThemeData(
        color: SaaSColors.borderDark,
        thickness: 1,
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: SaaSColors.primaryLight,
          foregroundColor: Colors.white,
          elevation: 0,
          minimumSize: const Size(48, 48),
          padding: const EdgeInsets.symmetric(
            horizontal: SaaSSpacing.xl,
            vertical: SaaSSpacing.sm,
          ),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(SaaSRadii.md),
          ),
          textStyle: base.textTheme.titleMedium?.copyWith(
            fontWeight: FontWeight.w600,
          ),
        ),
      ),
      outlinedButtonTheme: OutlinedButtonThemeData(
        style: OutlinedButton.styleFrom(
          foregroundColor: SaaSColors.textInverse,
          side: const BorderSide(color: SaaSColors.borderDark),
          padding: const EdgeInsets.symmetric(
            horizontal: SaaSSpacing.lg,
            vertical: SaaSSpacing.sm,
          ),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(SaaSRadii.md),
          ),
        ),
      ),
      textButtonTheme: TextButtonThemeData(
        style: TextButton.styleFrom(
          foregroundColor: SaaSColors.primaryLight,
          textStyle: base.textTheme.titleMedium?.copyWith(
            fontWeight: FontWeight.w600,
          ),
        ),
      ),
      iconTheme: const IconThemeData(color: SaaSColors.textInverse, size: 22),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: SaaSColors.surfaceDark,
        contentPadding: const EdgeInsets.symmetric(
          horizontal: SaaSSpacing.md,
          vertical: SaaSSpacing.sm,
        ),
        labelStyle: const TextStyle(
          color: Color(0xFFCBD5E1),
          fontWeight: FontWeight.w500,
        ),
        hintStyle: const TextStyle(color: Color(0xFF94A3B8)),
        floatingLabelStyle: const TextStyle(
          color: SaaSColors.primaryLight,
          fontWeight: FontWeight.w600,
        ),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(SaaSRadii.md),
          borderSide: const BorderSide(color: SaaSColors.borderDark),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(SaaSRadii.md),
          borderSide: const BorderSide(
            color: SaaSColors.primaryLight,
            width: 1.5,
          ),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(SaaSRadii.md),
          borderSide: const BorderSide(color: SaaSColors.borderDark),
        ),
        errorBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(SaaSRadii.md),
          borderSide: const BorderSide(color: SaaSColors.error),
        ),
        focusedErrorBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(SaaSRadii.md),
          borderSide: const BorderSide(color: SaaSColors.error, width: 1.5),
        ),
      ),
      listTileTheme: const ListTileThemeData(
        dense: false,
        contentPadding: EdgeInsets.symmetric(
          horizontal: SaaSSpacing.md,
          vertical: SaaSSpacing.xs,
        ),
        iconColor: SaaSColors.primaryLight,
        titleTextStyle: TextStyle(
          color: SaaSColors.textInverse,
          fontSize: SaaSTypography.title,
          fontWeight: FontWeight.w600,
        ),
        subtitleTextStyle: TextStyle(
          color: Color(0xFFCBD5E1),
          fontSize: SaaSTypography.body,
          fontWeight: FontWeight.w500,
        ),
        textColor: SaaSColors.textInverse,
      ),
      navigationBarTheme: NavigationBarThemeData(
        backgroundColor: SaaSColors.surfaceDark,
        elevation: 0,
        indicatorColor: const Color(0xFF1E3A8A),
        surfaceTintColor: Colors.transparent,
        iconTheme: WidgetStateProperty.resolveWith((states) {
          final color =
              states.contains(WidgetState.selected)
                  ? SaaSColors.textInverse
                  : const Color(0xFFCBD5E1);
          return IconThemeData(color: color, size: 22);
        }),
        labelTextStyle: WidgetStateProperty.resolveWith((states) {
          return TextStyle(
            fontSize: 12,
            fontWeight:
                states.contains(WidgetState.selected)
                    ? FontWeight.w600
                    : FontWeight.w500,
            color:
                states.contains(WidgetState.selected)
                    ? SaaSColors.textInverse
                    : const Color(0xFFCBD5E1),
          );
        }),
      ),
      bottomNavigationBarTheme: const BottomNavigationBarThemeData(
        backgroundColor: SaaSColors.surfaceDark,
        elevation: 0,
        selectedItemColor: SaaSColors.primaryLight,
        unselectedItemColor: Color(0xFFCBD5E1),
        selectedLabelStyle: TextStyle(
          fontWeight: FontWeight.w600,
          fontSize: 12,
        ),
        unselectedLabelStyle: TextStyle(
          fontWeight: FontWeight.w500,
          fontSize: 12,
        ),
        type: BottomNavigationBarType.fixed,
      ),
      switchTheme: SwitchThemeData(
        thumbColor: WidgetStateProperty.resolveWith((states) {
          if (states.contains(WidgetState.selected)) {
            return SaaSColors.primaryLight;
          }
          return const Color(0xFFCBD5E1);
        }),
        trackColor: WidgetStateProperty.resolveWith((states) {
          if (states.contains(WidgetState.selected)) {
            return const Color(0xFF1E3A8A);
          }
          return SaaSColors.borderDark;
        }),
      ),
    );
  }

  static ThemeData _applyTypography(ThemeData base) {
    final textTheme = GoogleFonts.interTextTheme(base.textTheme).apply(
      bodyColor: base.colorScheme.onSurface,
      displayColor: base.colorScheme.onSurface,
    );

    return base.copyWith(
      textTheme: textTheme.copyWith(
        headlineLarge: textTheme.headlineLarge?.copyWith(
          fontSize: SaaSTypography.h1,
          height: 36 / SaaSTypography.h1,
          fontWeight: FontWeight.w700,
        ),
        headlineMedium: textTheme.headlineMedium?.copyWith(
          fontSize: SaaSTypography.h2,
          height: 30 / SaaSTypography.h2,
          fontWeight: FontWeight.w700,
        ),
        headlineSmall: textTheme.headlineSmall?.copyWith(
          fontSize: SaaSTypography.h3,
          height: 26 / SaaSTypography.h3,
          fontWeight: FontWeight.w600,
        ),
        titleLarge: textTheme.titleLarge?.copyWith(
          fontSize: 18,
          fontWeight: FontWeight.w600,
        ),
        titleMedium: textTheme.titleMedium?.copyWith(
          fontSize: SaaSTypography.title,
          fontWeight: FontWeight.w600,
        ),
        titleSmall: textTheme.titleSmall?.copyWith(
          fontSize: 15,
          fontWeight: FontWeight.w500,
        ),
        bodyLarge: textTheme.bodyLarge?.copyWith(
          fontSize: 15,
          fontWeight: FontWeight.w500,
        ),
        bodyMedium: textTheme.bodyMedium?.copyWith(
          fontSize: SaaSTypography.body,
          height: 22 / SaaSTypography.body,
          fontWeight: FontWeight.w500,
        ),
        bodySmall: textTheme.bodySmall?.copyWith(
          fontSize: SaaSTypography.caption,
          height: 18 / SaaSTypography.caption,
          fontWeight: FontWeight.w500,
        ),
        labelLarge: textTheme.labelLarge?.copyWith(
          fontSize: SaaSTypography.body,
          fontWeight: FontWeight.w600,
        ),
        labelMedium: textTheme.labelMedium?.copyWith(
          fontSize: SaaSTypography.caption,
          fontWeight: FontWeight.w600,
        ),
        labelSmall: textTheme.labelSmall?.copyWith(
          fontSize: 11,
          fontWeight: FontWeight.w600,
        ),
      ),
    );
  }
}
