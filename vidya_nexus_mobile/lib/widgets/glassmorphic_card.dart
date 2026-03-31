import 'dart:ui';

import 'package:flutter/material.dart';

import '../theme/colors.dart';

/// A glassmorphic card widget with blur effect and gradient border.
/// Provides a modern, frosted glass aesthetic with neon accents.
class GlassmorphicCard extends StatelessWidget {
  const GlassmorphicCard({
    super.key,
    required this.child,
    this.padding = const EdgeInsets.all(20),
    this.borderRadius = 22,
    this.blur = 22,
    this.opacity = 0.18,
    this.borderOpacity = 0.15,
    this.gradient,
    this.neonGlow = false,
    this.glowColor,
  });

  final Widget child;
  final EdgeInsetsGeometry padding;
  final double borderRadius;
  final double blur;
  final double opacity;
  final double borderOpacity;
  final Gradient? gradient;
  final bool neonGlow;
  final Color? glowColor;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final isDark = theme.brightness == Brightness.dark;
    
    final effectiveGlowColor = glowColor ?? AppColors.neonPink;
    
    return ClipRRect(
      borderRadius: BorderRadius.circular(borderRadius),
      child: BackdropFilter(
        filter: ImageFilter.blur(sigmaX: blur, sigmaY: blur),
        child: Container(
          padding: padding,
          decoration: BoxDecoration(
            gradient: gradient ?? LinearGradient(
              colors: isDark 
                ? [
                    Colors.white.withOpacity(opacity),
                    Colors.white.withOpacity(opacity * 0.5),
                  ]
                : [
                    Colors.white.withOpacity(0.45),
                    Colors.white.withOpacity(0.25),
                  ],
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
            ),
            borderRadius: BorderRadius.circular(borderRadius),
            border: Border.all(
              color: isDark
                  ? Colors.white.withOpacity(borderOpacity)
                  : Colors.black.withOpacity(0.10),
              width: 1.2,
            ),
            boxShadow: [
              BoxShadow(
                color: isDark 
                    ? Colors.black.withOpacity(0.45)
                    : Colors.black.withOpacity(0.10),
                blurRadius: isDark ? 22 : 28,
                offset: Offset(0, isDark ? 8 : 12),
              ),
              if (neonGlow)
                BoxShadow(
                  color: effectiveGlowColor.withOpacity(0.25),
                  blurRadius: 20,
                  offset: const Offset(0, 0),
                ),
            ],
          ),
          child: child,
        ),
      ),
    );
  }
}

/// A colored variant of GlassmorphicCard with neon gradient background.
class GlassmorphicGradientCard extends StatelessWidget {
  const GlassmorphicGradientCard({
    super.key,
    required this.child,
    this.gradientColors,
    this.padding = const EdgeInsets.all(20),
    this.borderRadius = 22,
    this.blur = 12,
  });

  final Widget child;
  final List<Color>? gradientColors;
  final EdgeInsetsGeometry padding;
  final double borderRadius;
  final double blur;

  @override
  Widget build(BuildContext context) {
    final colors = gradientColors ?? [AppColors.neonPink, AppColors.neonOrange];
    
    return ClipRRect(
      borderRadius: BorderRadius.circular(borderRadius),
      child: BackdropFilter(
        filter: ImageFilter.blur(sigmaX: blur, sigmaY: blur),
        child: Container(
          padding: padding,
          decoration: BoxDecoration(
            gradient: LinearGradient(
              colors: colors.map((c) => c.withOpacity(0.85)).toList(),
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
            ),
            borderRadius: BorderRadius.circular(borderRadius),
            border: Border.all(
              color: Colors.white.withOpacity(0.25),
              width: 1.2,
            ),
            boxShadow: [
              BoxShadow(
                color: colors.first.withOpacity(0.4),
                blurRadius: 20,
                offset: const Offset(0, 8),
              ),
            ],
          ),
          child: child,
        ),
      ),
    );
  }
}

/// A glassmorphic container for dropdowns and input fields.
class GlassmorphicDropdown extends StatelessWidget {
  const GlassmorphicDropdown({
    super.key,
    required this.child,
    this.padding = const EdgeInsets.symmetric(horizontal: 16, vertical: 4),
    this.borderRadius = 14,
    this.focused = false,
  });

  final Widget child;
  final EdgeInsetsGeometry padding;
  final double borderRadius;
  final bool focused;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final isDark = theme.brightness == Brightness.dark;

    return Container(
      padding: padding,
      decoration: BoxDecoration(
        color: isDark ? AppColors.cardGlassDark : AppColors.cardGlassLight,
        borderRadius: BorderRadius.circular(borderRadius),
        border: Border.all(
          color: focused
              ? AppColors.neonPurple
              : (isDark ? AppColors.borderDark : AppColors.dividerLight),
          width: focused ? 1.5 : 1,
        ),
        boxShadow: [
          BoxShadow(
            color: isDark 
                ? Colors.black.withOpacity(0.3)
                : Colors.black.withOpacity(0.08),
            blurRadius: 12,
            offset: const Offset(0, 4),
          ),
          if (focused)
            BoxShadow(
              color: AppColors.neonPurple.withOpacity(0.2),
              blurRadius: 12,
              offset: const Offset(0, 0),
            ),
        ],
      ),
      child: child,
    );
  }
}
