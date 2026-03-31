import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

import 'colors.dart';

class AppTheme {
  const AppTheme._();

  static ThemeData light() {
    final base = ThemeData(
      useMaterial3: true,
      colorScheme: ColorScheme(
        brightness: Brightness.light,
        primary: AppColors.primary,
        onPrimary: Colors.white,
        secondary: AppColors.secondary,
        onSecondary: Colors.white,
        error: AppColors.error,
        onError: Colors.white,
        surface: AppColors.surface,
        onSurface: AppColors.text,
      ),
    );

    return _applyTypography(base).copyWith(
      scaffoldBackgroundColor: AppColors.background,
      appBarTheme: const AppBarTheme(
        backgroundColor: Colors.transparent,
        elevation: 0,
        foregroundColor: AppColors.text,
        centerTitle: false,
      ),
      cardTheme: CardTheme(
        color: AppColors.cardGlassLight,
        elevation: 0,
        margin: EdgeInsets.zero,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
      ),
      chipTheme: base.chipTheme.copyWith(
        backgroundColor: AppColors.neonPurple.withOpacity(0.08),
        selectedColor: AppColors.neonPurple,
        labelStyle: base.textTheme.labelMedium?.copyWith(color: AppColors.text),
        secondaryLabelStyle: base.textTheme.labelMedium?.copyWith(color: Colors.white),
        secondarySelectedColor: AppColors.neonPurple,
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: AppColors.neonPink,
          foregroundColor: Colors.white,
          elevation: 0,
          minimumSize: const Size(48, 48),
          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 14),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
          textStyle: base.textTheme.titleMedium?.copyWith(fontWeight: FontWeight.w600),
        ),
      ),
      textButtonTheme: TextButtonThemeData(
        style: TextButton.styleFrom(
          foregroundColor: AppColors.neonPurple,
          textStyle: base.textTheme.titleMedium?.copyWith(fontWeight: FontWeight.w600),
        ),
      ),
      outlinedButtonTheme: OutlinedButtonThemeData(
        style: OutlinedButton.styleFrom(
          foregroundColor: AppColors.neonPurple,
          side: BorderSide(color: AppColors.neonPurple.withOpacity(0.3)),
          padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 14),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
        ),
      ),
      dividerTheme: const DividerThemeData(color: AppColors.dividerLight, thickness: 1),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: AppColors.cardGlassLight,
        contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
        labelStyle: const TextStyle(color: AppColors.mutedText, fontWeight: FontWeight.w500),
        hintStyle: const TextStyle(color: AppColors.subtleText),
        floatingLabelStyle: const TextStyle(color: AppColors.neonPurple, fontWeight: FontWeight.w600),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(14),
          borderSide: BorderSide(color: AppColors.dividerLight),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(14),
          borderSide: const BorderSide(color: AppColors.neonPurple, width: 1.5),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(14),
          borderSide: BorderSide(color: AppColors.dividerLight),
        ),
        errorBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(14),
          borderSide: const BorderSide(color: AppColors.error),
        ),
        focusedErrorBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(14),
          borderSide: const BorderSide(color: AppColors.error, width: 1.5),
        ),
      ),
      tabBarTheme: TabBarTheme(
        labelColor: Colors.white,
        unselectedLabelColor: AppColors.mutedText,
        indicatorSize: TabBarIndicatorSize.tab,
        indicator: BoxDecoration(
          gradient: AppColors.tabSelectedGradient,
          borderRadius: BorderRadius.circular(12),
        ),
      ),
      switchTheme: SwitchThemeData(
        thumbColor: WidgetStateProperty.resolveWith((states) {
          if (states.contains(WidgetState.selected)) {
            return AppColors.neonPurple;
          }
          return AppColors.mutedText;
        }),
        trackColor: WidgetStateProperty.resolveWith((states) {
          if (states.contains(WidgetState.selected)) {
            return AppColors.neonPurple.withOpacity(0.3);
          }
          return AppColors.dividerLight;
        }),
      ),
      listTileTheme: ListTileThemeData(
        titleTextStyle: const TextStyle(color: AppColors.text, fontSize: 16, fontWeight: FontWeight.w500),
        subtitleTextStyle: const TextStyle(color: AppColors.mutedText, fontSize: 14),
        textColor: AppColors.text,
      ),
      iconTheme: const IconThemeData(color: AppColors.text, size: 22),
    );
  }

  static ThemeData dark() {
    final base = ThemeData(
      useMaterial3: true,
      colorScheme: ColorScheme(
        brightness: Brightness.dark,
        primary: AppColors.primaryDark,
        onPrimary: Colors.white,
        secondary: AppColors.secondaryDark,
        onSecondary: Colors.white,
        error: AppColors.errorDark,
        onError: Colors.white,
        surface: AppColors.surfaceDark,
        onSurface: AppColors.textDark,
      ),
    );

    return _applyTypography(base).copyWith(
      scaffoldBackgroundColor: AppColors.backgroundDark,
      appBarTheme: const AppBarTheme(
        backgroundColor: Colors.transparent,
        elevation: 0,
        foregroundColor: AppColors.textDark,
        centerTitle: false,
      ),
      cardTheme: CardTheme(
        color: AppColors.cardGlassDark,
        elevation: 0,
        margin: EdgeInsets.zero,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
      ),
      chipTheme: base.chipTheme.copyWith(
        backgroundColor: AppColors.neonPurple.withOpacity(0.15),
        selectedColor: AppColors.neonPurple,
        labelStyle: base.textTheme.labelMedium?.copyWith(color: AppColors.textDark),
        secondaryLabelStyle: base.textTheme.labelMedium?.copyWith(color: Colors.white),
        secondarySelectedColor: AppColors.neonPurple,
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: AppColors.neonPink,
          foregroundColor: Colors.white,
          elevation: 0,
          minimumSize: const Size(48, 48),
          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 14),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
          textStyle: base.textTheme.titleMedium?.copyWith(fontWeight: FontWeight.w600),
        ),
      ),
      textButtonTheme: TextButtonThemeData(
        style: TextButton.styleFrom(
          foregroundColor: AppColors.neonPink,
          textStyle: base.textTheme.titleMedium?.copyWith(fontWeight: FontWeight.w600),
        ),
      ),
      outlinedButtonTheme: OutlinedButtonThemeData(
        style: OutlinedButton.styleFrom(
          foregroundColor: AppColors.neonPink,
          side: BorderSide(color: AppColors.neonPink.withOpacity(0.3)),
          padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 14),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
        ),
      ),
      dividerTheme: const DividerThemeData(color: AppColors.dividerDark, thickness: 1),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: AppColors.cardGlassDark,
        contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
        labelStyle: const TextStyle(color: AppColors.mutedTextDark, fontWeight: FontWeight.w500),
        hintStyle: const TextStyle(color: AppColors.subtleTextDark),
        floatingLabelStyle: const TextStyle(color: AppColors.neonPink, fontWeight: FontWeight.w600),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(14),
          borderSide: const BorderSide(color: AppColors.borderDark),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(14),
          borderSide: const BorderSide(color: AppColors.neonPink, width: 1.5),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(14),
          borderSide: const BorderSide(color: AppColors.borderDark),
        ),
        errorBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(14),
          borderSide: const BorderSide(color: AppColors.error),
        ),
        focusedErrorBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(14),
          borderSide: const BorderSide(color: AppColors.error, width: 1.5),
        ),
      ),
      tabBarTheme: TabBarTheme(
        labelColor: Colors.white,
        unselectedLabelColor: AppColors.mutedTextDark,
        indicatorSize: TabBarIndicatorSize.tab,
        indicator: BoxDecoration(
          gradient: AppColors.tabSelectedGradient,
          borderRadius: BorderRadius.circular(12),
          boxShadow: [
            BoxShadow(
              color: AppColors.neonPink.withOpacity(0.4),
              blurRadius: 14,
              offset: const Offset(0, 4),
            ),
          ],
        ),
      ),
      switchTheme: SwitchThemeData(
        thumbColor: WidgetStateProperty.resolveWith((states) {
          if (states.contains(WidgetState.selected)) {
            return AppColors.neonPink;
          }
          return AppColors.mutedTextDark;
        }),
        trackColor: WidgetStateProperty.resolveWith((states) {
          if (states.contains(WidgetState.selected)) {
            return AppColors.neonPink.withOpacity(0.3);
          }
          return AppColors.borderDark;
        }),
      ),
      listTileTheme: ListTileThemeData(
        titleTextStyle: const TextStyle(color: AppColors.textDark, fontSize: 16, fontWeight: FontWeight.w500),
        subtitleTextStyle: const TextStyle(color: AppColors.mutedTextDark, fontSize: 14),
        textColor: AppColors.textDark,
      ),
      iconTheme: const IconThemeData(color: AppColors.textDark, size: 22),
    );
  }

  static ThemeData _applyTypography(ThemeData base) {
    final textTheme = GoogleFonts.poppinsTextTheme(base.textTheme).apply(
      bodyColor: base.colorScheme.onSurface,
      displayColor: base.colorScheme.onSurface,
    );

    return base.copyWith(
      textTheme: textTheme.copyWith(
        headlineLarge: textTheme.headlineLarge?.copyWith(fontSize: 24, fontWeight: FontWeight.w700),
        headlineMedium: textTheme.headlineMedium?.copyWith(fontSize: 20, fontWeight: FontWeight.w700),
        headlineSmall: textTheme.headlineSmall?.copyWith(fontSize: 18, fontWeight: FontWeight.w600),
        titleLarge: textTheme.titleLarge?.copyWith(fontSize: 18, fontWeight: FontWeight.w600),
        titleMedium: textTheme.titleMedium?.copyWith(fontSize: 16, fontWeight: FontWeight.w600),
        titleSmall: textTheme.titleSmall?.copyWith(fontSize: 15, fontWeight: FontWeight.w500),
        bodyLarge: textTheme.bodyLarge?.copyWith(fontSize: 15, fontWeight: FontWeight.w500),
        bodyMedium: textTheme.bodyMedium?.copyWith(fontSize: 14, fontWeight: FontWeight.w500),
        bodySmall: textTheme.bodySmall?.copyWith(fontSize: 12, fontWeight: FontWeight.w500),
        labelLarge: textTheme.labelLarge?.copyWith(fontSize: 14, fontWeight: FontWeight.w600),
        labelMedium: textTheme.labelMedium?.copyWith(fontSize: 12, fontWeight: FontWeight.w600),
        labelSmall: textTheme.labelSmall?.copyWith(fontSize: 11, fontWeight: FontWeight.w600),
      ),
    );
  }
}
